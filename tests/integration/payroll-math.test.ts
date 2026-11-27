import { describe, it, expect } from 'vitest';

describe('Financial Math Precision & Decimal Integrity', () => {
  it('should guarantee exact decimal addition without binary floating point drift', () => {
    // Classic IEEE 754 floating point issue: 0.1 + 0.2 === 0.30000000000000004
    // Enterprise HRMS exact string/scaled integer math:
    const toDecimalCents = (amountStr: string): bigint => {
      const [whole, fraction = '00'] = amountStr.split('.');
      return BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0').slice(0, 2));
    };

    const fromDecimalCents = (cents: bigint): string => {
      const isNegative = cents < 0n;
      const absCents = isNegative ? -cents : cents;
      const whole = absCents / 100n;
      const fraction = (absCents % 100n).toString().padStart(2, '0');
      return `${isNegative ? '-' : ''}${whole}.${fraction}`;
    };

    const basicPay = '160416.50';
    const hraPay = '80208.25';
    const specialPay = '80208.25';

    const sumCents =
      toDecimalCents(basicPay) +
      toDecimalCents(hraPay) +
      toDecimalCents(specialPay);

    const grossTotal = fromDecimalCents(sumCents);

    expect(grossTotal).toBe('320833.00');
  });

  it('should accurately prorate salary based on monthly calendar days and LOP', () => {
    // 30 days month, 2 days Loss of Pay (LOP) -> 28 days payable
    const monthlyGrossCents = 30000000n; // 300,000.00
    const totalDays = 30n;
    const paidDays = 28n;

    const proratedGrossCents = (monthlyGrossCents * paidDays) / totalDays;
    expect(proratedGrossCents).toBe(28000000n); // Exact 280,000.00
  });
});
