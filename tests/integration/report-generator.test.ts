import { describe, it, expect } from 'vitest';

describe('Custom Report Builder & Query Security', () => {
  it('should sanitize query parameters and disallow unauthorized SQL keywords in report builder', () => {
    const isParamSafe = (param: string) => {
      const forbiddenPatterns = [';', '--', 'DROP', 'ALTER', 'DELETE', 'TRUNCATE', 'UNION'];
      return !forbiddenPatterns.some((pattern) => param.toUpperCase().includes(pattern));
    };

    expect(isParamSafe('Software Engineering')).toBe(true);
    expect(isParamSafe("Engineering'; DROP TABLE users; --")).toBe(false);
  });

  it('should enforce role-scoping on financial salary report fields', () => {
    const userRole = 'EMPLOYEE';
    const confidentialFields = ['grossSalary', 'basicPay', 'panNumber', 'bankAccount'];

    const filterExposedFields = (fields: string[], role: string) => {
      if (role === 'SUPER_ADMIN' || role === 'HR_MANAGER' || role === 'PAYROLL_OFFICER') {
        return fields;
      }
      return fields.filter((f) => !confidentialFields.includes(f));
    };

    const requested = ['employeeName', 'department', 'grossSalary', 'joiningDate'];
    const filtered = filterExposedFields(requested, userRole);

    expect(filtered).not.toContain('grossSalary');
    expect(filtered).toEqual(['employeeName', 'department', 'joiningDate']);
  });
});
