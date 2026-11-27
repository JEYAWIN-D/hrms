# DASA TECH HRMS - API REFERENCE GUIDE

**Base URL:** `/api/v1`  
**Authentication:** Bearer JWT Token in `Authorization: Bearer <token>` header  
**Tenant Scoping:** Handled transparently via JWT claims (or `X-Tenant-Id` header for pre-auth)  

---

## 1. Authentication Endpoints (`/api/v1/auth`)

### Register Tenant
- **Method:** `POST /api/v1/auth/register-tenant`
- **Access:** Public
- **Body:**
```json
{
  "tenantName": "Acme Global Solutions",
  "subdomain": "acmeglobal",
  "companyName": "Acme Global India Pvt Ltd",
  "adminFirstName": "Rajesh",
  "adminLastName": "Sharma",
  "adminEmail": "admin@acmeglobal.com",
  "password": "P@ssword123!"
}
```
- **Response (201):**
```json
{
  "success": true,
  "message": "Tenant registered successfully",
  "data": {
    "tenant": { "id": "uuid", "code": "ACMEGLOBAL", "name": "Acme Global Solutions" },
    "user": { "id": "uuid", "email": "admin@acmeglobal.com" },
    "accessToken": "eyJhbGciOi...",
    "refreshToken": "eyJhbGciOi..."
  }
}
```

### User Login
- **Method:** `POST /api/v1/auth/login`
- **Access:** Public
- **Body:**
```json
{
  "tenantCode": "DASA-GLOBAL",
  "email": "admin@dasatech.com",
  "password": "P@ssword123!"
}
```
- **Response (200):** Returns access token, rotated refresh token, and user profile permissions.

---

## 2. Organization Endpoints (`/api/v1/organization`)

- `GET /companies`: List all legal entities under the authenticated tenant.
- `POST /companies`: Create a new legal company entity.
- `GET /branches`: List physical branches for a given company.
- `POST /branches`: Create a new branch with GPS coordinates and geofence radius.
- `GET /departments`: Hierarchical list of departments and cost centers.
- `GET /org-chart`: Executive tree structure of reporting relationships.

---

## 3. Employee Master Endpoints (`/api/v1/employees`)

- `GET /`: Search and filter employee directory with pagination.
- `GET /:id`: Retrieve full employee profile (personal, statutory, bank, career history).
- `POST /`: Onboard new employee with automated employee ID generation.
- `PUT /:id`: Update employee details.
- `POST /:id/documents`: Upload employee identity proof or contract to S3 vault.

---

## 4. Attendance & Rosters (`/api/v1/attendance`)

- `POST /punch`: Record punch event (Check-in, Check-out, Break) from Web, Biometric or Mobile GPS.
- `GET /daily`: Retrieve daily attendance summaries with late arrivals and overtime flags.
- `POST /regularize`: Submit attendance correction request for manager approval.
- `POST /lock`: Audit-lock attendance register for monthly payroll cutoff.

---

## 5. Payroll & Compensation (`/api/v1/payroll`)

- `POST /runs/simulate`: Simulate monthly payroll with exact decimal calculations and LOP sync.
- `POST /runs/finalize`: Finalize and approve payroll disbursement.
- `GET /payslips/:employeeId/:monthYear`: Retrieve signed employee payslip breakdown.
- `GET /export/bank-file`: Generate NEFT/RTGS bank disbursement payment file.
