# DASA TECH HRMS - REQUIREMENTS ANALYSIS & SPECIFICATION

**Product:** Universal Enterprise Human Resource Management System (HRMS)  
**Classification:** Enterprise SaaS (Multi-Tenant, Multi-Company, Multi-Industry)  
**Standard:** MNC Production-Ready Standard  

---

## 1. System Vision & Objectives

The primary objective is to deliver a **Universal Enterprise HRMS** capable of serving diverse business sizes (SMEs to multi-entity conglomerates) and industries including:
- Information Technology & Software
- Garment & Textile Manufacturing
- Continuous/Batch Manufacturing
- Higher Education & K-12 Institutions
- Healthcare, Hospitals & Diagnostics
- Retail, Supermarkets & FMCG Trading
- Construction & Infrastructure
- Fleet Logistics & Transportation
- Agriculture & Seasonal Production

### The Fundamental Principle:
> **One Universal HRMS Core, Configurable Industry Extensions.**  
No fragmented or separate forks for different industries; business policies, statutory compliances, rosters, and calculation rules are driven by metadata, tenant settings, and dynamic approval engines.

---

## 2. Scope Matrix: 24 Core Modules & Submodules

| # | Module Name | Key Submodules | Functional Highlights |
|---|---|---|---|
| **01** | **Organization & Company Config** | Multi-company, legal entities, branches, departments, designations, cost centres, holiday calendars | Hierarchical org chart, effective-dated org structural changes, multi-branch data isolation. |
| **02** | **Manpower Planning & Budget** | Requisitions, position management, headcount budgeting, forecasting | Budget vs actual headcounts, vacancy pipeline, replacement hiring approvals. |
| **03** | **Recruitment & ATS** | Job requisitions, career portal, candidate pipeline, interviews, scoring, offers | Resume parsing, duplicate detection, multi-round interview scoring, automated offer letters. |
| **04** | **Employee Information Management** | Master profile, personal, statutory, bank, education, history, documents, assets | Custom fields, document expiration tracking, status transitions, immutable career audit timeline. |
| **05** | **Onboarding & Induction** | Pre-boarding, document checklists, verification, asset provisioning, probation | Automated employee generation from accepted candidate, buddy allocation, probation confirmation. |
| **06** | **Attendance Management** | Biometric/device ingestion, GPS/mobile, QR/NFC, regularization, overtime, lock | Raw event preservation (immutable), shift-aware calculation, grace periods, payroll lock. |
| **07** | **Shift & Roster Management** | Shift master, rotating schedules, weekly/monthly rosters, shift swap requests | Overnight/graveyard shifts, split shifts, break management, rotational pattern generation. |
| **08** | **Leave & Permission Management** | Leave policies, accruals, applications, sandwich rules, comp-off, short permissions | Prorated accruals, balance ledger, holiday exclusion, multi-level approvals, attendance sync. |
| **09** | **Overtime Management** | Category policies, pre/post OT requests, OT multipliers, comp-off conversions | Maximum-hour safety caps, category rules (salaried vs hourly), payroll sync. |
| **10** | **Payroll & Salary Management** | Structures, earnings, deductions, tax regimes, payslips, disbursement, arrears | Strict NUMERIC decimal math, retroactive adjustments, loan EMI sync, bank payout files. |
| **11** | **Employee Self-Service (ESS)** | My profile, my attendance, leaves, payslips, requests, documents, grievances | High-accessibility mobile-responsive self-service portal, approval tracking, document downloads. |
| **12** | **Manager Self-Service (MSS)** | Team attendance, approval inbox, shift assignment, performance reviews | Direct & indirect reporting scopes, team roster view, delegated authorization. |
| **13** | **Performance Management** | OKRs, KPIs, KRAs, 360-degree feedback, appraisal cycles, PIPs | Weightage evaluation, bell-curve calibration, promotion and increment recommendations. |
| **14** | **Training & Development** | Skill matrix, course catalog, calendar, attendance, feedback, assessments | Skill-gap analysis, mandatory compliance training, internal/external trainer management. |
| **15** | **Asset & Inventory Management** | Asset tracking, allocation, transfers, returns, maintenance, warranty | Serialized hardware tracking, condition checks upon exit, clearance checklists. |
| **16** | **Expense & Reimbursement** | Travel claims, per-diem allowances, mileage, receipt attachments, approval | Spend policies, budget limit enforcement, duplicate claim detection, finance disbursement. |
| **17** | **Loans, Advances & Benefits** | Loan policies, applications, EMI calculation, payroll deductions, benefits | Amortization schedule, early repayment, interest handling, automated payroll deductions. |
| **18** | **Employee Engagement** | Announcements, circulars, recognition, surveys, polls, confidential grievances | Tenant-wide or branch-scoped broadcasts, whistleblower protection, sentiment tracking. |
| **19** | **Compliance & Statutory** | EPF, ESI, Professional Tax, TDS, Gratuity, Bonus, Labour registers | India-first compliance engine, state-level PT slabs, effective-dated legal amendments. |
| **20** | **Contract & Vendor Workforce** | Vendor master, contractor headcount, attendance, invoice validation | Compliance verification for vendor labor, site access control, contractor billing validation. |
| **21** | **Travel & Field Workforce** | Tour programs, client visit logs, geofencing, expense integration | GPS-validated field visits, travel desk workflow, route and beat planning. |
| **22** | **Separation & Exit Management** | Resignations, notice buyout, exit interviews, department clearances, F&F | Multi-department clearance, relieving letters, gratuity settlement, alumni tracking. |
| **23** | **Reports & Analytics** | Executive dashboards, attrition trends, headcount budgets, payroll register | Role-scoped reporting, export formats (Excel, CSV, PDF), interactive analytics charts. |
| **24** | **Administration & Security** | RBAC, permission builder, workflow engine, audit logs, system configurations | Fine-grained permissions, maker-checker controls, immutable audit logs, SSO/MFA configuration. |

---

## 3. Industry-Specific Extension Matrix

1. **IT & Software:** Project allocations, client billing, billable vs non-billable timesheets, developer skill matrices.
2. **Manufacturing & Textile:** Line and shift allocation, piece-rate calculation, safety equipment compliance, factory OT rules.
3. **Healthcare & Hospitals:** 24/7 rotational ward duty, emergency call shifts, medical license tracking, specialty department allocation.
4. **Education:** Teaching vs non-teaching staff, academic term calendars, class substitution handling, exam duty schedules.
5. **Retail & Trading:** Store-wise headcount, sales incentive multipliers, flexible store shift scheduling.
6. **Construction:** Daily labor tracking, site-wise contractor badges, safety training certifications, severe weather downtime handling.
7. **Logistics:** Fleet driver trip sheets, commercial driver license renewals, route tracking, distance allowance calculation.
8. **Agriculture:** Seasonal harvest workforce, field-level crew allocation, piece-work crop yields.

---

## 4. Multi-Tenant Architecture & Data Isolation

- **Hierarchy:** `Tenant` -> `Company` -> `Legal Entity` -> `Branch` -> `Department` -> `Unit/Team`.
- **Tenant Isolation:** Every operational table contains `tenant_id` as an indexed foreign key.
- **Security Validation:** Tenant resolution via validated JWT claims and server-side membership checks (never trusting client headers or URL path params blindly).
- **Row-Level Security (RLS) Ready:** Compatible with PostgreSQL session-bound tenant contexts.
