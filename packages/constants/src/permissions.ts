export const PERMISSIONS = {
  // Tenancy & Organization
  TENANT_MANAGE: 'tenant:manage',
  COMPANY_VIEW: 'company:view',
  COMPANY_MANAGE: 'company:manage',
  BRANCH_MANAGE: 'branch:manage',
  DEPARTMENT_MANAGE: 'department:manage',
  DESIGNATION_MANAGE: 'designation:manage',

  // Employees
  EMPLOYEE_VIEW: 'employee:view',
  EMPLOYEE_CREATE: 'employee:create',
  EMPLOYEE_UPDATE: 'employee:update',
  EMPLOYEE_DELETE: 'employee:delete',
  EMPLOYEE_DOCS_VIEW: 'employee_docs:view',
  EMPLOYEE_DOCS_MANAGE: 'employee_docs:manage',

  // Attendance & Shift
  ATTENDANCE_VIEW: 'attendance:view',
  ATTENDANCE_PUNCH: 'attendance:punch',
  ATTENDANCE_REGULARIZE: 'attendance:regularize',
  ATTENDANCE_APPROVE: 'attendance:approve',
  ATTENDANCE_LOCK: 'attendance:lock',
  SHIFT_MANAGE: 'shift:manage',

  // Leave & Overtime
  LEAVE_APPLY: 'leave:apply',
  LEAVE_APPROVE: 'leave:approve',
  LEAVE_MANAGE: 'leave:manage',
  OVERTIME_REQUEST: 'overtime:request',
  OVERTIME_APPROVE: 'overtime:approve',

  // Payroll & Comp
  PAYROLL_VIEW: 'payroll:view',
  PAYROLL_PROCESS: 'payroll:process',
  PAYROLL_APPROVE: 'payroll:approve',
  PAYROLL_LOCK: 'payroll:lock',
  PAYROLL_DISBURSE: 'payroll:disburse',
  PAYSLIP_VIEW_OWN: 'payslip:view_own',
  PAYSLIP_VIEW_ALL: 'payslip:view_all',

  // System & Audits
  AUDIT_VIEW: 'audit:view',
  SETTINGS_MANAGE: 'settings:manage',
} as const;

export type PermissionCode = typeof PERMISSIONS[keyof typeof PERMISSIONS];
