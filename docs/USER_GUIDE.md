# DASA TECH HRMS – ENTERPRISE USER & OPERATIONS MANUAL
## Universal Enterprise Human Resource Management System
**Platform:** Web SPA (React + TypeScript) | REST API (Node.js + NestJS) | PostgreSQL

---

## 1. INTRODUCTION

Welcome to **DASA TECH HRMS**, a comprehensive multi-tenant, multi-company, and multi-industry Human Resource Management System built to benchmark and surpass Zoho People, Keka, and greytHR.

This guide provides end-to-end instructions for:
- **System Administrators** (Tenant setup, branches, departments, security policies)
- **HR Managers & Recruiters** (Employee onboarding, document verification, HR letters, helpdesk)
- **Payroll & Finance Leads** (Salary components, monthly payroll runs, Form 12BB, bank advice)
- **Department Managers** (Shift rostering, team attendance regularizations, leave approvals)
- **Employees** (Self-service punch, leave requests, tax declarations, payslip viewing)

---

## 2. NAVIGATION OVERVIEW & SCREEN PATTERNS

The application features a responsive dual-tone corporate interface adhering to 6 unified enterprise screen patterns:
1. **Master-Detail Workspace:** Two-column split layout for reviewing entity queues alongside complete records.
2. **Multi-Step Onboarding Wizard:** 9-step guided workflow with progress steps, client-side validation, and instant draft saving.
3. **Analytical Ledger:** Dense tabular view with column sorting, global search, status badges, and CSV export.
4. **Approval Inbox:** Unified queue of pending requests across Leave, Attendance, Expenses, and Loans with side-by-side justification.
5. **Interactive Studio:** Live WYSIWYG letter and template generator with real-time variable interpolation and A4 paper preview.
6. **Executive Dashboard:** High-level metrics, KPI cards, visual charts, and quick-action toolbars.

---

## 3. CORE OPERATIONAL MODULES

### 3.1 Organization & Setup
- **Companies & Branches:** Navigate to `/organization/companies`. Add legal entities, CIN, GSTIN, PAN, and define geo-tagged physical campuses (Bangalore HQ, Chennai Plant, Hyderabad Tech) with latitude, longitude, and geofence radius.
- **Departments & Designations:** Navigate to `/organization/departments` to configure organizational hierarchies and cost centers.
- **16-Step Setup Wizard:** Accessible at `/setup/wizard` for guided zero-to-one company onboarding.

### 3.2 Employee 360 & Onboarding
- **Adding an Employee:** Navigate to `/employees/new`. Complete the 9-step wizard:
  1. Primary Identity (Name, email, employee code, category).
  2. Employment & Role (Company, branch, department, designation, date of joining).
  3. Personal Demographics (DOB, gender, marital status, blood group).
  4. Contact & Address (Mobile, emergency contacts, permanent & current addresses).
  5. Bank & Payout (Account number, bank name, IFSC, account type).
  6. Statutory Identifiers (PAN, Aadhaar, UAN, ESIC).
  7. Education & Qualifications (Degrees, institutions, grades, graduation years).
  8. Previous Experience (Prior companies, roles, start/end dates).
  9. Document Proof Uploads (Identity, address, educational certificates).
- **Document Verification:** Navigate to `/documents/verify`. Review uploaded proofs, zoom into documents, and click **Verify** or **Reject** (with mandatory reason).

### 3.3 Workforce Operations & Attendance
- **Attendance Tracking:** Navigate to `/attendance`. Review real-time employee check-ins, punch ledger timestamps, geofence radius checks, and daily summaries.
- **Shifts & Rosters:** Navigate to `/attendance/shifts`. Assign shift templates (`09:00 - 18:00`, rotational night shifts) and schedule team rosters.
- **Leave Management:** Navigate to `/leave`. Apply for Privilege Leave (PL), Casual Leave (CL), or Sick Leave (SL). View real-time balances. The system automatically enforces the statutory **Sandwich Rule** when applicable.

### 3.4 Compensation & Payroll Engine
- **Payroll Processing:** Navigate to `/payroll`.
  - Select year, month, and company.
  - Step 1: **Simulate Payroll Run** (calculates exact gross, Basic 50%, HRA 25%, statutory EPF, ESIC, PT, TDS).
  - Step 2: **Audit Reconciliation** (review total gross vs net payout).
  - Step 3: **Lock Period & Disburse** (freezes historical numbers against retroactive changes).
  - Step 4: **Export NEFT Bank Advice** (generates standardized CSV/TXT for bulk bank transfer).
- **Loans & Salary Advances:** Navigate to `/loans`. Manage employee loan applications, view amortization repayment schedules, and link monthly EMI deductions directly into payroll.
- **Tax Declarations (Form 12BB):** Navigate to `/tax/declarations`. Employees submit Section 80C, 80D, and HRA declarations under the New or Old regime with proof uploads.

### 3.5 Extended Enterprise Functions
- **HR Helpdesk & SLA Cases:** Navigate to `/helpdesk`. Open tickets across Payroll, Benefits, IT Assets, or Workplace Grievances with real-time SLA countdown timers.
- **HR Letters Studio:** Navigate to `/letters`. Select templates (Formal Offer Letter, Probation Confirmation, Relieving Certificate), fill dynamic candidate merge fields, and preview live A4 formatted letters.
- **Contingent & Contractors:** Navigate to `/contractors`. Track external staffing agencies (Adecco, TeamLease, Quess), contractor rosters, daily billing rates, and reconcile invoices with 18% GST against attendance punches.
- **Corporate Travel Desk:** Navigate to `/travel`. Submit travel requisitions, compute grade-based per diem caps (₹2,500 to ₹5,000/day), disburse advances, and settle expenses against uploaded receipts.
- **Statutory Compliance:** Navigate to `/compliance`. Monitor EPF, ESIC, Professional Tax, and CLRA filings, and utilize the interactive State Minimum Wages Calculator.
- **Enterprise Reports & BI:** Navigate to `/reports`. Run standard headcount registers, salary registers, raw punch logs, and export to CSV.

---

## 4. DEFAULT DEMO CREDENTIALS

For exploring the pre-seeded Enterprise Demo Tenant:
- **Tenant Code:** `DASA-GLOBAL` or `DASA-ENTERPRISE-DEMO`
- **Administrator Email:** `admin@dasatech.com`
- **Password:** `P@ssword123!`
- **Employee Portal:** `ananya.sharma@dasatech.com` / `P@ssword123!`
