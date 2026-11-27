# DASA TECH HRMS - ENTERPRISE PERMISSION MATRIX (RBAC / PBAC)

**Document Version:** 3.0.0  
**Security Classification:** Enterprise Access Control & Multi-Tenant Isolation  
**Standard:** Role-Based Access Control (RBAC) & Policy-Based Access Control (PBAC)  
**Compliance Standards:** ISO 27001, SOC 2 Type II, GDPR, India DPDP Act 2023  

---

## 1. Enterprise Role Taxonomy

| Role Code | Role Title | Primary Scope | Operational Mandate |
|---|---|---|---|
| **`SUPER_ADMIN`** | Platform Super Administrator | Global Platform | SaaS operations, tenant provisioning, infrastructure health, billing plans. Zero tenant PII access without audited break-glass delegation. |
| **`TENANT_ADMIN`** | Tenant System Administrator | Single Tenant (All Entities) | Organization hierarchy, branches, system settings, RBAC role assignment, integrations, workflow configuration. |
| **`HR_MANAGER`** | Human Resources Manager | All Companies / Assigned Entity | End-to-end employee lifecycle, 9-step Add Employee, document verification, letters, onboarding, offboarding, helpdesk. |
| **`PAYROLL_OFFICER`** | Payroll & Compliance Officer | Assigned Legal Companies | Salary structures, CTC revisions, attendance freezes, payroll simulation & locking, tax declarations (12BB), Form 16, bank advice, loans. |
| **`BRANCH_MANAGER`** | Branch / Operations Manager | Assigned Branch | Local branch operations, shift rosters, physical terminal health, branch attendance monitoring, local facility assets. |
| **`REPORTING_MANAGER`** | People Manager / Team Lead | Direct & Indirect Reportees | Team roster planning, leave approvals, attendance regularization, probation reviews, performance appraisals, timesheet sign-offs. |
| **`EMPLOYEE`** | Individual Contributor (ESS) | Self Only (`employee_id = self`) | Personal profile view, mobile GPS/web clock-in, leave applications, regularization requests, Form 12BB tax declarations, payslip downloads. |
| **`AUDITOR`** | Internal / External Auditor | Single Tenant (Read-Only) | Read-only inspection of immutable audit logs, payroll registers, statutory challans, tax ledgers, and document compliance archives. |

---

## 2. Scope Enforcement Hierarchy

Access control policies enforce hierarchical scoping filters on every SQL query and API endpoint:

```text
[PLATFORM]
    └── [TENANT] (tenant_id = req.user.tenantId)
            └── [COMPANY] (company_id IN req.user.companyIds)
                    └── [BRANCH] (branch_id IN req.user.branchIds)
                            └── [DEPARTMENT] (department_id IN req.user.departmentIds)
                                    └── [SUBORDINATES] (reporting_manager_id RECURSIVE TREE)
                                            └── [SELF] (employee_id = req.user.employeeId)
```

---

## 3. Comprehensive Permission Matrix by Module

*Legend:*  
- **`A`**: Full Access (Create, Read, Update, Delete/Archive, Action)  
- **`R`**: Read Only  
- **`T`**: Team / Subordinates Scope Only  
- **`S`**: Self Scope Only (`employee_id = self`)  
- **`X`**: Action / Approval Authority Only  
- **`-`**: No Access (Forbidden - 403 Forbidden)  

| Module / Capability | Permission Key (`<domain>:<action>`) | SUPER ADMIN | TENANT ADMIN | HR MANAGER | PAYROLL OFFICER | BRANCH MANAGER | REPORTING MANAGER | EMPLOYEE (ESS) | AUDITOR |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Tenancy & Billing** | `tenant:read` | A | R | - | - | - | - | - | - |
| | `tenant:update` | A | A | - | - | - | - | - | - |
| | `tenant:provision` | A | - | - | - | - | - | - | - |
| **Organization Master**| `org:company_manage` | - | A | R | R | R | R | R | R |
| | `org:branch_manage` | - | A | A | R | R | - | - | R |
| | `org:department_manage`| - | A | A | R | R | - | - | R |
| | `org:designation_manage`| - | A | A | R | R | - | - | R |
| **User & Role Admin** | `iam:user_manage` | A | A | - | - | - | - | - | - |
| | `iam:role_manage` | A | A | - | - | - | - | - | - |
| | `iam:session_revoke` | A | A | - | - | - | - | S | - |
| **Employee 360** | `employee:create` | - | A | A | - | - | - | - | - |
| | `employee:read_all` | - | A | A | R | R | - | - | R |
| | `employee:read_team` | - | - | - | - | T | T | - | - |
| | `employee:read_self` | - | - | - | - | - | - | S | - |
| | `employee:update_general`| - | A | A | - | - | - | - | - |
| | `employee:update_sensitive`| - | A | A | - | - | - | - | - |
| | `employee:update_self` | - | - | - | - | - | - | S (Draft) | - |
| | `employee:archive` | - | A | A | - | - | - | - | - |
| | `employee:delete` | - | - | - | - | - | - | - | - |
| **Document Vault** | `document:upload_self` | - | A | A | - | - | - | S | - |
| | `document:upload_any` | - | A | A | - | - | - | - | - |
| | `document:verify` | - | A | A | R | - | - | - | - |
| | `document:view_confidential`| - | A | A | R | - | - | - | R |
| | `document:delete` | - | A | A | - | - | - | - | - |
| **Shifts & Rosters** | `shift:manage_master` | - | A | A | - | - | - | - | R |
| | `shift:roster_assign` | - | A | A | - | A | T | - | R |
| | `shift:swap_request` | - | - | - | - | - | - | S | - |
| | `shift:swap_approve` | - | - | - | - | X | X | - | - |
| **Attendance & Punches**| `attendance:punch_web_gps`| - | - | - | - | - | - | S | - |
| | `attendance:read_all` | - | A | A | R | R | - | - | R |
| | `attendance:read_team` | - | - | - | - | T | T | - | - |
| | `attendance:read_self` | - | - | - | - | - | - | S | - |
| | `attendance:regularize_req`| - | - | - | - | - | - | S | - |
| | `attendance:regularize_app`| - | - | A | - | X | X | - | - |
| | `attendance:lock_period`| - | A | A | A | - | - | - | - |
| **Leave Management** | `leave:manage_policy` | - | A | A | - | - | - | - | R |
| | `leave:read_all` | - | A | A | R | R | - | - | R |
| | `leave:read_team` | - | - | - | - | T | T | - | - |
| | `leave:read_self` | - | - | - | - | - | - | S | - |
| | `leave:apply_self` | - | - | - | - | - | - | S | - |
| | `leave:approve_team` | - | - | A | - | X | X | - | - |
| | `leave:adjust_balance` | - | A | A | - | - | - | - | - |
| **Compensation & CTC** | `salary:view_ctc_all` | - | A | A | A | - | - | - | R |
| | `salary:view_ctc_team` | - | - | - | - | - | - | - | - |
| | `salary:view_ctc_self` | - | - | - | - | - | - | S | - |
| | `salary:manage_structures`| - | A | - | A | - | - | - | R |
| | `salary:assign_employee`| - | A | A | A | - | - | - | - |
| **Payroll Processing**| `payroll:simulate` | - | A | - | A | - | - | - | - |
| | `payroll:approve` | - | A | - | A | - | - | - | - |
| | `payroll:lock` | - | A | - | A | - | - | - | - |
| | `payroll:disburse` | - | A | - | A | - | - | - | - |
| | `payroll:export_bank` | - | A | - | A | - | - | - | - |
| | `payroll:view_payslip_all`| - | A | A | A | - | - | - | R |
| | `payroll:view_payslip_self`| - | - | - | - | - | - | S | - |
| **Tax & Declarations**| `tax:declare_form12bb` | - | - | - | - | - | - | S | - |
| | `tax:verify_proofs` | - | - | - | A | - | - | - | R |
| | `tax:generate_form16` | - | - | - | A | - | - | - | R |
| | `tax:export_form24q` | - | - | - | A | - | - | - | R |
| **Loans & Advances** | `loan:apply_self` | - | - | - | - | - | - | S | - |
| | `loan:read_all` | - | A | A | A | - | - | - | R |
| | `loan:approve` | - | A | A | A | - | - | - | - |
| | `loan:disburse` | - | - | - | A | - | - | - | - |
| | `loan:foreclose` | - | - | - | A | - | - | - | - |
| **Full & Final (F&F)** | `fnf:initiate` | - | A | A | - | - | - | - | - |
| | `fnf:calculate` | - | - | - | A | - | - | - | R |
| | `fnf:approve` | - | A | - | A | - | - | - | - |
| | `fnf:disburse` | - | - | - | A | - | - | - | - |
| **Reports & BI** | `report:view_standard` | - | A | A | A | R | R | - | R |
| | `report:custom_build` | - | A | A | A | - | - | - | - |
| | `report:schedule` | - | A | A | A | - | - | - | - |
| | `report:export_data` | - | A | A | A | - | - | - | R |
| **Audit & Compliance**| `audit:read_logs` | A | A | - | - | - | - | - | A |
| | `audit:export_trail` | A | A | - | - | - | - | - | A |

---

## 4. Field-Level Security (FLS) & PII Redaction Rules

To guarantee strict compliance with data privacy legislation, sensitive fields are redacted or masked based on runtime user permissions:

| Field / Attribute | Classification | Unmasked Visibility | Masked Format (for other roles) |
|---|---|---|---|
| **Aadhaar Number** | Sensitive PII | `TENANT_ADMIN`, `HR_MANAGER` (Full verification) | `XXXXXXXX1234` (Mask first 8 digits) |
| **PAN Number** | Financial PII | `TENANT_ADMIN`, `HR_MANAGER`, `PAYROLL_OFFICER` | `ABCDE****F` (Mask digits) |
| **Bank Account Number**| Financial PII | `PAYROLL_OFFICER`, Self | `XXXXXXXXXXXX4589` (Last 4 digits visible) |
| **IFSC Code** | Financial PII | `HR_MANAGER`, `PAYROLL_OFFICER`, Self | Unmasked for authorized; hidden for peers |
| **CTC / Gross Salary**| Confidential Financial | `TENANT_ADMIN`, `HR_MANAGER`, `PAYROLL_OFFICER`, Self | Completely hidden from Reporting Managers & Peers |
| **Performance Ratings**| Confidential HR | `HR_MANAGER`, `REPORTING_MANAGER` (Team), Self | Hidden from cross-department managers & peers |

---

## 5. Maker-Checker & Self-Approval Prevention Invariants

The backend engine strictly rejects actions violating the **Four-Eyes Principle**:

1. **Self-Approval Prohibition:**
   ```typescript
   if (approvalRequest.requesterId === currentUser.employeeId) {
     throw new ForbiddenException('Anti-Tampering Rule: You cannot approve your own request.');
   }
   ```
   *Enforced on:* Leave Applications, Attendance Regularizations, Expense Claims, Loan Sanctions, Salary Revisions, and Performance Appraisals.

2. **Dual-Authorization on Financial Disbursements:**
   - Payroll runs cannot be disbursed by the same user who initiated or simulated the draft.
   - Requires maker (`PAYROLL_OFFICER`) and checker (`TENANT_ADMIN` or CFO role).

3. **Immutable Audit Signature:**
   - Every approval, rejection, escalation, or cancellation records an immutable event in `approval_actions` containing `actor_id`, `client_ip`, `user_agent`, and UTC timestamp.
