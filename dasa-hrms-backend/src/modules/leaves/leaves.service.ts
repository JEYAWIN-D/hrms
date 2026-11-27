import { Injectable, NotFoundException, BadRequestException, ForbiddenException, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class LeavesService {
  private readonly logger = new Logger(LeavesService.name);

  constructor(private readonly prisma: PrismaService) {}

  async getLeaveTypes(tenantId: string) {
    return this.prisma.leaveType.findMany({
      where: { tenantId, isActive: true },
      orderBy: { code: 'asc' },
    });
  }

  async getBalances(tenantId: string, employeeId: string, year = new Date().getFullYear()) {
    return this.prisma.leaveBalance.findMany({
      where: {
        tenantId,
        employeeId,
        leaveYear: year,
      },
      include: {
        leaveType: true,
      },
    });
  }

  // Calculate leave days with optional Sandwich Rule execution
  calculateLeaveDays(
    fromDateStr: string,
    toDateStr: string,
    isHalfDay: boolean,
    sandwichRule: boolean
  ): number {
    if (isHalfDay) return 0.5;

    const fromDate = new Date(fromDateStr);
    const toDate = new Date(toDateStr);

    let count = 0;
    const cur = new Date(fromDate);

    while (cur <= toDate) {
      const dayOfWeek = cur.getDay(); // 0 = Sun, 6 = Sat
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

      if (!isWeekend || sandwichRule) {
        count += 1;
      }
      cur.setDate(cur.getDate() + 1);
    }

    return count;
  }

  async apply(
    tenantId: string,
    employeeId: string,
    data: {
      leaveTypeId: string;
      fromDate: string;
      toDate: string;
      isHalfDay?: boolean;
      halfDayType?: string;
      reason: string;
    }
  ) {
    const leaveType = await this.prisma.leaveType.findFirst({
      where: { id: data.leaveTypeId, tenantId },
    });

    if (!leaveType) {
      throw new NotFoundException(`Leave type ${data.leaveTypeId} not found.`);
    }

    const year = new Date(data.fromDate).getFullYear();

    // Check balance
    const balance = await this.prisma.leaveBalance.findUnique({
      where: {
        employeeId_leaveTypeId_leaveYear: {
          employeeId,
          leaveTypeId: data.leaveTypeId,
          leaveYear: year,
        },
      },
    });

    const totalDays = this.calculateLeaveDays(
      data.fromDate,
      data.toDate,
      data.isHalfDay || false,
      leaveType.sandwichRule
    );

    if (balance && Number(balance.currentBalance) < totalDays && leaveType.code !== 'LOP') {
      throw new BadRequestException(
        `Insufficient leave balance. Requested: ${totalDays} days, Available: ${balance.currentBalance} days.`
      );
    }

    return this.prisma.leaveApplication.create({
      data: {
        tenantId,
        employeeId,
        leaveTypeId: data.leaveTypeId,
        fromDate: new Date(data.fromDate),
        toDate: new Date(data.toDate),
        totalDays,
        isHalfDay: data.isHalfDay || false,
        halfDayType: data.halfDayType || null,
        reason: data.reason,
        status: 'PENDING',
      },
      include: {
        leaveType: true,
      },
    });
  }

  async approve(
    tenantId: string,
    applicationId: string,
    approverUserId: string,
    action: 'APPROVED' | 'REJECTED',
    remarks?: string
  ) {
    const app = await this.prisma.leaveApplication.findFirst({
      where: { id: applicationId, tenantId },
      include: { employee: true, leaveType: true },
    });

    if (!app) {
      throw new NotFoundException(`Leave application ${applicationId} not found.`);
    }

    // Anti-tampering check: Prevent self-approval
    if (app.employee.userId === approverUserId) {
      throw new ForbiddenException('Anti-Tampering Rule: You cannot approve your own leave application.');
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.leaveApplication.update({
        where: { id: applicationId },
        data: {
          status: action as any,
          actionedBy: approverUserId,
          actionRemarks: remarks || null,
        },
      });

      if (action === 'APPROVED') {
        const year = new Date(app.fromDate).getFullYear();
        const balance = await tx.leaveBalance.findUnique({
          where: {
            employeeId_leaveTypeId_leaveYear: {
              employeeId: app.employeeId,
              leaveTypeId: app.leaveTypeId,
              leaveYear: year,
            },
          },
        });

        if (balance) {
          const newAvailed = Number(balance.availed) + Number(app.totalDays);
          const newBalance = Number(balance.currentBalance) - Number(app.totalDays);

          await tx.leaveBalance.update({
            where: { id: balance.id },
            data: {
              availed: newAvailed,
              currentBalance: newBalance,
            },
          });
        }
      }

      await tx.auditLog.create({
        data: {
          tenantId,
          userId: approverUserId,
          action: `LEAVE_${action}`,
          entityType: 'LEAVE',
          entityId: applicationId,
          newValues: { action, totalDays: app.totalDays, remarks },
        },
      });

      return updated;
    });
  }
}
