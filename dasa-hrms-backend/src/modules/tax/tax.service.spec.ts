import { TaxService } from './tax.service';

describe('TaxService Full & Final Separation Math', () => {
  it('should calculate notice shortfall, leave encashment and statutory gratuity', async () => {
    const prismaMock: any = {
      employee: {
        findFirst: jest.fn().mockResolvedValue({
          id: 'emp-exit-1',
          joiningDate: new Date('2018-01-01'), // 6+ years service (eligible for gratuity)
          noticePeriodDays: 60,
          salaryAssignments: [{ grossMonthly: 60000, isActive: true }],
          leaveBalances: [{ currentBalance: 20 }], // 20 days PL
          loans: [{ outstanding: 15000, status: 'APPROVED' }],
        }),
      },
    };

    const service = new TaxService(prismaMock);

    // Served only 30 days of 60 required (30 days shortfall)
    const result = await service.calculateFullAndFinal('tenant-1', 'emp-exit-1', {
      resignationDate: '2026-10-01',
      lastWorkingDate: '2026-11-01',
      noticePeriodServedDays: 30,
    });

    // Basic = 60,000 * 0.5 = 30,000 INR
    // Notice Shortfall = (60,000 / 30) * 30 = 60,000 INR
    expect(result.noticeShortfallDays).toBe(30);
    expect(result.noticeRecoveryAmount).toBe(60000);

    // Leave Encashment = (30,000 / 30) * 20 = 20,000 INR
    expect(result.leaveEncashmentAmount).toBe(20000);

    // Service years = 8 years -> Gratuity = (15 * 30,000 * 8) / 26 = ~138,461.54 INR
    expect(result.serviceYears).toBeGreaterThanOrEqual(5);
    expect(result.gratuityAmount).toBe(138461.54);

    // Loan recovery = 15,000 INR
    expect(result.loanRecoveryAmount).toBe(15000);

    // Net settlement = Leave (20k) + Gratuity (138,461.54) - Notice (60k) - Loan (15k) = 83,461.54 INR
    expect(result.netSettlementAmount).toBe(83461.54);
  });
});
