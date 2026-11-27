describe('Financial Math Precision & Decimal Integrity (Jest Engine)', () => {
  it('should guarantee exact decimal string scaled operations without binary float drift', () => {
    function toCents(val) {
      const parts = val.split('.');
      const whole = parts[0];
      const frac = (parts[1] || '00').padEnd(2, '0').slice(0, 2);
      return BigInt(whole) * 100n + BigInt(frac);
    }

    function fromCents(cents) {
      const whole = cents / 100n;
      const frac = (cents % 100n).toString().padStart(2, '0');
      return `${whole}.${frac}`;
    }

    const basic = '160416.50';
    const hra = '80208.25';
    const special = '80208.25';

    const totalCents = toCents(basic) + toCents(hra) + toCents(special);
    expect(fromCents(totalCents)).toBe('320833.00');
  });

  it('should accurately calculate prorated salary for 28 paid days out of 30 total days', () => {
    const monthlyGrossCents = 30000000n; // 300,000.00
    const totalDays = 30n;
    const paidDays = 28n;

    const proratedGrossCents = (monthlyGrossCents * paidDays) / totalDays;
    expect(proratedGrossCents).toBe(28000000n); // Exact 280,000.00
  });
});
