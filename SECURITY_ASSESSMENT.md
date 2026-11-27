# DASA TECH HRMS - CYBERSECURITY ASSESSMENT & THREAT MODEL

**Classification:** Enterprise SaaS Security Standard  
**Framework:** OWASP Top 10, Cloud Security Alliance (CSA), DPDP Act (India)  

---

## 1. Threat Modeling (STRIDE Methodology)

| Threat Category | Potential Attack Vectors | Mitigation Architecture |
|---|---|---|
| **Spoofing** | Forged JWT tokens, credential stuffing, session hijacking, fake biometric device payloads. | - Cryptographically signed JWT with short expiry (15m) + refresh token rotation.<br>- Argon2id password hashing.<br>- Device authentication with HMAC signed webhooks.<br>- Account lockout policy on failed logins. |
| **Tampering** | Parameter tampering on salary/payroll endpoints, modifying approval requests, changing punch timestamps. | - Server-side validation with Zod on every payload.<br>- Database constraints & immutable audit trails.<br>- Business actions restricted to authorized service methods (no direct status column updates). |
| **Repudiation** | Denying an approval action, denying leave submission, denying payroll disbursement. | - Immutable `audit_logs` recording user_id, action, timestamp, IP, previous_data, new_data.<br>- Approval workflows record actor_id and signature timestamp. |
| **Information Disclosure** | Cross-tenant data leakage, viewing another employee's payslip or Aadhaar/PAN, unauthorized export. | - Mandatory `tenant_id` context resolution.<br>- Attribute-based data masking on sensitive fields (PAN, bank account numbers).<br>- Object storage documents protected by short-lived pre-signed S3 URLs. |
| **Denial of Service** | Excessive biometric punch ingestion, report generation exhaustion, brute-force login attempts. | - NestJS rate limiters (`@nestjs/throttler`).<br>- Background processing for heavy reports and bulk payroll via BullMQ.<br>- Database query pagination on all list endpoints. |
| **Elevation of Privilege** | Normal employee elevating to HR Admin, bypassing manager approval hierarchy, direct object ID tampering (IDOR/BOLA). | - Server-side PBAC/RBAC guard verifying permissions on every route.<br>- Ownership guards checking reporting lines for manager actions. |

---

## 2. Dedicated Data Leakage Audit Checklist

Prior to production release, automated integration and security tests must verify:

1. **Cross-Tenant Isolation:** Attempting to query `/api/v1/employees/:id` with an ID from Tenant B while authenticated in Tenant A must return HTTP `404 Not Found` (never `403` to avoid resource enumeration).
2. **Manager Scope Enforcement:** A manager attempting to approve leave for an employee outside their direct or indirect reporting tree must be denied.
3. **Employee Self-Service Bounds:** An employee attempting to access `/api/v1/payroll/payslips/:id` where `:id` belongs to another employee must receive HTTP `404/403`.
4. **Sensitive Field Masking:** Non-HR and non-Finance roles must only see masked bank accounts (e.g., `XXXXXX1234`) and masked tax IDs.
5. **Direct Document Access Prevention:** S3 object keys are never exposed directly to public URLs; documents must be accessed via authenticated endpoint returning pre-signed URLs with maximum 5-minute lifespan.
6. **Export Permission Scoping:** Exports must strictly enforce the caller's tenant and company permissions.
7. **Cross-Tenant Cache Scoping:** Cache keys must always be namespaced by tenant (e.g., `cache:tenant_id:entity_id`).

---

## 3. Compliance & Privacy Safeguards (DPDP Act)

- **Consent Tracking:** Explicit employee consent records for collecting biometric and identity documents.
- **Data Minimization:** Only mandatory identity data collected.
- **Right to Erasure / Archival:** Configurable data retention policies with secure pseudonymization upon exit.
- **Encrypted Storage:** Passwords hashed with Argon2id; database encryption at rest; TLS 1.3 in transit.
