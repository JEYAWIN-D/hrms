# DASA TECH HRMS - TRACEABILITY MATRIX SKELETON

**Document Version:** 1.0.0  
**Coverage:** Gaps G1–G12, Modules 01–24, Enterprise Extensions, Phases 0–7 Exit Gates  

---

## 1. Phased Delivery Roadmap & Exit Gates

| Phase | Core Functional Scope | Deliverable Repositories Involved | Mandatory Exit Gate Criteria |
|---|---|---|---|
| **Phase 0** | Decoupled Repos, CI, Contracts, Design System, Auth, Tenancy, RBAC, Auditing | All 5 Repositories | Cross-tenant isolation tests pass. RBAC negative authorization tests pass. Contract generation validated. |
| **Phase 1** | Organization Hierarchy, 9-Step Employee Wizard, Documents & Verification, Onboarding, Import | `dasa-hrms-database`, `backend`, `frontend`, `contracts` | Full Employee CRUD, verification workflows, bulk import preview and row error reporting proven. |
| **Phase 2** | Shifts & Rosters, Attendance & Punches, Leaves & Sandwich Rule, Overtime, ESS, MSS, Workflows | `dasa-hrms-database`, `backend`, `frontend`, `contracts` | Punch-to-regularization-to-leave-approval end-to-end sync verified. Self-approval blocking verified. |
| **Phase 3** | Deep Payroll, Exact Decimals, Statutory Tax (12BB, 16, 24Q), Loans & Advances, Expenses, F&F | `dasa-hrms-database`, `backend`, `frontend`, `contracts` | Payroll golden tests pass (zero float drift). Immutable locked runs. NEFT bank advice generated. |
| **Phase 4** | Reporting Centre, 4-Step Custom Report Builder, Scheduled Automated Dispatches, BI Dashboards | `dasa-hrms-database`, `backend`, `frontend`, `contracts` | All standard and custom query reports match fixture outputs. PDF and Excel exports formatted with headers. |
| **Phase 5** | Recruitment ATS, Performance OKRs, Learning & Training, HR Helpdesk, Letter Generator, Engagement | `dasa-hrms-database`, `backend`, `frontend`, `contracts` | Requisition-to-onboarding flow and merge-field PDF letter generation functional. Helpdesk SLA timers active. |
| **Phase 6** | Statutory Compliance, Contractors, Travel Desk, Separation & Exit, F&F Clearance, Industry Modes | `dasa-hrms-database`, `backend`, `frontend`, `contracts` | Complete employee lifecycle (Joining -> Promotion -> Attendance -> Payroll -> Exit -> F&F) verified end-to-end. |
| **Phase 7** | Cybersecurity Audit, k6 Load Testing, WCAG Accessibility, Backup & Restore, Release Checklist | All Repositories + `dasa-hrms-infra` | Zero open critical/high vulnerabilities. p95 < 350ms under 500 VUs. Automated database restore verified. |

---

## 2. Requirement to Artifact Traceability Map

| Requirement / Module | Database Entity (`dasa-hrms-database`) | Backend API Domain (`dasa-hrms-backend`) | Frontend View (`dasa-hrms-frontend`) | Verification Fixture (`tests/`) |
|---|---|---|---|---|
| **G1: 9-Step Add Employee Wizard** | `employees`, `employee_profiles`, `employee_contacts`, `employee_education`, `employee_experience` | `/api/v1/employees` | `EmployeeWizardPage.tsx` | `employee-crud.spec.ts` |
| **G2: Document Verification & Vault** | `employee_documents`, `document_masters` | `/api/v1/documents` | `DocumentVaultTab.tsx` | `document-verification.spec.ts` |
| **G3 & G10: Exact Decimal Payroll & Taxes** | `payroll_runs`, `employee_salaries`, `tax_declarations`, `payslips` | `/api/v1/payroll` | `PayrollProcessingPage.tsx` | `payroll-golden.spec.ts` |
| **G4: Loans, Advances & Foreclosure** | `employee_loans`, `loan_repayments`, `salary_advances` | `/api/v1/loans` | `LoansAdvancesPage.tsx` | `loan-amortization.spec.ts` |
| **G5: Per-Entity Delete Policies** | Soft delete / archive columns on master & transaction tables | Repository deletion interceptors | Action confirmation dialogs | `delete-policies.spec.ts` |
| **G6: Decoupled Repositories** | `dasa-hrms-database` package publication | Standalone NestJS repo | Standalone React Vite repo | Independent CI workflows |
| **G7: Standard Corporate UI Patterns** | Design token definitions | Standard REST response structures | 6 Screen Patterns (List, Detail, Drawer, Wizard, Approval, Settings) | UI regression tests |
| **G8: Helpdesk, Letters & Custom Forms** | `helpdesk_tickets`, `document_templates`, `custom_forms` | `/api/v1/helpdesk`, `/letters`, `/forms` | `HelpdeskPage.tsx`, `LetterGeneratorPage.tsx` | `helpdesk-sla.spec.ts` |
| **G9: Data Migration & Zoho Importer** | `migration_batches`, `migration_logs` | `/api/v1/migration` | `DataMigrationCenterPage.tsx` | `migration-dry-run.spec.ts` |
| **G11: Advanced Reporting Suite** | Reporting SQL Views & aggregation indexes | `/api/v1/reports` | `CustomReportBuilderPage.tsx` | `report-generator.spec.ts` |
| **G12: Realistic Demo Tenant** | Seed scripts with 3 branches, 8 depts, ~150 employees | `/api/v1/seed/demo` | Populated state across all screens | `demo-tenant-load.spec.ts` |
