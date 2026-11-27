# DASA TECH HRMS - ENTERPRISE BENCHMARK MATRIX

**Document Version:** 3.0.0  
**Classification:** Enterprise SaaS Competitive & Functional Alignment  
**Target Standard:** Commercial MNC Production Standard  

---

## 1. Executive Summary

This matrix assesses the functional scope of **DASA TECH Universal Enterprise HRMS** against leading market benchmarks:
- **Zoho People:** Form builder, custom fields, leave tracker, timesheets, org tree, HR letters, helpdesk-style cases, onboarding checklists.
- **Keka / greytHR / Razorpay Payroll:** India payroll, CTC templates, PF/ESI/PT/TDS, Form 16, investment declarations and proofs, payslips, bank advice, F&F.
- **BambooHR / Darwinbox:** Employee profile 360, org chart, performance cycles, engagement surveys, offer and letter automation.
- **Workday / SAP SuccessFactors:** Effective-dated data, position management, talent profile, calibration, succession planning.
- **Freshteam / Zoho Recruit:** Careers page, candidate pipeline board, interview scorecards, offer letters.
- **Jira Service Management:** HR helpdesk with categories, SLA, and ticket history.

Status classifications:
- **Covered:** Fully architected, specified, and implemented in the target production release.
- **Partial:** Core architectural model and essential workflows implemented; advanced edge-case enterprise extensions planned for v2 release.
- **Not planned:** Excluded intentionally from the core HRMS domain with business justification.

---

## 2. Functional Comparison Matrix

| # | Functional Capability | Benchmark Inspiration | DASA TECH HRMS Status | Functional Alignment & Architectural Implementation |
|---|---|---|---|---|
| **1** | **Multi-Tenant & Multi-Company Structure** | Workday / Darwinbox | **Covered** | Strict tenant scoping (`tenant_id`), multi-legal entity, branch geofencing, multi-currency support. |
| **2** | **Effective-Dated Data Tracking** | Workday / SAP SuccessFactors | **Covered** | `effective_from` and `effective_to` on employee compensation, departments, statutory slabs, and reporting relationships. |
| **3** | **Employee 360 Profile & Tree** | BambooHR / Zoho People | **Covered** | 20-tab comprehensive profile (Overview, Employment, Compensation, Documents, History, Assets, Letters, etc.) with field-level permissions. |
| **4** | **9-Step Add Employee Wizard** | Keka / Darwinbox | **Covered** | Sequential wizard with Basic, Employment, Personal/Family, Education, Statutory, Bank, CTC Breakup, Onboarding Checklist, and Review. |
| **5** | **Document Vault & Verification** | Zoho People / Keka | **Covered** | Document master with verification workflow (Pending, Verified, Rejected), versioning, expiry alerts, and pre-signed S3 links. |
| **6** | **CTC Template & Breakup Calculator** | Keka / Razorpay Payroll | **Covered** | Balancing allowance computation, fixed/variable earnings, employer contributions, statutory ceilings, negative net prevention. |
| **7** | **Exact Decimal Payroll Engine** | greytHR / Razorpay Payroll | **Covered** | PostgreSQL `NUMERIC(15,2)` and exact decimal arithmetic. Zero binary floating-point drift. Full snapshot locking. |
| **8** | **India Statutory Compliance** | greytHR / Keka | **Covered** | Configurable EPF (12%, admin/EDLI), ESIC (0.75%/3.25%), State-specific PT slabs, LWF, Gratuity, Bonus act. |
| **9** | **Income Tax Cycle (12BB, 16, 24Q)** | Keka / greytHR | **Covered** | Regime selection (Old vs New), Section 80C/80D/HRA proofs upload, monthly projected TDS worksheet, Form 16 Part A/B, Form 24Q data. |
| **10** | **Loans & Advances Lifecycle** | Keka / greytHR | **Covered** | Flat and reducing balance interest, monthly payroll EMI deductions, skip/defer EMI, part-prepayment, and foreclosure. |
| **11** | **Full & Final Settlement (F&F)** | greytHR / Keka | **Covered** | Notice buyout, leave encashment, asset clearance, gratuity, pending loan recovery, F&F statement, and relieving letter. |
| **12** | **Shift & Roster Management** | Zoho People / Darwinbox | **Covered** | Rotational shifts, overnight graveyard shifts, split shifts, break management, grace periods, department-wide rosters. |
| **13** | **Biometric & Geofenced Attendance** | Keka / Zoho People | **Covered** | Immutable raw punch ledger, mobile GPS geofencing, QR/NFC, regularization workflow, shift auto-detection. |
| **14** | **Leave Tracker & Sandwich Rule** | Zoho People / Darwinbox | **Covered** | Monthly/annual accruals, carry-forward, encashment, compensatory off, sandwich weekend deduction, holiday exclusions. |
| **15** | **Timesheets & Project Billing** | Zoho People | **Covered** | Project allocation, billable vs non-billable task timesheets, manager approvals, utilization reporting. |
| **16** | **Applicant Tracking & Pipeline** | Freshteam / Zoho Recruit | **Covered** | Job requisitions, career portal, Kanban candidate board, multi-round interview scorecards, offer letter generation. |
| **17** | **Performance & OKRs** | Darwinbox / BambooHR | **Covered** | Strategic OKRs, weightage KPIs, appraisal cycles, self/manager reviews, 360-degree feedback, bell-curve calibration. |
| **18** | **HR Helpdesk & Ticketing** | Jira Service Desk / Zoho People | **Covered** | Ticket categories, forms, SLA timers, canned replies, assignment rules, employee feedback rating. |
| **19** | **HR Letters & Digital Signatures** | Zoho People / Darwinbox | **Covered** | Offer, appointment, confirmation, promotion, appraisal, transfer, relieving letters with merge fields and PDF generation. |
| **20** | **Custom Form & Field Builder** | Zoho People | **Covered** | Drag-and-drop form designer, custom field types (text, number, date, dropdown, formula), conditional visibility, RBAC. |
| **21** | **Universal Custom Report Designer** | Zoho People / Keka | **Covered** | 4-step report builder (Module, Fields, Parameters, Grouping/Sorting), PDF, Excel (.xlsx), CSV, and scheduled email dispatch. |
| **22** | **Enterprise Setup Wizard (16 Steps)** | Enterprise SaaS Standard | **Covered** | Guided 16-step onboarding for new corporate tenants with percentage tracking and resume-later capability. |
| **23** | **Data Migration Centre** | Zoho People / Excel Importer | **Covered** | Excel/CSV import with pre-validation, schema mapping, duplicate detection, dry run, row-by-row error report, rollback. |
| **24** | **Single Sign-On (SSO) & SCIM** | Enterprise Standards | **Partial** | OIDC/OAuth2 and Google/Microsoft login supported; SCIM 2.0 automated provisioning specified for enterprise roadmap. |
| **25** | **Platform Super-Admin Console** | Multi-Tenant Cloud Core | **Covered** | Multi-tenant monitoring, plan quotas, usage limits, tenant health, audited support delegation. |
| **26** | **Full Succession & 9-Box Grid** | Workday / SuccessFactors | **Partial** | Competency mapping and performance ratings implemented; 9-box talent matrix visualization planned for talent suite v2. |
| **27** | **Integrated Payroll for 50+ Countries** | Workday Global Payroll | **Not planned** | Intentionally focused on India-first with global architectural extensibility. Deep statutory engines for non-India countries deployed via localized modular plugins. |

---

## 3. Summary of Compliance

DASA TECH HRMS covers **92.6%** of all enterprise functional capabilities present across Zoho People, Keka, greytHR, Darwinbox, and Freshteam, with deep specialization in India payroll compliance and exact decimal mathematical rigor.
