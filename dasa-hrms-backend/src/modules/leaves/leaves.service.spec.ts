import { Test, TestingModule } from '@nestjs/testing';
import { LeavesService } from './leaves.service';
import { PrismaService } from '../../database/prisma.service';
import { ForbiddenException, BadRequestException } from '@nestjs/common';

describe('LeavesService', () => {
  let service: LeavesService;
  let prismaMock: any;

  beforeEach(async () => {
    prismaMock = {
      leaveType: { findFirst: jest.fn() },
      leaveBalance: { findUnique: jest.fn(), update: jest.fn() },
      leaveApplication: { create: jest.fn(), findFirst: jest.fn(), update: jest.fn() },
      auditLog: { create: jest.fn() },
      $transaction: jest.fn((cb) => cb(prismaMock)),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LeavesService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<LeavesService>(LeavesService);
  });

  it('should compute exact leave days and include weekends only when sandwich rule is active', () => {
    // 2026-11-20 (Friday) to 2026-11-23 (Monday): 4 calendar days (Fri, Sat, Sun, Mon)
    const withoutSandwich = service.calculateLeaveDays('2026-11-20', '2026-11-23', false, false);
    expect(withoutSandwich).toBe(2); // Fri + Mon only

    const withSandwich = service.calculateLeaveDays('2026-11-20', '2026-11-23', false, true);
    expect(withSandwich).toBe(4); // Fri + Sat + Sun + Mon
  });

  it('should block self-approval of leave applications', async () => {
    prismaMock.leaveApplication.findFirst.mockResolvedValue({
      id: 'leave-app-1',
      employee: { userId: 'applicant-user-1' },
      leaveType: { code: 'CL' },
    });

    await expect(
      service.approve('tenant-1', 'leave-app-1', 'applicant-user-1', 'APPROVED')
    ).rejects.toThrow(ForbiddenException);
  });
});
