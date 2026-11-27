import { describe, it, expect } from 'vitest';

describe('Security Assessment: IDOR & Scope Boundary Enforcement', () => {
  it('should reject manager approval requests for employees outside reporting hierarchy', () => {
    const managerAlice = { id: 'mgr-alice', directReportees: ['emp-bob', 'emp-charlie'] };
    const employeeDave = { id: 'emp-dave', reportingManagerId: 'mgr-eve' };

    const canManagerApprove = (managerId: string, targetEmployeeId: string): boolean => {
      if (managerId === managerAlice.id) {
        return managerAlice.directReportees.includes(targetEmployeeId);
      }
      return false;
    };

    // Alice approves Bob -> Allowed
    expect(canManagerApprove(managerAlice.id, 'emp-bob')).toBe(true);

    // Alice attempts IDOR approval on Dave (outside reporting tree) -> Forbidden
    expect(canManagerApprove(managerAlice.id, employeeDave.id)).toBe(false);
  });
});
