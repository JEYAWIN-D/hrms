import { Test, TestingModule } from '@nestjs/testing';
import { AttendanceService } from './attendance.service';
import { PrismaService } from '../../database/prisma.service';
import { ForbiddenException, NotFoundException } from '@nestjs/common';

describe('AttendanceService', () => {
  let service: AttendanceService;
  let prismaMock: any;

  beforeEach(async () => {
    prismaMock = {
      employee: { findFirst: jest.fn() },
      rawAttendanceEvent: { create: jest.fn() },
      dailyAttendanceSummary: { findUnique: jest.fn(), findFirst: jest.fn(), create: jest.fn(), update: jest.fn() },
      attendanceRegularization: { create: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
      auditLog: { create: jest.fn() },
      $transaction: jest.fn((cb) => cb(prismaMock)),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AttendanceService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<AttendanceService>(AttendanceService);
  });

  it('should block self-approval of attendance regularization requests', async () => {
    prismaMock.attendanceRegularization.findUnique.mockResolvedValue({
      id: 'reg-1',
      dailySummary: {
        employee: { userId: 'user-emp-1' },
      },
    });

    await expect(
      service.approveRegularization('tenant-1', 'reg-1', 'user-emp-1', 'APPROVED')
    ).rejects.toThrow(ForbiddenException);
  });

  it('should approve regularization and recalculate daily summary to PRESENT', async () => {
    prismaMock.attendanceRegularization.findUnique.mockResolvedValue({
      id: 'reg-2',
      dailySummaryId: 'summary-2',
      requestedIn: new Date('2026-11-20T09:00:00Z'),
      requestedOut: new Date('2026-11-20T18:00:00Z'),
      dailySummary: {
        employee: { userId: 'user-emp-2' },
      },
    });
    prismaMock.attendanceRegularization.update.mockResolvedValue({ id: 'reg-2', status: 'APPROVED' });

    const result = await service.approveRegularization('tenant-1', 'reg-2', 'manager-user-1', 'APPROVED');
    expect(result.status).toBe('APPROVED');
    expect(prismaMock.dailyAttendanceSummary.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'summary-2' },
        data: expect.objectContaining({ status: 'PRESENT', isRegularized: true, totalWorkMinutes: 480 }),
      })
    );
  });
});
