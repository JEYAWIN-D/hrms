import { DecimalMath, PayrollService } from './payroll.service';

describe('PayrollService & DecimalMath', () => {
  it('should guarantee zero IEEE-754 floating point drift using scaled BigInt paise', () => {
    // In standard IEEE-754 floating point: 0.1 + 0.2 = 0.30000000000000004
    const p1 = DecimalMath.toPaise(0.1);
    const p2 = DecimalMath.toPaise(0.2);
    const sumPaise = p1 + p2;
    expect(DecimalMath.fromPaise(sumPaise)).toBe('0.30'); // Exactly 0.30
  });

  it('should compute exact EPF statutory ceiling cap at Rs 15,000 basic wage', () => {
    const service = new PayrollService({} as any);

    // Basic 50,000 INR (5,000,000 paise) - capped at 15,000 basic wage ceiling (1,500,000 paise)
    // 12% of 15,000 = 1,800 INR (180,000 paise)
    const result = service.calculateEmployeeStatutory(
      5000000n, // Gross 50,000
      2500000n  // Basic 25,000
    );

    expect(result.epfEmployee).toBe(180000n); // 1,800.00 INR
    expect(result.epsEmployer).toBe(124950n); // ~8.33% of 15,000 capped at 125,000 paise
    expect(result.pt).toBe(20000n);           // 200.00 INR PT
    expect(result.esicEmployee).toBe(0n);      // Not eligible since gross > 21,000 INR
  });

  it('should apply ESIC deductions when gross is less than or equal to Rs 21,000', () => {
    const service = new PayrollService({} as any);

    // Gross 18,000 INR (1,800,000 paise), Basic 9,000 INR (900,000 paise)
    // 0.75% of 18,000 = 135 INR (13,500 paise)
    const result = service.calculateEmployeeStatutory(1800000n, 900000n);
    expect(result.esicEmployee).toBe(13500n);  // 135.00 INR
    expect(result.esicEmployer).toBe(58500n);  // 3.25% of 18,000 = 585.00 INR
  });
});
