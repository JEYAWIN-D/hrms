import { LoansService } from './loans.service';

describe('LoansService Amortization Math', () => {
  const service = new LoansService({} as any);

  it('should compute zero interest loan EMI as exact equal principal splits', () => {
    // 60,000 INR principal over 6 months zero interest = 10,000 INR / month
    const { monthlyEmi, totalInterest } = service.calculateEmi(60000, 0, 6, 'ZERO_INTEREST');
    expect(monthlyEmi).toBe(10000);
    expect(totalInterest).toBe(0);
  });

  it('should compute flat interest loan EMI correctly', () => {
    // 100,000 INR principal, 12% annual flat rate for 1 year (12 months)
    // Total interest = 100,000 * 0.12 = 12,000 INR
    // Monthly EMI = 112,000 / 12 = 9,333.33 INR
    const { monthlyEmi, totalInterest } = service.calculateEmi(100000, 12, 12, 'FLAT');
    expect(totalInterest).toBe(12000);
    expect(monthlyEmi).toBe(9333.33);
  });

  it('should compute reducing balance EMI correctly', () => {
    // 100,000 INR principal, 12% annual reducing rate for 1 year (12 months)
    // Standard EMI formula: ~8,884.88 INR
    const { monthlyEmi, totalInterest } = service.calculateEmi(100000, 12, 12, 'REDUCING_BALANCE');
    expect(monthlyEmi).toBe(8884.88);
    expect(totalInterest).toBe(6618.56);
  });
});
