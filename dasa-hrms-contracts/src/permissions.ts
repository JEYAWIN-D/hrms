export const PERMISSIONS = {
  // Tenancy & IAM
  TENANT_READ: 'tenant:read',
  TENANT_UPDATE: 'tenant:update',
  TENANT_PROVISION: 'tenant:provision',
  IAM_USER_MANAGE: 'iam:user_manage',
  IAM_ROLE_MANAGE: 'iam:role_manage',
  IAM_SESSION_REVOKE: 'iam:session_revoke',

  // Organization Master
  ORG_COMPANY_MANAGE: 'org:company_manage',
  ORG_BRANCH_MANAGE: 'org:branch_manage',
  ORG_DEPARTMENT_MANAGE: 'org:department_manage',
  ORG_DESIGNATION_MANAGE: 'org:designation_manage',

  // Employee 360
  EMPLOYEE_CREATE: 'employee:create',
  EMPLOYEE_READ_ALL: 'employee:read_all',
  EMPLOYEE_READ_TEAM: 'employee:read_team',
  EMPLOYEE_READ_SELF: 'employee:read_self',
  EMPLOYEE_UPDATE_GENERAL: 'employee:update_general',
  EMPLOYEE_UPDATE_SENSITIVE: 'employee:update_sensitive',
  EMPLOYEE_UPDATE_SELF: 'employee:update_self',
  EMPLOYEE_ARCHIVE: 'employee:archive',
  EMPLOYEE_DELETE: 'employee:delete',

  // Document Vault & Verification
  DOCUMENT_UPLOAD_SELF: 'document:upload_self',
  DOCUMENT_UPLOAD_ANY: 'document:upload_any',
  DOCUMENT_VERIFY: 'document:verify',
  DOCUMENT_VIEW_CONFIDENTIAL: 'document:view_confidential',
  DOCUMENT_DELETE: 'document:delete',

  // Shifts & Rosters
  SHIFT_MANAGE_MASTER: 'shift:manage_master',
  SHIFT_ROSTER_ASSIGN: 'shift:roster_assign',
  SHIFT_SWAP_REQUEST: 'shift:swap_request',
  SHIFT_SWAP_APPROVE: 'shift:swap_approve',

  // Attendance & Punches
  ATTENDANCE_PUNCH_WEB_GPS: 'attendance:punch_web_gps',
  ATTENDANCE_READ_ALL: 'attendance:read_all',
  ATTENDANCE_READ_TEAM: 'attendance:read_team',
  ATTENDANCE_READ_SELF: 'attendance:read_self',
  ATTENDANCE_REGULARIZE_REQ: 'attendance:regularize_req',
  ATTENDANCE_REGULARIZE_APP: 'attendance:regularize_app',
  ATTENDANCE_LOCK_PERIOD: 'attendance:lock_period',

  // Leave Management
  LEAVE_MANAGE_POLICY: 'leave:manage_policy',
  LEAVE_READ_ALL: 'leave:read_all',
  LEAVE_READ_TEAM: 'leave:read_team',
  LEAVE_READ_SELF: 'leave:read_self',
  LEAVE_APPLY_SELF: 'leave:apply_self',
  LEAVE_APPROVE_TEAM: 'leave:approve_team',
  LEAVE_ADJUST_BALANCE: 'leave:adjust_balance',

  // Compensation & CTC
  SALARY_VIEW_CTC_ALL: 'salary:view_ctc_all',
  SALARY_VIEW_CTC_TEAM: 'salary:view_ctc_team',
  SALARY_VIEW_CTC_SELF: 'salary:view_ctc_self',
  SALARY_MANAGE_STRUCTURES: 'salary:manage_structures',
  SALARY_ASSIGN_EMPLOYEE: 'salary:assign_employee',

  // Payroll Processing
  PAYROLL_SIMULATE: 'payroll:simulate',
  PAYROLL_APPROVE: 'payroll:approve',
  PAYROLL_LOCK: 'payroll:lock',
  PAYROLL_DISBURSE: 'payroll:disburse',
  PAYROLL_EXPORT_BANK: 'payroll:export_bank',
  PAYROLL_VIEW_PAYSLIP_ALL: 'payroll:view_payslip_all',
  PAYROLL_VIEW_PAYSLIP_SELF: 'payroll:view_payslip_self',

  // Tax Declarations & Statutory
  TAX_DECLARE_FORM12BB: 'tax:declare_form12bb',
  TAX_VERIFY_PROOFS: 'tax:verify_proofs',
  TAX_GENERATE_FORM16: 'tax:generate_form16',
  TAX_EXPORT_FORM24Q: 'tax:export_form24q',

  // Loans & Advances
  LOAN_APPLY_SELF: 'loan:apply_self',
  LOAN_READ_ALL: 'loan:read_all',
  LOAN_APPROVE: 'loan:approve',
  LOAN_DISBURSE: 'loan:disburse',
  LOAN_FORECLOSE: 'loan:foreclose',

  // Full and Final
  FNF_INITIATE: 'fnf:initiate',
  FNF_CALCULATE: 'fnf:calculate',
  FNF_APPROVE: 'fnf:approve',
  FNF_DISBURSE: 'fnf:disburse',

  // Reports & Auditing
  REPORT_VIEW_STANDARD: 'report:view_standard',
  REPORT_CUSTOM_BUILD: 'report:custom_build',
  REPORT_SCHEDULE: 'report:schedule',
  REPORT_EXPORT_DATA: 'report:export_data',
  AUDIT_READ_LOGS: 'audit:read_logs',
  AUDIT_EXPORT_TRAIL: 'audit:export_trail',
} as const;

export type PermissionKey = typeof PERMISSIONS[keyof typeof PERMISSIONS];
export type PermissionCode = PermissionKey;
export const PERMISSION_CODES = PERMISSIONS;
