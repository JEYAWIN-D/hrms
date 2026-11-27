import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class WorkflowService {
  constructor(private readonly prisma: PrismaService) {}

  async getPendingApprovals(tenantId: string, actorUserId: string) {
    // 1. Pending Leaves
    const leaves = await this.prisma.leaveApplication.findMany({
      where: {
        tenantId,
        status: 'PENDING',
        employee: { reportingManager: { userId: actorUserId } },
      },
      include: {
        employee: {
          select: {
            id: true,
            employeeNumber: true,
            profile: { select: { firstName: true, lastName: true } },
            department: { select: { name: true } },
          },
        },
        leaveType: true,
      },
    });

    // 2. Pending Attendance Regularizations
    const regularizations = await this.prisma.attendanceRegularization.findMany({
      where: {
        status: 'PENDING',
        dailySummary: {
          tenantId,
          employee: { reportingManager: { userId: actorUserId } },
        },
      },
      include: {
        dailySummary: {
          include: {
            employee: {
              select: {
                id: true,
                employeeNumber: true,
                profile: { select: { firstName: true, lastName: true } },
              },
            },
          },
        },
      },
    });

    // 3. Pending Loans
    const loans = await this.prisma.employeeLoan.findMany({
      where: {
        tenantId,
        status: 'PENDING',
      },
      include: {
        employee: {
          select: {
            id: true,
            employeeNumber: true,
            profile: { select: { firstName: true, lastName: true } },
          },
        },
      },
    });

    return {
      leaves,
      regularizations,
      loans,
      totalPending: leaves.length + regularizations.length + loans.length,
    };
  }
}
