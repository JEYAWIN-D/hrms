import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class ShiftsService {
  constructor(private readonly prisma: PrismaService) {}

  async getShifts(tenantId: string) {
    return this.prisma.shiftMaster.findMany({
      where: { tenantId, isActive: true },
      orderBy: { code: 'asc' },
    });
  }

  async createShift(
    tenantId: string,
    data: {
      code: string;
      name: string;
      startTime: string;
      endTime: string;
      breakDurationMin?: number;
      graceInMin?: number;
      graceOutMin?: number;
      isNightShift?: boolean;
      workDays?: number[];
    }
  ) {
    return this.prisma.shiftMaster.create({
      data: {
        tenantId,
        code: data.code,
        name: data.name,
        startTime: data.startTime,
        endTime: data.endTime,
        breakDurationMin: data.breakDurationMin ?? 60,
        graceInMin: data.graceInMin ?? 15,
        graceOutMin: data.graceOutMin ?? 15,
        isNightShift: data.isNightShift ?? false,
        workDays: data.workDays ?? [1, 2, 3, 4, 5],
      },
    });
  }

  async getRoster(tenantId: string, fromDate: string, toDate: string, departmentId?: string) {
    return this.prisma.rosterSchedule.findMany({
      where: {
        tenantId,
        scheduleDate: {
          gte: new Date(fromDate),
          lte: new Date(toDate),
        },
        ...(departmentId ? { employee: { departmentId } } : {}),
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
        shift: true,
      },
      orderBy: { scheduleDate: 'asc' },
    });
  }

  async assignRoster(
    tenantId: string,
    assignments: { employeeId: string; shiftId: string; scheduleDate: string }[]
  ) {
    return this.prisma.$transaction(
      assignments.map((a) =>
        this.prisma.rosterSchedule.upsert({
          where: {
            employeeId_scheduleDate: {
              employeeId: a.employeeId,
              scheduleDate: new Date(a.scheduleDate),
            },
          },
          update: { shiftId: a.shiftId },
          create: {
            tenantId,
            employeeId: a.employeeId,
            shiftId: a.shiftId,
            scheduleDate: new Date(a.scheduleDate),
          },
        })
      )
    );
  }
}
