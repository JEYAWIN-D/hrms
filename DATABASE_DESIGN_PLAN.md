# DASA TECH HRMS - DATABASE DESIGN PLAN

**Database Engine:** PostgreSQL 15+  
**ORM & Migration Tool:** Prisma ORM  
**Data Standards:** Financial Precision, Multi-Tenant Partitioning, Auditing  

---

## 1. Architectural Database Principles

1. **UUID Primary Keys:** All tables use `UUIDv4` primary keys to prevent enumeration attacks and support distributed/offline generation.
2. **Tenant Scoping:** Every operational and master data table contains `tenant_id` indexed with foreign key constraint to `tenants(id)`.
3. **Financial Precision:** Strict usage of `Decimal` (`NUMERIC(15, 2)` or `NUMERIC(18, 4)`) for all salaries, bonuses, taxes, deductions, and loan balances. JavaScript native floating point (`number`) is strictly forbidden for currency operations.
4. **Timezone Awareness:** All timestamps use `TIMESTAMPTZ` (`DateTime @db.Timestamptz(6)`). The company's canonical timezone (e.g. `Asia/Kolkata`, `America/New_York`) is stored in `companies` and applied during shift & attendance calculations.
5. **Effective Dating:** Policy tables (statutory slabs, salary structures, leave accruals) utilize `effective_from` and `effective_to` columns to preserve historical calculations when legal or organizational policies change.
6. **Soft Deletion & History:** Only soft deletion for standard UI entities; master career and audit records are append-only.
7. **Immutable Raw Punch Ledger:** Attendance biometric events are inserted into `raw_attendance_events` as an immutable append-only ledger. Calculated daily summaries in `attendance_summaries` reference the raw events.

---

## 2. Core Entity Domains & Relationships

### Identity, Tenancy & Access Control
- `Tenant`: Top-level tenant account (SaaS client).
- `TenantSubscription`: Plan, limits (employees, branches, storage), validity dates.
- `Company`: Multiple companies per tenant.
- `LegalEntity`: Statutory registration, GSTIN, PAN, CIN, PF registration code.
- `Branch`: Physical locations linked to a company.
- `User`: System user with email, hashed password (Argon2id), status, MFA status.
- `Role`: System and custom roles (e.g., SuperAdmin, TenantAdmin, HRManager, PayrollOfficer, Manager, Employee).
- `Permission`: Atomic permissions (`employee.create`, `payroll.process`, `leave.approve`).
- `RolePermission`: Many-to-many junction.
- `UserRole`: Assigns roles to users scoped by company and branch.

### Organization & Employment
- `Department`: Hierarchical department structure (`parent_department_id`).
- `Designation`: Job titles linked to career levels/grades.
- `Grade`: Pay grade and seniority banding.
- `CostCentre`: Accounting allocation units.
- `Employee`: Core employee record (`employee_number`, `company_id`, `branch_id`, `department_id`, `designation_id`, `reporting_manager_id`, `status`).
- `EmployeeProfile`: Demographics, gender, birth date, blood group, marital status.
- `EmployeeContact`: Addresses, phones, personal email.
- `EmployeeEmergencyContact`: Emergency names, relations, phones.
- `EmployeeBank`: Bank account, IFSC/routing, branch name, payment mode.
- `EmployeeStatutory`: PAN, Aadhaar, UAN/PF number, ESI number.
- `EmployeeDocument`: S3-backed document keys, document type, verification status, expiry date.
- `EmploymentHistory`: Immutable record of every promotion, transfer, salary increment, or status change.

### Workforce Operations (Attendance, Shifts, Leaves, Overtime)
- `AttendanceDevice`: Registered biometrics, face scanners, webhooks.
- `RawAttendanceEvent`: Immutable punch records (timestamp, device_id, punch_type, raw_payload).
- `DailyAttendanceSummary`: Calculated daily record (date, in_time, out_time, total_work_minutes, late_minutes, status: PRESENT, ABSENT, HALF_DAY, ON_LEAVE, HOLIDAY, WEEK_OFF).
- `AttendanceRegularization`: Correction request with approval workflow.
- `ShiftMaster`: Shift name, start_time, end_time, break_minutes, grace_in_minutes, grace_out_minutes, is_night_shift.
- `RosterSchedule`: Employee shift assignment per calendar day.
- `LeaveType`: Privilege, Casual, Sick, Maternity, Paternity, Unpaid LOP.
- `LeavePolicy`: Accrual rate, carry-forward limit, sandwich rule toggle, minimum service requirement.
- `LeaveBalance`: Employee balance per leave type per leave year.
- `LeaveTransaction`: Credit, debit, encashment, lapse audit record.
- `LeaveApplication`: Dates, half-day flags, reason, status, approval chain.
- `OvertimePolicy`: Multipliers (standard OT, holiday OT), cap hours.
- `OvertimeRequest`: Pre/post overtime hours, reason, approval.

### Payroll & Financial Operations
- `SalaryComponent`: Basic, HRA, Special Allowance, Conveyance, PF Employee, PF Employer, ESI, Professional Tax, TDS.
- `SalaryStructure`: Template containing formulas and percentage rules.
- `EmployeeSalary`: Individual salary breakdown with effective date.
- `PayrollPeriod`: Month, year, start_date, end_date, cutoff_date, is_locked.
- `PayrollRun`: Batch run header (company_id, period_id, status: DRAFT, SIMULATED, VERIFIED, APPROVED, LOCKED, PAID).
- `PayrollRunEmployee`: Individual payout in the run (gross, net, total deductions, lop_days, ot_hours).
- `PayrollEarning`: Itemized earnings per employee per run.
- `PayrollDeduction`: Itemized deductions per employee per run.
- `Payslip`: Generated and signed payslip record.
- `ExpenseClaim`: Claim submission, receipts, category, amount, approval status.
- `EmployeeLoan`: Principal, interest rate, tenure, EMI, remaining balance.
- `LoanRepayment`: Monthly EMI deduction synced with payroll.

### Cross-Cutting Engines
- `ApprovalWorkflow`: Configurable workflow definitions by entity type (`LEAVE`, `EXPENSE`, `PAYROLL`, `REQUISITION`).
- `ApprovalRequest`: Active workflow instances.
- `ApprovalAction`: Audited approve/reject/escalate actions with remarks.
- `AuditLog`: Who, what, when, IP address, previous value, new value.
- `Notification`: In-app and queued multichannel notifications.
