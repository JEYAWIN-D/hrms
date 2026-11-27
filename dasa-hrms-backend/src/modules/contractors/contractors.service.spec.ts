import { Test, TestingModule } from '@nestjs/testing';
import { ContractorsService } from './contractors.service';
import { PrismaService } from '../../database/prisma.service';
import { BadRequestException } from '@nestjs/common';

describe('ContractorsService', () => {
  let service: ContractorsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ContractorsService,
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<ContractorsService>(ContractorsService);
  });

  it('should list staffing agency vendors with active contractor counts', async () => {
    const vendors = await service.getVendors('tenant-1');
    expect(vendors.length).toBeGreaterThan(0);
    expect(vendors[0].clraLicenseNumber).toBeDefined();
    expect(vendors[0].activeContractorsCount).toBeGreaterThan(0);
  });

  it('should reconcile monthly contractor attendance billing with 18% GST', async () => {
    const rec = await service.reconcileBilling('tenant-1', 'con-101', 10, 2026, 20);
    expect(rec.billedDays).toBe(20);
    expect(rec.dailyRate).toBe(3500);
    expect(rec.basePayableAmount).toBe(70000);
    expect(rec.gstAmount).toBe(12600);
    expect(rec.totalInvoiceValue).toBe(82600);
    expect(rec.status).toBe('VERIFIED_MATCH');
  });

  it('should reject billing days exceeding monthly working days ceiling', async () => {
    await expect(
      service.reconcileBilling('tenant-1', 'con-101', 10, 2026, 25)
    ).rejects.toThrow(BadRequestException);
  });
});
