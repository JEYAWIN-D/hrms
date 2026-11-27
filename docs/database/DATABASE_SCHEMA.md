# DASA TECH HRMS - DATABASE SCHEMA SPECIFICATION

**Database Engine:** PostgreSQL 15+  
**Schema Definition:** Prisma ORM (`database/prisma/schema.prisma`)  

---

## 1. Tenancy & Core Master Tables

### `tenants`
- `id` (UUID, PK)
- `code` (VARCHAR, Unique) - e.g. "DASA-GLOBAL"
- `name` (VARCHAR)
- `subdomain` (VARCHAR, Unique) - e.g. "dasaglobal.hrms.io"
- `status` (ENUM: ACTIVE, SUSPENDED, EXPIRED, TRIAL)
- `subscription_end` (TIMESTAMPTZ)
- `settings` (JSONB) - Tenant-level feature flags, industry selection

### `companies`
- `id` (UUID, PK)
- `tenant_id` (UUID, FK -> tenants)
- `code` (VARCHAR) - e.g. "CORP-01"
- `name` (VARCHAR)
- `legal_name` (VARCHAR)
- `tax_id` (VARCHAR) - GSTIN / VAT
- `pan` (VARCHAR)
- `timezone` (VARCHAR, Default 'Asia/Kolkata')
- `currency` (VARCHAR, Default 'INR')

### `branches`
- `id` (UUID, PK)
- `tenant_id` (UUID)
- `company_id` (UUID, FK -> companies)
- `code` (VARCHAR)
- `name` (VARCHAR)
- `city` (VARCHAR), `state` (VARCHAR), `country` (VARCHAR)
- `latitude`, `longitude`, `geofence_radius` (For mobile/field punch validation)

---

## 2. Employee Master & Records

### `employees`
- `id` (UUID, PK)
- `tenant_id` (UUID, FK -> tenants)
- `company_id` (UUID, FK -> companies)
- `branch_id` (UUID, FK -> branches)
- `department_id` (UUID, FK -> departments)
- `designation_id` (UUID, FK -> designations)
- `user_id` (UUID, FK -> users, Unique, Nullable)
- `employee_number` (VARCHAR, Unique per tenant) - e.g. "EMP-2026-001"
- `status` (ENUM: DRAFT, PRE_BOARDING, ACTIVE, PROBATION, CONFIRMED, NOTICE_PERIOD, EXITED)
- `joining_date` (DATE)
- `confirmation_date` (DATE, Nullable)
- `reporting_manager_id` (UUID, FK -> employees, Nullable)

### `employee_salaries`
- `id` (UUID, PK)
- `employee_id` (UUID, FK -> employees)
- `salary_structure_id` (UUID, FK -> salary_structures)
- `ctc_annual` (NUMERIC(15, 2))
- `gross_monthly` (NUMERIC(15, 2))
- `net_monthly` (NUMERIC(15, 2))
- `effective_from` (DATE)
- `effective_to` (DATE, Nullable)
- `is_active` (BOOLEAN)

---

## 3. Workforce Management & Operations

### `raw_attendance_events`
- `id` (UUID, PK)
- `tenant_id` (UUID)
- `employee_id` (UUID, FK -> employees)
- `device_id` (UUID, FK -> attendance_devices, Nullable)
- `punch_time` (TIMESTAMPTZ)
- `punch_type` (ENUM: CHECK_IN, CHECK_OUT, BREAK_IN, BREAK_OUT)
- `source` (VARCHAR) - BIOMETRIC, WEB, MOBILE_GPS, QR

### `daily_attendance_summaries`
- `id` (UUID, PK)
- `employee_id` (UUID, FK -> employees)
- `attendance_date` (DATE)
- `first_in` (TIMESTAMPTZ), `last_out` (TIMESTAMPTZ)
- `total_work_minutes` (INT)
- `late_minutes` (INT), `overtime_minutes` (INT)
- `status` (ENUM: PRESENT, ABSENT, HALF_DAY, ON_LEAVE, HOLIDAY, WEEKLY_OFF)
- `is_regularized` (BOOLEAN), `is_locked` (BOOLEAN)

### `payroll_runs` & `payroll_run_employees`
- Stored calculation snapshots with precise `NUMERIC(15, 2)` breakdowns for earnings, statutory contributions, and net payouts. Full audit locking.
