import { Injectable, NotFoundException, BadRequestException, ForbiddenException, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class AttendanceService {
  private readonly logger = new Logger(AttendanceService.name);

  constructor(private readonly prisma: PrismaService) {}

  // Haversine formula to compute distance in meters between punch coordinates and branch geofence
  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371e3; // Earth radius in meters
    const phi1 = (lat1 * Math.PI) / 180;
    const phi2 = (lat2 * Math.PI) / 180;
    const deltaPhi = ((lat2 - lat1) * Math.PI) / 180;
    const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
      Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  async punch(
    tenantId: string,
    employeeId: string,
    data: {
      punchType: 'CHECK_IN' | 'CHECK_OUT' | 'BREAK_IN' | 'BREAK_OUT';
      source?: string;
      latitude?: number;
      longitude?: number;
      deviceId?: string;
    }
  ) {
    const employee = await this.prisma.employee.findFirst({
      where: { id: employeeId, tenantId },
      include: { branch: true },
    });

    if (!employee) {
      throw new NotFoundException(`Employee ${employeeId} not found.`);
    }

    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const todayDate = new Date(todayStr);

    // Geofence verification if coordinates provided
    let isWithinGeofence = true;
    if (data.latitude && data.longitude && employee.branch.latitude && employee.branch.longitude) {
      const distance = this.calculateDistance(
        data.latitude,
        data.longitude,
        Number(employee.branch.latitude),
        Number(employee.branch.longitude)
      );
      const allowedRadius = employee.branch.geofenceRadius || 200;
      isWithinGeofence = distance <= allowedRadius;
    }

    return this.prisma.$transaction(async (tx) => {
      // 1. Append immutable punch event
      const rawEvent = await tx.rawAttendanceEvent.create({
        data: {
          tenantId,
          employeeId,
          deviceId: data.deviceId || null,
          punchTime: now,
          punchType: data.punchType as any,
          source: data.source || 'WEB_PORTAL',
          latitude: data.latitude || null,
          longitude: data.longitude || null,
          rawPayload: { isWithinGeofence },
        },
      });

      // 2. Fetch or create daily summary
      let summary = await tx.dailyAttendanceSummary.findUnique({
        where: {
          employeeId_attendanceDate: {
            employeeId,
            attendanceDate: todayDate,
          },
        },
      });

      if (!summary) {
        summary = await tx.dailyAttendanceSummary.create({
          data: {
            tenantId,
            employeeId,
            attendanceDate: todayDate,
            firstIn: data.punchType === 'CHECK_IN' ? now : null,
            lastOut: data.punchType === 'CHECK_OUT' ? now : null,
            status: 'PRESENT',
            totalWorkMinutes: 0,
          },
        });
      } else {
        const updateData: any = {};
        if (data.punchType === 'CHECK_IN' && !summary.firstIn) {
          updateData.firstIn = now;
        }
        if (data.punchType === 'CHECK_OUT') {
          updateData.lastOut = now;
          if (summary.firstIn) {
            const diffMs = now.getTime() - new Date(summary.firstIn).getTime();
            const minutes = Math.floor(diffMs / (1000 * 60));
            updateData.totalWorkMinutes = minutes;
            updateData.status = minutes >= 480 ? 'PRESENT' : minutes >= 240 ? 'HALF_DAY' : 'ABSENT';
          }
        }

        summary = await tx.dailyAttendanceSummary.update({
          where: { id: summary.id },
          data: updateData,
        });
      }

      this.logger.log(`Punch recorded for employee ${employeeId}: ${data.punchType}`);
      return { rawEvent, summary, isWithinGeofence };
    });
  }

  async getTodayStatus(tenantId: string, employeeId: string) {
    const todayStr = new Date().toISOString().split('T')[0];
    const todayDate = new Date(todayStr);

    const summary = await this.prisma.dailyAttendanceSummary.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId,
          attendanceDate: todayDate,
        },
      },
    });

    const punches = await this.prisma.rawAttendanceEvent.findMany({
      where: {
        tenantId,
        employeeId,
        punchTime: { gte: todayDate },
      },
      orderBy: { punchTime: 'asc' },
    });

    return { summary, punches };
  }

  async getHistory(tenantId: string, employeeId: string, fromDate: string, toDate: string) {
    return this.prisma.dailyAttendanceSummary.findMany({
      where: {
        tenantId,
        employeeId,
        attendanceDate: {
          gte: new Date(fromDate),
          lte: new Date(toDate),
        },
      },
      orderBy: { attendanceDate: 'desc' },
      include: {
        regularizations: true,
      },
    });
  }

  async regularize(
    tenantId: string,
    employeeId: string,
    data: {
      dailySummaryId: string;
      requestedIn?: string;
      requestedOut?: string;
      reason: string;
    }
  ) {
    const summary = await this.prisma.dailyAttendanceSummary.findFirst({
      where: { id: data.dailySummaryId, tenantId, employeeId },
    });

    if (!summary) {
      throw new NotFoundException(`Attendance summary record ${data.dailySummaryId} not found.`);
    }

    if (summary.isLocked) {
      throw new BadRequestException('This attendance period is locked by payroll and cannot be regularized.');
    }

    return this.prisma.attendanceRegularization.create({
      data: {
        dailySummaryId: data.dailySummaryId,
        requestedIn: data.requestedIn ? new Date(data.requestedIn) : null,
        requestedOut: data.requestedOut ? new Date(data.requestedOut) : null,
        reason: data.reason,
        status: 'PENDING',
      },
    });
  }

  async approveRegularization(
    tenantId: string,
    regularizationId: string,
    approverUserId: string,
    action: 'APPROVED' | 'REJECTED',
    remarks?: string
  ) {
    const reg = await this.prisma.attendanceRegularization.findUnique({
      where: { id: regularizationId },
      include: { dailySummary: { include: { employee: true } } },
    });

    if (!reg) {
      throw new NotFoundException(`Regularization request ${regularizationId} not found.`);
    }

    // Anti-tampering: Prevent self-approval
    if (reg.dailySummary.employee.userId === approverUserId) {
      throw new ForbiddenException('Anti-Tampering Rule: You cannot approve your own attendance regularization.');
    }

    return this.prisma.$transaction(async (tx) => {
      const updatedReg = await tx.attendanceRegularization.update({
        where: { id: regularizationId },
        data: {
          status: action as any,
          approvedBy: approverUserId,
          approvedAt: new Date(),
        },
      });

      if (action === 'APPROVED') {
        const updateData: any = { isRegularized: true };
        if (reg.requestedIn) updateData.firstIn = reg.requestedIn;
        if (reg.requestedOut) updateData.lastOut = reg.requestedOut;
        updateData.status = 'PRESENT';
        updateData.totalWorkMinutes = 480; // Full productive day on approved regularization

        await tx.dailyAttendanceSummary.update({
          where: { id: reg.dailySummaryId },
          data: updateData,
        });
      }

      await tx.auditLog.create({
        data: {
          tenantId,
          userId: approverUserId,
          action: `REGULARIZATION_${action}`,
          entityType: 'ATTENDANCE',
          entityId: reg.dailySummaryId,
          newValues: { regularizationId, action, remarks },
        },
      });

      return updatedReg;
    });
  }
}
