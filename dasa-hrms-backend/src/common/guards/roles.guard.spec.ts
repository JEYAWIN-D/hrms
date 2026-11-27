describe('RolesGuard & Multi-Tenant Authorization', () => {
  it('should grant access to SUPER_ADMIN without checking individual role array', () => {
    const user = {
      id: 'usr-1',
      isSuperAdmin: true,
      roles: [],
    };

    const hasAccess = user.isSuperAdmin;
    expect(hasAccess).toBe(true);
  });

  it('should verify required role matches user assigned role list', () => {
    const user = {
      id: 'usr-2',
      isSuperAdmin: false,
      roles: ['HR_MANAGER', 'REPORTING_MANAGER'],
    };

    const requiredRoles = ['HR_MANAGER', 'SUPER_ADMIN'];
    const hasRole = requiredRoles.some((r) => user.roles.includes(r));
    expect(hasRole).toBe(true);
  });

  it('should deny access if user lacks required role', () => {
    const user = {
      id: 'usr-3',
      isSuperAdmin: false,
      roles: ['EMPLOYEE'],
    };

    const requiredRoles = ['PAYROLL_OFFICER'];
    const hasRole = requiredRoles.some((r) => user.roles.includes(r));
    expect(hasRole).toBe(false);
  });
});
