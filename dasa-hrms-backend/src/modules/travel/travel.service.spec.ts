import { Test, TestingModule } from '@nestjs/testing';
import { TravelService } from './travel.service';
import { PrismaService } from '../../database/prisma.service';

describe('TravelService', () => {
  let service: TravelService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TravelService,
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<TravelService>(TravelService);
  });

  it('should create travel requisition with dynamic grade-based per diem limit', async () => {
    const created = await service.createRequest('tenant-1', {
      employeeId: 'emp-105',
      employeeName: 'Karthik Raja',
      purpose: 'Onsite cloud setup for automotive client',
      originCity: 'Bangalore',
      destinationCity: 'Pune',
      departureDate: '2026-12-10',
      returnDate: '2026-12-14',
      travelMode: 'FLIGHT',
      estimatedCost: 32000,
      advanceRequested: 10000,
      gradeLevel: 5,
    });

    expect(created.travelCode).toMatch(/^TRV-2026-\d{3}$/);
    expect(created.status).toBe('SUBMITTED');
    expect(created.perDiemLimit).toBe(5000);
  });

  it('should approve requisition and disburse requested advance', async () => {
    const approved = await service.approveRequest('trv-201', 'mgr-1');
    expect(approved.status).toBe('APPROVED');
    expect(approved.advanceDisbursed).toBe(15000);
  });

  it('should settle travel expense and calculate refund/reimbursement balance', async () => {
    const settled = await service.settleExpense('trv-201', 17200, ['bill1.pdf', 'bill2.pdf']);
    expect(settled.actualExpense).toBe(17200);
    expect(settled.advanceDisbursed).toBe(15000);
    expect(settled.balanceRefundOrPayable).toBe(2200);
    expect(settled.settlementType).toBe('PAYABLE_TO_EMPLOYEE');
  });
});
