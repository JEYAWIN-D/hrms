# DASA TECH HRMS - MODULE IMPLEMENTATION PLAN

**Phased Execution Strategy across all 24 Modules**

---

## Phase Matrix

| Phase | Category | Modules Covered | Deliverable Focus |
|---|---|---|---|
| **Phase 3** | **Foundation** | System Base, Tenancy, Auth, RBAC, Design System | Monorepo setup, Prisma schema, auth, multi-tenant middleware, UI library |
| **Phase 4** | **Core HR** | Mod 01 (Organization), Mod 04 (Employee Master), Mod 05 (Onboarding) | Company/branch hierarchy, employee profile, document vault, joining workflow |
| **Phase 5** | **Workforce Operations** | Mod 06 (Attendance), Mod 07 (Shifts), Mod 08 (Leave), Mod 09 (Overtime), Mod 11 (ESS), Mod 12 (MSS) | Biometric ingestion, roster engine, leave balance ledger, overtime policy, ESS/MSS portals |
| **Phase 6** | **Financial HR** | Mod 10 (Payroll), Mod 16 (Expenses), Mod 17 (Loans & Advances), Mod 19 (Statutory/Compliance) | Exact decimal payroll engine, tax & statutory formulas (EPF/ESI/PT), payslips, claim disbursements |
| **Phase 7** | **Talent Management** | Mod 02 (Manpower Planning), Mod 03 (Recruitment/ATS), Mod 13 (Performance), Mod 14 (Training), Mod 18 (Engagement) | Requisitions, candidate pipeline, OKRs/reviews, skill matrix, announcements & polls |
| **Phase 8** | **Enterprise Operations** | Mod 15 (Assets), Mod 20 (Contractors), Mod 21 (Travel/Field), Mod 22 (Separation/Exit), Mod 23 (Analytics), Mod 24 (Admin/Audit) | Asset lifecycle, vendor workforce, GPS travel logs, exit clearance, BI reports, audit trail |
| **Phase 9** | **Quality & Security** | Regression, Integration, Security Audit, Concurrency | IDOR tests, tenant isolation verification, financial math precision, k6 load testing |
| **Phase 10** | **Production Readiness** | Docker, Deployment, CI/CD, Documentation | Production Compose, migration plans, complete README & technical manuals |

---

## Detailed Module Blueprint

### Module 01: Organization & Company Configuration
- **Entities:** `Tenant`, `Company`, `LegalEntity`, `Branch`, `Department`, `Designation`, `Grade`, `CostCentre`, `BusinessUnit`, `HolidayCalendar`.
- **API Endpoints:** `/api/v1/organization/companies`, `/branches`, `/departments`, `/designations`, `/org-chart`.
- **UI Views:** Company profile, Branch management, Department tree hierarchy, Interactive SVG/Canvas Org Chart, Holiday calendar manager.

### Module 04: Employee Information Management
- **Entities:** `Employee`, `EmployeeProfile`, `EmployeeContact`, `EmployeeEducation`, `EmployeeExperience`, `EmployeeBank`, `EmployeeDocument`, `EmployeeHistory`.
- **Status Lifecycles:** `DRAFT` -> `PRE_BOARDING` -> `ACTIVE` -> `PROBATION` -> `CONFIRMED` -> `NOTICE_PERIOD` -> `EXITED`.
- **Features:** Configurable auto-numbering (e.g. `EMP-{YYYY}-{0000}`), document expiration alert, immutable career timeline.

### Module 06 & 07: Attendance, Shifts & Roster
- **Entities:** `AttendanceDevice`, `RawAttendanceEvent`, `DailyAttendanceSummary`, `AttendanceRegularization`, `ShiftMaster`, `RosterSchedule`, `ShiftSwapRequest`.
- **Core Principle:** Immutable raw events. Raw punch data is never edited; regularization creates an audited adjustment record that recalculates daily summary.

### Module 08 & 09: Leave & Overtime
- **Entities:** `LeaveType`, `LeavePolicy`, `LeaveAllocation`, `LeaveTransaction`, `LeaveApplication`, `OvertimePolicy`, `OvertimeRequest`.
- **Calculations:** Pro-rata monthly/annual accrual, carry-forward rules, sandwich weekend deduction toggle, comp-off credits.

### Module 10: Payroll & Salary Management
- **Entities:** `SalaryComponent`, `SalaryStructure`, `EmployeeSalary`, `PayrollPeriod`, `PayrollRun`, `PayrollRunEmployee`, `PayrollEarning`, `PayrollDeduction`, `Payslip`.
- **Mathematical Guarantee:** Exact decimal arithmetic via PostgreSQL `NUMERIC(15,2)` with zero binary floating-point roundoff errors. Full calculation snapshots and locking.

### Module 19: Compliance & Statutory Engine
- **Entities:** `StatutoryRule`, `ProvidentFundRule`, `ESIRule`, `ProfessionalTaxSlab`, `TDSConfiguration`.
- **Support:** Effective-dated slabs, state-wise rules, ceiling limits, and tax exemptions.
