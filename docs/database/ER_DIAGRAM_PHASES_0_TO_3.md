# DASA TECH HRMS - DATABASE ER DIAGRAM (PHASES 0 TO 3)

**Document Version:** 3.0.0  
**Target Database:** PostgreSQL 15+ / Supabase / AWS RDS PostgreSQL  
**Design Standard:** Multi-Tenant, Zero Floating-Point Drift (`NUMERIC(15,2)`), Immutable Punch Ledger, Comprehensive Lifecycle & Document Verification  
**Coverage:** Phase 0 (Tenancy & Identity), Phase 1 (Organization, Employee 360, Document Verification), Phase 2 (Shifts, Rosters, Attendance, Leaves), Phase 3 (Exact Decimal Payroll, Tax Declarations, Loans & Advances, F&F)

---

## 1. Architectural Principles & Field Conventions

1. **Strict Multi-Tenancy:** Every top-level entity carries a `tenant_id` foreign key with composite unique constraints and indexing.
2. **Exact Decimal Financials:** All currency, salary, CTC, allowances, tax, and loan amounts use `NUMERIC(15,2)`. Attendance units, leave balances, and percentages use `NUMERIC(5,2)` or `NUMERIC(6,2)`. Binary floating-point `FLOAT` or `DOUBLE PRECISION` is strictly prohibited.
3. **Immutable Auditing & Ledgers:**
   - `raw_attendance_events` is an append-only time-series ledger. Punches are never updated or deleted.
   - `payroll_runs` and `payroll_run_employees` are permanently locked once approved and disbursed.
   - Deletions in transactional and financial tables are executed as cancellations, reversals, or adjustments.
4. **Effective-Dated Records:** Salary assignments (`employee_salaries`) and organizational assignments track `effective_from` and `effective_to` dates.
5. **Maker-Checker & Verification:** Documents, regularizations, leaves, loans, and salary adjustments require explicit multi-step verification status tracking (`PENDING`, `VERIFIED`, `REJECTED`, `APPROVED`).

---

## 2. High-Level Entity Relationship Diagram (Mermaid)

```mermaid
erDiagram
    TENANTS ||--o{ COMPANIES : has
    TENANTS ||--o{ USERS : registers
    TENANTS ||--o{ ROLES : defines
    TENANTS ||--o{ EMPLOYEES : employs
    COMPANIES ||--o{ BRANCHES : operates
    COMPANIES ||--o{ DEPARTMENTS : contains
    COMPANIES ||--o{ DESIGNATIONS : provides
    COMPANIES ||--o{ PAYROLL_PERIODS : schedules

    USERS ||--o{ USER_ROLES : assigned
    ROLES ||--o{ ROLE_PERMISSIONS : grants
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : contains
    USERS ||--o{ USER_SESSIONS : authenticates
    USERS ||--o{ AUDIT_LOGS : performs

    EMPLOYEES ||--o| USERS : binds
    EMPLOYEES ||--o| EMPLOYEE_PROFILES : has
    EMPLOYEES ||--o{ EMPLOYEE_CONTACTS : maintains
    EMPLOYEES ||--o{ EMPLOYEE_BANKS : owns
    EMPLOYEES ||--o| EMPLOYEE_STATUTORY : registers
    EMPLOYEES ||--o{ EMPLOYEE_DOCUMENTS : uploads
    EMPLOYEES ||--o{ EMPLOYEE_EDUCATION : completed
    EMPLOYEES ||--o{ EMPLOYEE_EXPERIENCE : holds
    EMPLOYEES ||--o{ EMPLOYEE_FAMILY : declares
    EMPLOYEES ||--o{ EMPLOYMENT_HISTORY : tracks

    EMPLOYEES ||--o{ RAW_ATTENDANCE_EVENTS : clocks
    ATTENDANCE_DEVICES ||--o{ RAW_ATTENDANCE_EVENTS : captures
    EMPLOYEES ||--o{ DAILY_ATTENDANCE_SUMMARIES : summarizes
    DAILY_ATTENDANCE_SUMMARIES ||--o{ ATTENDANCE_REGULARIZATIONS : requests
    SHIFT_MASTERS ||--o{ ROSTER_SCHEDULES : assigned
    EMPLOYEES ||--o{ ROSTER_SCHEDULES : scheduled

    LEAVE_TYPES ||--o{ LEAVE_BALANCES : tracks
    EMPLOYEES ||--o{ LEAVE_BALANCES : holds
    LEAVE_TYPES ||--o{ LEAVE_APPLICATIONS : categorizes
    EMPLOYEES ||--o{ LEAVE_APPLICATIONS : requests

    SALARY_STRUCTURES ||--o{ SALARY_STRUCTURE_COMPONENTS : configures
    SALARY_COMPONENTS ||--o{ SALARY_STRUCTURE_COMPONENTS : includes
    SALARY_STRUCTURES ||--o{ EMPLOYEE_SALARIES : assigns
    EMPLOYEES ||--o{ EMPLOYEE_SALARIES : receives
    EMPLOYEE_SALARIES ||--o{ EMPLOYEE_SALARY_COMPONENTS : details

    PAYROLL_PERIODS ||--o{ PAYROLL_RUNS : executes
    PAYROLL_RUNS ||--o{ PAYROLL_RUN_EMPLOYEES : processes
    EMPLOYEES ||--o{ PAYROLL_RUN_EMPLOYEES : included
    PAYROLL_RUN_EMPLOYEES ||--o| PAYSLIPS : generates
    PAYROLL_RUNS ||--o{ BANK_PAYMENT_ADVICES : exports

    EMPLOYEES ||--o{ TAX_DECLARATIONS : submits
    TAX_DECLARATIONS ||--o{ TAX_DECLARATION_ITEMS : details
    EMPLOYEES ||--o{ EMPLOYEE_LOANS : borrows
    EMPLOYEE_LOANS ||--o{ LOAN_REPAYMENT_SCHEDULES : amortizes
    EMPLOYEE_LOANS ||--o{ LOAN_TRANSACTIONS : pays
    EMPLOYEES ||--o| FULL_AND_FINAL_SETTLEMENTS : settles
```

---

## 3. Data Dictionary by Domain (Phases 0 to 3)

### Domain 1: Tenancy, Identity, Organizations & RBAC (Phase 0)

#### `tenants`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Unique tenant identifier |
| `code` | `VARCHAR(50)` | `UNIQUE, NOT NULL` | Unique slug/code (e.g., `dasa-corp`) |
| `name` | `VARCHAR(255)` | `NOT NULL` | Registered tenant organization name |
| `subdomain` | `VARCHAR(100)` | `UNIQUE, NOT NULL` | SaaS subdomain prefix |
| `status` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'ACTIVE'` | `ACTIVE`, `SUSPENDED`, `EXPIRED`, `TRIAL` |
| `subscription_plan` | `VARCHAR(50)` | `NOT NULL, DEFAULT 'ENTERPRISE'` | `STANDARD`, `PROFESSIONAL`, `ENTERPRISE` |
| `subscription_end` | `TIMESTAMPTZ(6)` | `NULL` | Subscription expiration date |
| `settings` | `JSONB` | `DEFAULT '{}'` | Global tenant policy JSON |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Audit creation timestamp |
| `updated_at` | `TIMESTAMPTZ(6)` | `NOT NULL` | Audit update timestamp |

#### `companies`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Company identifier |
| `tenant_id` | `UUID` | `NOT NULL, FK -> tenants(id) ON DELETE CASCADE` | Scoped tenant ID |
| `code` | `VARCHAR(50)` | `NOT NULL` | Legal entity identifier (e.g., `DASA_IND`) |
| `name` | `VARCHAR(255)` | `NOT NULL` | Display company name |
| `legal_name` | `VARCHAR(255)` | `NULL` | Formal registered legal name |
| `tax_id` | `VARCHAR(50)` | `NULL` | GSTIN / Federal Tax ID |
| `pan` | `VARCHAR(20)` | `NULL` | Permanent Account Number |
| `cin` | `VARCHAR(50)` | `NULL` | Corporate Identification Number |
| `timezone` | `VARCHAR(50)` | `NOT NULL, DEFAULT 'Asia/Kolkata'` | Default entity timezone |
| `currency` | `VARCHAR(10)` | `NOT NULL, DEFAULT 'INR'` | Default currency (ISO 4217) |
| `fiscal_year_start`| `SMALLINT` | `NOT NULL, DEFAULT 4` | Fiscal month start (4 = April) |
| `is_active` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Soft active indicator |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Creation timestamp |
| `updated_at` | `TIMESTAMPTZ(6)` | `NOT NULL` | Modification timestamp |
| *Composite* | | `UNIQUE(tenant_id, code)` | Tenant-scoped code uniqueness |

#### `branches`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Branch identifier |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `company_id` | `UUID` | `NOT NULL, FK -> companies(id) ON DELETE CASCADE` | Associated legal company |
| `code` | `VARCHAR(50)` | `NOT NULL` | Branch code (e.g., `BLR-HQ`) |
| `name` | `VARCHAR(255)` | `NOT NULL` | Branch name |
| `is_headquarters` | `BOOLEAN` | `NOT NULL, DEFAULT false` | HQ flag |
| `address_line1` | `VARCHAR(255)` | `NOT NULL` | Physical street address |
| `address_line2` | `VARCHAR(255)` | `NULL` | Suite/Floor |
| `city` | `VARCHAR(100)` | `NOT NULL` | City |
| `state` | `VARCHAR(100)` | `NOT NULL` | State/Province |
| `country` | `VARCHAR(100)` | `NOT NULL, DEFAULT 'India'` | Country |
| `postal_code` | `VARCHAR(20)` | `NOT NULL` | PIN/ZIP code |
| `latitude` | `NUMERIC(10,8)` | `NULL` | Geofence latitude |
| `longitude` | `NUMERIC(11,8)` | `NULL` | Geofence longitude |
| `geofence_radius` | `INTEGER` | `NULL, DEFAULT 200` | Geofence radius in meters |
| `is_active` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Active flag |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Creation timestamp |
| `updated_at` | `TIMESTAMPTZ(6)` | `NOT NULL` | Modification timestamp |
| *Composite* | | `UNIQUE(company_id, code)` | Company-scoped code uniqueness |

#### `departments`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Department identifier |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `company_id` | `UUID` | `NOT NULL, FK -> companies(id) ON DELETE CASCADE` | Associated company |
| `code` | `VARCHAR(50)` | `NOT NULL` | Department code (e.g., `ENG`, `HR`) |
| `name` | `VARCHAR(255)` | `NOT NULL` | Department title |
| `parent_dept_id` | `UUID` | `NULL, FK -> departments(id)` | Tree hierarchy parent |
| `cost_centre_code`| `VARCHAR(50)` | `NULL` | Financial cost centre code |
| `is_active` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Active flag |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Creation timestamp |
| `updated_at` | `TIMESTAMPTZ(6)` | `NOT NULL` | Modification timestamp |
| *Composite* | | `UNIQUE(company_id, code)` | Company-scoped code uniqueness |

#### `designations`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Designation identifier |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `company_id` | `UUID` | `NOT NULL, FK -> companies(id) ON DELETE CASCADE` | Associated company |
| `code` | `VARCHAR(50)` | `NOT NULL` | Designation code |
| `title` | `VARCHAR(255)` | `NOT NULL` | Professional title |
| `level` | `SMALLINT` | `NOT NULL, DEFAULT 1` | Seniority grade level (1 to 10) |
| `is_active` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Active flag |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Creation timestamp |
| `updated_at` | `TIMESTAMPTZ(6)` | `NOT NULL` | Modification timestamp |
| *Composite* | | `UNIQUE(company_id, code)` | Company-scoped code uniqueness |

#### `users`, `roles`, `permissions`, `role_permissions`, `user_roles`, `user_sessions`, `audit_logs`
- Standard RBAC with granular permission keys (see `PERMISSION_MATRIX.md`).
- Session management with cryptographically hashed refresh tokens and IP/User-Agent tracking.
- Immutable `audit_logs` storing `previous_values` and `new_values` as JSONB.

---

### Domain 2: Employee 360, Document Verification & Lifecycles (Phase 1)

#### `employees`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Employee record identifier |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `company_id` | `UUID` | `NOT NULL, FK -> companies(id)` | Employing legal entity |
| `branch_id` | `UUID` | `NOT NULL, FK -> branches(id)` | Base work branch |
| `department_id` | `UUID` | `NOT NULL, FK -> departments(id)` | Assigned department |
| `designation_id`| `UUID` | `NOT NULL, FK -> designations(id)` | Current designation |
| `user_id` | `UUID` | `NULL, UNIQUE, FK -> users(id)` | Authentication user binding |
| `employee_number`| `VARCHAR(50)` | `NOT NULL` | Unique corporate employee code |
| `status` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'PROBATION'` | `DRAFT`, `PRE_BOARDING`, `ACTIVE`, `PROBATION`, `CONFIRMED`, `NOTICE_PERIOD`, `RESIGNED`, `TERMINATED`, `EXITED`, `ARCHIVED` |
| `employment_type`| `VARCHAR(30)` | `NOT NULL, DEFAULT 'PERMANENT'` | `PERMANENT`, `CONTRACT`, `INTERN`, `TRAINEE`, `CONSULTANT` |
| `work_location_type`| `VARCHAR(20)`| `NOT NULL, DEFAULT 'OFFICE'` | `OFFICE`, `REMOTE`, `HYBRID` |
| `joining_date` | `DATE` | `NOT NULL` | Date of joining |
| `confirmation_date`| `DATE` | `NULL` | Probation confirmation date |
| `resignation_date` | `DATE` | `NULL` | Date resignation tendered |
| `exit_date` | `DATE` | `NULL` | Last working day |
| `notice_period_days`| `INTEGER` | `NOT NULL, DEFAULT 60` | Contractual notice period |
| `reporting_manager_id`| `UUID` | `NULL, FK -> employees(id)` | Direct supervisor in hierarchy |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Creation timestamp |
| `updated_at` | `TIMESTAMPTZ(6)` | `NOT NULL` | Modification timestamp |
| *Composite* | | `UNIQUE(tenant_id, employee_number)` | Tenant-scoped employee number uniqueness |
| *Composite* | | `INDEX(company_id, department_id)` | Org filtering performance index |

#### `employee_profiles`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Profile record ID |
| `employee_id` | `UUID` | `UNIQUE, NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Employee reference |
| `first_name` | `VARCHAR(100)` | `NOT NULL` | Given name |
| `middle_name` | `VARCHAR(100)` | `NULL` | Middle name |
| `last_name` | `VARCHAR(100)` | `NOT NULL` | Surname/family name |
| `gender` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'PREFER_NOT_TO_SAY'` | `MALE`, `FEMALE`, `NON_BINARY`, `OTHER`, `PREFER_NOT_TO_SAY` |
| `date_of_birth` | `DATE` | `NOT NULL` | Date of birth |
| `marital_status`| `VARCHAR(30)` | `NULL` | `SINGLE`, `MARRIED`, `DIVORCED`, `WIDOWED` |
| `blood_group` | `VARCHAR(10)` | `NULL` | e.g. `O+`, `A+`, `B+`, `AB+`, `O-` |
| `avatar_url` | `VARCHAR(1024)` | `NULL` | Stored avatar S3/CDN URL |
| `nationality` | `VARCHAR(100)` | `NOT NULL, DEFAULT 'Indian'` | Citizenship country |
| `bio` | `TEXT` | `NULL` | Professional biography |

#### `employee_contacts`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Contact record ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Employee reference |
| `type` | `VARCHAR(30)` | `NOT NULL` | `CURRENT`, `PERMANENT`, `EMERGENCY` |
| `contact_name` | `VARCHAR(150)` | `NULL` | Name (mandatory for Emergency contact) |
| `relationship` | `VARCHAR(50)` | `NULL` | e.g. `Father`, `Mother`, `Spouse`, `Friend` |
| `phone` | `VARCHAR(25)` | `NOT NULL` | Primary mobile number |
| `alt_phone` | `VARCHAR(25)` | `NULL` | Secondary phone |
| `email` | `VARCHAR(255)` | `NULL` | Personal email address |
| `address_line1` | `VARCHAR(255)` | `NULL` | Street address |
| `address_line2` | `VARCHAR(255)` | `NULL` | Suite/apartment |
| `city` | `VARCHAR(100)` | `NULL` | City |
| `state` | `VARCHAR(100)` | `NULL` | State/province |
| `postal_code` | `VARCHAR(20)` | `NULL` | PIN/postal code |
| `country` | `VARCHAR(100)` | `NOT NULL, DEFAULT 'India'` | Country |
| `is_primary` | `BOOLEAN` | `NOT NULL, DEFAULT false` | Primary indicator |

#### `employee_banks`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Bank record ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Employee reference |
| `account_holder`| `VARCHAR(200)` | `NOT NULL` | Name as per bank account |
| `bank_name` | `VARCHAR(150)` | `NOT NULL` | Scheduled commercial bank name |
| `account_number`| `VARCHAR(50)` | `NOT NULL` | Bank account number (encrypted/masked) |
| `ifsc_code` | `VARCHAR(20)` | `NOT NULL` | Bank branch RTGS/NEFT IFSC code |
| `branch_name` | `VARCHAR(150)` | `NULL` | Branch location |
| `account_type` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'SALARY'` | `SALARY`, `SAVINGS`, `CURRENT` |
| `is_primary` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Primary disbursement account |
| `is_verified` | `BOOLEAN` | `NOT NULL, DEFAULT false` | Penny-drop / cheque verification status |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Creation timestamp |

#### `employee_statutory`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Statutory record ID |
| `employee_id` | `UUID` | `UNIQUE, NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Employee reference |
| `pan_number` | `VARCHAR(20)` | `NULL` | 10-digit Indian Permanent Account Number |
| `aadhaar_number`| `VARCHAR(20)` | `NULL` | 12-digit Indian UIDAI Aadhaar (masked/tokenized) |
| `uan_number` | `VARCHAR(20)` | `NULL` | 12-digit Universal Account Number (EPFO) |
| `pf_number` | `VARCHAR(50)` | `NULL` | Regional Provident Fund Member ID |
| `esi_number` | `VARCHAR(50)` | `NULL` | 17-digit ESIC Insurance Number |
| `passport_number`| `VARCHAR(30)` | `NULL` | Passport identifier |
| `is_pf_eligible`| `BOOLEAN` | `NOT NULL, DEFAULT true` | EPF coverage flag |
| `is_esi_eligible`| `BOOLEAN` | `NOT NULL, DEFAULT true` | ESIC coverage flag |
| `is_pt_eligible`| `BOOLEAN` | `NOT NULL, DEFAULT true` | Professional Tax deduction flag |
| `is_lwf_eligible`| `BOOLEAN` | `NOT NULL, DEFAULT true` | Labour Welfare Fund flag |

#### `employee_documents` & Document Verification Ledger
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Document ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Associated employee |
| `document_type` | `VARCHAR(50)` | `NOT NULL` | `RESUME`, `GOVT_ID`, `PAN_CARD`, `AADHAAR`, `DEGREE_CERTIFICATE`, `EXPERIENCE_LETTER`, `PAYSLIP_PREVIOUS`, `OFFER_LETTER`, `SIGNED_CONTRACT` |
| `file_name` | `VARCHAR(255)` | `NOT NULL` | Original uploaded filename |
| `file_size` | `INTEGER` | `NOT NULL` | File byte length |
| `mime_type` | `VARCHAR(100)` | `NOT NULL` | MIME type (e.g. `application/pdf`, `image/png`) |
| `storage_key` | `VARCHAR(500)` | `NOT NULL` | Object storage key (S3/MinIO) |
| `expiry_date` | `DATE` | `NULL` | Expiration date (for passports/visas) |
| `verification_status`| `VARCHAR(30)`| `NOT NULL, DEFAULT 'PENDING'` | `PENDING`, `VERIFIED`, `REJECTED`, `EXPIRED` |
| `verified_by_user_id`| `UUID` | `NULL, FK -> users(id)` | HR verifier user ID |
| `verified_at` | `TIMESTAMPTZ(6)` | `NULL` | Verification timestamp |
| `rejection_reason`| `TEXT` | `NULL` | Detailed reason if rejected |
| `uploaded_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Creation timestamp |
| *Composite* | | `INDEX(employee_id, verification_status)` | Verification queue index |

#### `employee_education`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Education entry ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Associated employee |
| `degree` | `VARCHAR(150)` | `NOT NULL` | Degree title (e.g., `B.Tech`, `MBA`) |
| `institution` | `VARCHAR(255)` | `NOT NULL` | University or College name |
| `field_of_study`| `VARCHAR(150)` | `NOT NULL` | Major/Specialization (e.g., `Computer Science`) |
| `start_year` | `SMALLINT` | `NOT NULL` | Commencement year |
| `end_year` | `SMALLINT` | `NOT NULL` | Graduation year |
| `grade_or_gpa` | `VARCHAR(30)` | `NULL` | Percentage / CGPA |
| `document_id` | `UUID` | `NULL, FK -> employee_documents(id)` | Attached degree proof document |

#### `employee_experience`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Prior experience entry ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Associated employee |
| `company_name` | `VARCHAR(255)` | `NOT NULL` | Previous employer name |
| `designation` | `VARCHAR(150)` | `NOT NULL` | Job title held |
| `start_date` | `DATE` | `NOT NULL` | Joining date at previous firm |
| `end_date` | `DATE` | `NOT NULL` | Relieving date at previous firm |
| `last_drawn_ctc`| `NUMERIC(15,2)` | `NULL` | Last annual compensation |
| `reason_for_leaving`| `TEXT` | `NULL` | Departure justification |
| `relieving_letter_doc_id`| `UUID` | `NULL, FK -> employee_documents(id)` | Relieving certificate reference |

#### `employee_family`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Family dependent record ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Associated employee |
| `full_name` | `VARCHAR(200)` | `NOT NULL` | Dependent full name |
| `relationship` | `VARCHAR(50)` | `NOT NULL` | `SPOUSE`, `CHILD`, `FATHER`, `MOTHER` |
| `date_of_birth` | `DATE` | `NULL` | Dependent birth date |
| `is_dependent` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Dependent for medical insurance |

---

### Domain 3: Shifts, Rosters, Attendance & Punches (Phase 2)

#### `shift_masters`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Shift identifier |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `code` | `VARCHAR(50)` | `NOT NULL` | Shift code (e.g. `GEN-09`, `NIGHT-22`) |
| `name` | `VARCHAR(150)` | `NOT NULL` | Shift display name |
| `start_time` | `TIME` | `NOT NULL` | Scheduled shift start (e.g. `09:00:00`) |
| `end_time` | `TIME` | `NOT NULL` | Scheduled shift end (e.g. `18:00:00`) |
| `break_duration_min`| `INTEGER` | `NOT NULL, DEFAULT 60` | Scheduled break minutes |
| `grace_in_min` | `INTEGER` | `NOT NULL, DEFAULT 15` | Allowable late arrival grace |
| `grace_out_min`| `INTEGER` | `NOT NULL, DEFAULT 15` | Allowable early exit grace |
| `half_day_min` | `INTEGER` | `NOT NULL, DEFAULT 240` | Minimum minutes for half-day |
| `full_day_min` | `INTEGER` | `NOT NULL, DEFAULT 480` | Minimum minutes for full-day |
| `is_night_shift`| `BOOLEAN` | `NOT NULL, DEFAULT false` | Spans midnight indicator |
| `work_days` | `INTEGER[]` | `NOT NULL, DEFAULT '{1,2,3,4,5}'` | Working days of week (1=Mon, 7=Sun) |
| `is_active` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Active flag |
| *Composite* | | `UNIQUE(tenant_id, code)` | Tenant-scoped shift code uniqueness |

#### `roster_schedules`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Schedule assignment ID |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Scheduled employee |
| `shift_id` | `UUID` | `NOT NULL, FK -> shift_masters(id)` | Assigned shift template |
| `schedule_date`| `DATE` | `NOT NULL` | Calendar work date |
| *Composite* | | `UNIQUE(employee_id, schedule_date)` | One shift assignment per employee per day |
| *Composite* | | `INDEX(tenant_id, schedule_date)` | Date-based roster aggregation index |

#### `attendance_devices`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Device identifier |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `branch_id` | `UUID` | `NOT NULL, FK -> branches(id)` | Physical installation branch |
| `device_code` | `VARCHAR(50)` | `NOT NULL` | Hardware terminal code |
| `name` | `VARCHAR(150)` | `NOT NULL` | Terminal display name |
| `device_type` | `VARCHAR(30)` | `NOT NULL` | `BIOMETRIC_FINGER`, `FACE_RECOGNITION`, `QR_KIOSK`, `MOBILE_APP` |
| `ip_address` | `VARCHAR(50)` | `NULL` | Terminal static IP address |
| `api_key_hash` | `VARCHAR(255)` | `NULL` | Secure ingestion authentication hash |
| `last_sync_at` | `TIMESTAMPTZ(6)` | `NULL` | Heartbeat timestamp |
| `is_active` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Operational status flag |
| *Composite* | | `UNIQUE(tenant_id, device_code)` | Tenant-scoped device code uniqueness |

#### `raw_attendance_events` (Immutable Punch Ledger)
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Immutable punch ID |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Punching employee |
| `device_id` | `UUID` | `NULL, FK -> attendance_devices(id)` | Capturing terminal |
| `punch_time` | `TIMESTAMPTZ(6)` | `NOT NULL` | Exact UTC timestamp of punch |
| `punch_type` | `VARCHAR(20)` | `NOT NULL` | `CHECK_IN`, `CHECK_OUT`, `BREAK_IN`, `BREAK_OUT` |
| `source` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'BIOMETRIC'` | `BIOMETRIC`, `MOBILE_GPS`, `WEB_PORTAL`, `QR_CODE` |
| `latitude` | `NUMERIC(10,8)` | `NULL` | Mobile punch latitude |
| `longitude` | `NUMERIC(11,8)` | `NULL` | Mobile punch longitude |
| `is_within_geofence`| `BOOLEAN` | `NULL` | Automated branch geofence check result |
| `raw_payload` | `JSONB` | `NULL` | Original terminal sync packet |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | System insertion timestamp (immutable) |
| *Composite* | | `INDEX(tenant_id, employee_id, punch_time)` | Daily punch reconstruction index |

#### `daily_attendance_summaries`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Daily summary ID |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Employee reference |
| `attendance_date`| `DATE` | `NOT NULL` | Calendar date |
| `first_in` | `TIMESTAMPTZ(6)` | `NULL` | Earliest punch of day |
| `last_out` | `TIMESTAMPTZ(6)` | `NULL` | Latest punch of day |
| `total_work_minutes`| `INTEGER` | `NOT NULL, DEFAULT 0` | Productive minutes worked |
| `total_break_minutes`| `INTEGER` | `NOT NULL, DEFAULT 0` | Break minutes |
| `late_minutes` | `INTEGER` | `NOT NULL, DEFAULT 0` | Late arrival minutes past grace |
| `early_exit_minutes`| `INTEGER` | `NOT NULL, DEFAULT 0` | Early departure minutes |
| `overtime_minutes` | `INTEGER` | `NOT NULL, DEFAULT 0` | Approved overtime minutes |
| `status` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'PRESENT'` | `PRESENT`, `ABSENT`, `HALF_DAY`, `ON_LEAVE`, `HOLIDAY`, `WEEKLY_OFF`, `ON_DUTY` |
| `is_regularized`| `BOOLEAN` | `NOT NULL, DEFAULT false` | Adjusted via regularization |
| `is_locked` | `BOOLEAN` | `NOT NULL, DEFAULT false` | Locked post payroll cutoff |
| `remarks` | `VARCHAR(255)` | `NULL` | Daily notes |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Creation timestamp |
| `updated_at` | `TIMESTAMPTZ(6)` | `NOT NULL` | Re-calculation timestamp |
| *Composite* | | `UNIQUE(employee_id, attendance_date)` | Exactly one summary per day |
| *Composite* | | `INDEX(tenant_id, attendance_date)` | Date-range payroll attendance query index |

#### `attendance_regularizations`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Regularization request ID |
| `daily_summary_id`| `UUID` | `NOT NULL, FK -> daily_attendance_summaries(id) ON DELETE CASCADE` | Linked daily record |
| `requested_in` | `TIMESTAMPTZ(6)` | `NULL` | Proposed revised In time |
| `requested_out` | `TIMESTAMPTZ(6)` | `NULL` | Proposed revised Out time |
| `reason` | `TEXT` | `NOT NULL` | Regularization justification |
| `status` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'PENDING'` | `PENDING`, `APPROVED`, `REJECTED`, `CANCELLED` |
| `approved_by` | `UUID` | `NULL, FK -> users(id)` | Manager user who actioned |
| `approved_at` | `TIMESTAMPTZ(6)` | `NULL` | Action timestamp |
| `rejection_reason`| `TEXT` | `NULL` | Rejection comments |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Submission timestamp |

---

### Domain 4: Leave Ledger, Balances & Applications (Phase 2)

#### `leave_types`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Leave type identifier |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `code` | `VARCHAR(30)` | `NOT NULL` | `CL` (Casual), `SL` (Sick), `PL` (Privilege/Earned), `ML` (Maternity), `PAT` (Paternity), `COMP` (Comp Off), `LOP` (Loss of Pay) |
| `name` | `VARCHAR(150)` | `NOT NULL` | Display name |
| `is_paid` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Paid leave indicator |
| `annual_quota` | `NUMERIC(5,2)` | `NOT NULL, DEFAULT 0` | Yearly entitlement days |
| `accrual_frequency`| `VARCHAR(20)`| `NOT NULL, DEFAULT 'MONTHLY'` | `MONTHLY`, `QUARTERLY`, `ANNUAL` |
| `is_carry_forward` | `BOOLEAN` | `NOT NULL, DEFAULT false` | Carry-forward to next year flag |
| `max_carry_forward`| `NUMERIC(5,2)`| `NULL` | Maximum days allowed to roll over |
| `is_encashable` | `BOOLEAN` | `NOT NULL, DEFAULT false` | Encashment on exit/year-end flag |
| `allow_half_day` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Half-day permission flag |
| `sandwich_rule` | `BOOLEAN` | `NOT NULL, DEFAULT false` | Count weekends/holidays between leave days |
| `min_days_notice`| `INTEGER` | `NOT NULL, DEFAULT 0` | Minimum advance notice in days |
| `is_active` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Operational status |
| *Composite* | | `UNIQUE(tenant_id, code)` | Tenant-scoped leave code uniqueness |

#### `leave_balances`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Balance record ID |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Employee reference |
| `leave_type_id` | `UUID` | `NOT NULL, FK -> leave_types(id)` | Leave category |
| `leave_year` | `SMALLINT` | `NOT NULL` | Calendar or fiscal year (e.g., `2026`) |
| `opening_balance`| `NUMERIC(5,2)` | `NOT NULL, DEFAULT 0` | Balance brought forward |
| `accrued` | `NUMERIC(5,2)` | `NOT NULL, DEFAULT 0` | Days credited to date |
| `availed` | `NUMERIC(5,2)` | `NOT NULL, DEFAULT 0` | Approved leave days taken |
| `encashed` | `NUMERIC(5,2)` | `NOT NULL, DEFAULT 0` | Days encashed for salary |
| `current_balance`| `NUMERIC(5,2)` | `NOT NULL, DEFAULT 0` | `(opening + accrued) - (availed + encashed)` |
| `updated_at` | `TIMESTAMPTZ(6)` | `NOT NULL` | Last transaction recalculation |
| *Composite* | | `UNIQUE(employee_id, leave_type_id, leave_year)` | Exactly one balance row per employee per year |

#### `leave_applications`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Application ID |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Requester |
| `leave_type_id` | `UUID` | `NOT NULL, FK -> leave_types(id)` | Requested category |
| `from_date` | `DATE` | `NOT NULL` | Leave start date |
| `to_date` | `DATE` | `NOT NULL` | Leave end date |
| `total_days` | `NUMERIC(5,2)` | `NOT NULL` | Net calculated leave units |
| `is_half_day` | `BOOLEAN` | `NOT NULL, DEFAULT false` | Half day flag |
| `half_day_period`| `VARCHAR(20)` | `NULL` | `FIRST_HALF`, `SECOND_HALF` |
| `reason` | `TEXT` | `NOT NULL` | Employee request explanation |
| `status` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'PENDING'` | `PENDING`, `APPROVED`, `REJECTED`, `CANCELLED` |
| `actioned_by` | `UUID` | `NULL, FK -> users(id)` | Approver user ID |
| `actioned_at` | `TIMESTAMPTZ(6)` | `NULL` | Decision timestamp |
| `remarks` | `TEXT` | `NULL` | Approver notes |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Application submission timestamp |
| `updated_at` | `TIMESTAMPTZ(6)` | `NOT NULL` | State change timestamp |
| *Composite* | | `INDEX(tenant_id, employee_id, from_date)` | Overlap validation index |

---

### Domain 5: Compensation, Exact Decimal Payroll & Calculation Engine (Phase 3)

#### `salary_components`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Component ID |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `code` | `VARCHAR(50)` | `NOT NULL` | `BASIC`, `HRA`, `SPECIAL_ALLOWANCE`, `PF_EMPLOYEE`, `PF_EMPLOYER`, `ESI_EMPLOYEE`, `ESI_EMPLOYER`, `PT`, `TDS`, `GRATUITY`, `BONUS` |
| `name` | `VARCHAR(150)` | `NOT NULL` | Component title |
| `type` | `VARCHAR(30)` | `NOT NULL` | `EARNING`, `DEDUCTION`, `STATUTORY_EMPLOYEE`, `STATUTORY_EMPLOYER`, `REIMBURSEMENT` |
| `calculation_type`| `VARCHAR(30)`| `NOT NULL, DEFAULT 'FLAT'` | `FLAT`, `PERCENTAGE_OF_BASIC`, `PERCENTAGE_OF_GROSS`, `BALANCING_FIGURE`, `FORMULA` |
| `percentage_value`| `NUMERIC(6,2)`| `NULL` | e.g. 50.00 for 50% HRA |
| `formula_expression`| `VARCHAR(255)`| `NULL` | Expression (e.g. `BASIC * 0.40`) |
| `is_taxable` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Included in gross taxable income |
| `is_pro_rata` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Deducted for LOP days |
| `sort_order` | `SMALLINT` | `NOT NULL, DEFAULT 1` | Presentation sequence on payslip |
| `is_active` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Active flag |
| *Composite* | | `UNIQUE(tenant_id, code)` | Tenant-scoped component uniqueness |

#### `salary_structures` & `salary_structure_components`
- Standard master-detail mapping linking salary components into reusable structure templates (e.g. `STANDARD_IT_STRUCTURE`, `MANUFACTURING_FACTORY_STRUCTURE`).

#### `employee_salaries` (Effective-Dated Compensation)
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Compensation revision ID |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Compensated employee |
| `salary_structure_id`| `UUID`| `NOT NULL, FK -> salary_structures(id)` | Bound template structure |
| `ctc_annual` | `NUMERIC(15,2)`| `NOT NULL` | Total Cost to Company (Annual) |
| `gross_monthly`| `NUMERIC(15,2)`| `NOT NULL` | Monthly Gross Earnings |
| `net_monthly` | `NUMERIC(15,2)`| `NOT NULL` | Expected Monthly Take-Home |
| `effective_from`| `DATE` | `NOT NULL` | Revision start date |
| `effective_to` | `DATE` | `NULL` | Revision end date (NULL = current) |
| `is_active` | `BOOLEAN` | `NOT NULL, DEFAULT true` | Current active indicator |
| `revision_reason`| `VARCHAR(255)`| `NULL` | `JOINING`, `ANNUAL_APPRAISAL`, `PROMOTION`, `CORRECTION` |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Creation timestamp |
| *Composite* | | `INDEX(employee_id, is_active)` | Active salary lookup index |

#### `employee_salary_components`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Line item ID |
| `employee_salary_id`| `UUID` | `NOT NULL, FK -> employee_salaries(id) ON DELETE CASCADE` | Parent salary record |
| `salary_component_id`| `UUID` | `NOT NULL, FK -> salary_components(id)` | Salary component |
| `monthly_amount`| `NUMERIC(15,2)`| `NOT NULL` | Exact monthly rupee value |
| `annual_amount` | `NUMERIC(15,2)`| `NOT NULL` | Exact annual rupee value |
| *Composite* | | `UNIQUE(employee_salary_id, salary_component_id)` | Unique component per salary revision |

#### `payroll_periods`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Period ID |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `company_id` | `UUID` | `NOT NULL, FK -> companies(id)` | Legal company |
| `month` | `SMALLINT` | `NOT NULL` | 1 to 12 |
| `year` | `SMALLINT` | `NOT NULL` | Calendar year (e.g. 2026) |
| `start_date` | `DATE` | `NOT NULL` | Period start (e.g. `2026-04-01`) |
| `end_date` | `DATE` | `NOT NULL` | Period end (e.g. `2026-04-30`) |
| `cutoff_date` | `DATE` | `NOT NULL` | Attendance freeze date |
| `total_days` | `SMALLINT` | `NOT NULL` | Total days in month (28, 29, 30, or 31) |
| `is_locked` | `BOOLEAN` | `NOT NULL, DEFAULT false` | Locked flag |
| *Composite* | | `UNIQUE(company_id, month, year)` | Exactly one period per company per month |

#### `payroll_runs`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Payroll Run ID |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `company_id` | `UUID` | `NOT NULL, FK -> companies(id)` | Associated entity |
| `payroll_period_id`| `UUID` | `NOT NULL, FK -> payroll_periods(id)` | Target month/year |
| `run_number` | `VARCHAR(50)` | `UNIQUE, NOT NULL` | e.g. `PR-2026-04-001` |
| `run_type` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'REGULAR'` | `REGULAR`, `SUPPLEMENTARY`, `OFF_CYCLE`, `FINAL_SETTLEMENT` |
| `status` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'DRAFT'` | `DRAFT`, `SIMULATED`, `VERIFIED`, `APPROVED`, `LOCKED`, `DISBURSED` |
| `total_employees`| `INTEGER` | `NOT NULL, DEFAULT 0` | Processed employee count |
| `total_gross` | `NUMERIC(18,2)` | `NOT NULL, DEFAULT 0` | Sum of gross payouts |
| `total_deductions`| `NUMERIC(18,2)`| `NOT NULL, DEFAULT 0` | Sum of all deductions |
| `total_net` | `NUMERIC(18,2)` | `NOT NULL, DEFAULT 0` | Sum of net take-home |
| `approved_by` | `UUID` | `NULL, FK -> users(id)` | Maker-checker approver |
| `approved_at` | `TIMESTAMPTZ(6)` | `NULL` | Approval timestamp |
| `disbursed_at` | `TIMESTAMPTZ(6)` | `NULL` | Bank release timestamp |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Creation timestamp |
| `updated_at` | `TIMESTAMPTZ(6)` | `NOT NULL` | Calculation timestamp |

#### `payroll_run_employees`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Employee payroll calculation ID |
| `payroll_run_id` | `UUID` | `NOT NULL, FK -> payroll_runs(id) ON DELETE CASCADE` | Associated payroll batch |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id)` | Processed employee |
| `present_days` | `NUMERIC(5,2)` | `NOT NULL` | Payable days worked |
| `lop_days` | `NUMERIC(5,2)` | `NOT NULL, DEFAULT 0` | Loss of pay / unpaid leave days |
| `overtime_hours` | `NUMERIC(5,2)` | `NOT NULL, DEFAULT 0` | Approved overtime hours |
| `gross_amount` | `NUMERIC(15,2)` | `NOT NULL` | Total earned gross amount |
| `total_deductions`| `NUMERIC(15,2)`| `NOT NULL` | Total statutory + voluntary deductions |
| `net_amount` | `NUMERIC(15,2)` | `NOT NULL` | Exact net disbursement amount |
| `is_disbursed` | `BOOLEAN` | `NOT NULL, DEFAULT false` | Disbursed flag |
| *Composite* | | `UNIQUE(payroll_run_id, employee_id)` | One entry per employee per run |

#### `payslips`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Payslip record ID |
| `payroll_run_employee_id`| `UUID` | `UNIQUE, NOT NULL, FK -> payroll_run_employees(id) ON DELETE CASCADE` | Calculation reference |
| `payslip_number` | `VARCHAR(50)` | `UNIQUE, NOT NULL` | e.g. `PS-2026-04-EMP001` |
| `breakdown` | `JSONB` | `NOT NULL` | Full JSON snapshot of all earnings, deductions, days, and YTD tax totals |
| `pdf_url` | `VARCHAR(1024)`| `NULL` | Pre-rendered PDF storage URL |
| `is_published` | `BOOLEAN` | `NOT NULL, DEFAULT false` | Visible to employee on ESS portal |
| `published_at` | `TIMESTAMPTZ(6)`| `NULL` | ESS publish timestamp |

---

### Domain 6: Income Tax Declarations (Form 12BB), TDS & Statutory Slabs (Phase 3)

#### `tax_declarations` (Form 12BB)
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Declaration ID |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Employee declaring tax |
| `financial_year` | `VARCHAR(20)` | `NOT NULL` | e.g. `2026-2027` |
| `regime` | `VARCHAR(20)` | `NOT NULL, DEFAULT 'NEW'` | `OLD` (with deductions), `NEW` (default concessional) |
| `status` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'DRAFT'` | `DRAFT`, `SUBMITTED`, `VERIFIED`, `REJECTED`, `LOCKED` |
| `total_declared_amount`| `NUMERIC(15,2)`| `NOT NULL, DEFAULT 0` | Total declared investments |
| `total_verified_amount`| `NUMERIC(15,2)`| `NOT NULL, DEFAULT 0` | HR-approved verified amount |
| `verified_by` | `UUID` | `NULL, FK -> users(id)` | Payroll verifier |
| `verified_at` | `TIMESTAMPTZ(6)` | `NULL` | Verification timestamp |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Submission timestamp |
| *Composite* | | `UNIQUE(employee_id, financial_year)` | Exactly one declaration per financial year |

#### `tax_declaration_items` (Section 80C, 80D, HRA, NPS, Home Loan Interest)
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Line item ID |
| `tax_declaration_id`| `UUID` | `NOT NULL, FK -> tax_declarations(id) ON DELETE CASCADE` | Parent declaration |
| `section_code` | `VARCHAR(50)` | `NOT NULL` | `80C_PPF`, `80C_LIC`, `80C_ELSS`, `80C_EPF`, `80C_TUITION`, `80D_HEALTH_SELF`, `80D_HEALTH_PARENTS`, `80CCD_NPS`, `SEC_24_HOME_LOAN_INT`, `SEC_10_HRA_RENT` |
| `declared_amount`| `NUMERIC(15,2)`| `NOT NULL` | Employee declared amount |
| `verified_amount`| `NUMERIC(15,2)`| `NOT NULL, DEFAULT 0` | Payroll approved amount |
| `proof_document_id`| `UUID` | `NULL, FK -> employee_documents(id)` | Proof document in document vault |
| `remarks` | `VARCHAR(255)` | `NULL` | Verifier notes |

---

### Domain 7: Loans, Salary Advances & Amortization (Phase 3)

#### `employee_loans`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Loan record ID |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `employee_id` | `UUID` | `NOT NULL, FK -> employees(id) ON DELETE CASCADE` | Borrower |
| `loan_number` | `VARCHAR(50)` | `UNIQUE, NOT NULL` | e.g. `LN-2026-0042` |
| `loan_type` | `VARCHAR(30)` | `NOT NULL` | `SALARY_ADVANCE`, `PERSONAL_LOAN`, `EMERGENCY_LOAN`, `EDUCATION_LOAN` |
| `interest_method` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'ZERO_INTEREST'` | `ZERO_INTEREST`, `FLAT`, `REDUCING_BALANCE` |
| `principal_amount`| `NUMERIC(12,2)`| `NOT NULL` | Loan sanctioned amount |
| `interest_rate` | `NUMERIC(5,2)` | `NOT NULL, DEFAULT 0` | Annual interest percentage |
| `tenure_months` | `SMALLINT` | `NOT NULL` | Number of repayment months |
| `monthly_emi` | `NUMERIC(10,2)`| `NOT NULL` | Monthly calculated EMI |
| `total_repayable`| `NUMERIC(12,2)`| `NOT NULL` | `principal + total interest` |
| `total_paid` | `NUMERIC(12,2)`| `NOT NULL, DEFAULT 0` | Cumulative amount recovered |
| `outstanding_balance`| `NUMERIC(12,2)`| `NOT NULL` | Current remaining balance |
| `status` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'PENDING'` | `PENDING`, `APPROVED`, `DISBURSED`, `ACTIVE`, `CLOSED`, `FORECLOSED`, `REJECTED` |
| `disbursed_date` | `DATE` | `NULL` | Disbursement date |
| `start_deduction_month`| `SMALLINT` | `NOT NULL` | Payroll start month |
| `start_deduction_year`| `SMALLINT` | `NOT NULL` | Payroll start year |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Application timestamp |

#### `loan_repayment_schedules` (Amortization Ledger)
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Installment ID |
| `employee_loan_id`| `UUID` | `NOT NULL, FK -> employee_loans(id) ON DELETE CASCADE` | Parent loan |
| `installment_number`| `SMALLINT` | `NOT NULL` | Month number (1 to tenure) |
| `due_month` | `SMALLINT` | `NOT NULL` | Scheduled payroll month |
| `due_year` | `SMALLINT` | `NOT NULL` | Scheduled payroll year |
| `principal_component`| `NUMERIC(10,2)`| `NOT NULL` | Principal portion |
| `interest_component`| `NUMERIC(10,2)` | `NOT NULL` | Interest portion |
| `total_installment`| `NUMERIC(10,2)` | `NOT NULL` | Total EMI due |
| `status` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'PENDING'` | `PENDING`, `DEDUCTED`, `SKIPPED`, `PREPAID`, `FORECLOSED` |
| `payroll_run_employee_id`| `UUID` | `NULL, FK -> payroll_run_employees(id)` | Payroll recovery link |
| `paid_at` | `TIMESTAMPTZ(6)` | `NULL` | Transaction timestamp |
| *Composite* | | `UNIQUE(employee_loan_id, installment_number)` | Unique installment number per loan |

---

### Domain 8: Full & Final Settlement (F&F)

#### `full_and_final_settlements`
| Column Name | SQL Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY, DEFAULT gen_random_uuid()` | Settlement record ID |
| `tenant_id` | `UUID` | `NOT NULL, INDEX` | Scoped tenant ID |
| `employee_id` | `UUID` | `UNIQUE, NOT NULL, FK -> employees(id)` | Exiting employee |
| `resignation_date`| `DATE` | `NOT NULL` | Resignation submission date |
| `last_working_date`| `DATE` | `NOT NULL` | Official exit date |
| `notice_period_required_days`| `INTEGER` | `NOT NULL` | Contractual notice days |
| `notice_period_served_days` | `INTEGER` | `NOT NULL` | Actual days served |
| `notice_shortfall_days` | `INTEGER` | `NOT NULL, DEFAULT 0` | Shortfall days for recovery |
| `notice_recovery_amount`| `NUMERIC(15,2)` | `NOT NULL, DEFAULT 0` | Deducted notice pay |
| `leave_encashment_days` | `NUMERIC(5,2)` | `NOT NULL, DEFAULT 0` | Payable earned leave days |
| `leave_encashment_amount`| `NUMERIC(15,2)` | `NOT NULL, DEFAULT 0` | Earned leave payout |
| `gratuity_amount` | `NUMERIC(15,2)` | `NOT NULL, DEFAULT 0` | Calculated statutory gratuity |
| `pending_salary_amount` | `NUMERIC(15,2)` | `NOT NULL, DEFAULT 0` | Unpaid days salary |
| `loan_recovery_amount` | `NUMERIC(15,2)` | `NOT NULL, DEFAULT 0` | Outstanding loan recovery |
| `asset_clearance_status`| `VARCHAR(30)` | `NOT NULL, DEFAULT 'PENDING'` | `PENDING`, `CLEARED`, `CHARGED` |
| `net_settlement_amount` | `NUMERIC(15,2)` | `NOT NULL` | Total final net payable / recoverable |
| `status` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'DRAFT'` | `DRAFT`, `VERIFIED`, `APPROVED`, `DISBURSED`, `LOCKED` |
| `approved_by` | `UUID` | `NULL, FK -> users(id)` | Final management approver |
| `disbursed_at` | `TIMESTAMPTZ(6)` | `NULL` | Disbursement timestamp |
| `created_at` | `TIMESTAMPTZ(6)` | `NOT NULL, DEFAULT clock_timestamp()` | Creation timestamp |

---

## 4. Database Views for High-Performance Reporting

To ensure sub-100ms dashboard queries without complex join overhead, the following SQL reporting views are created in `dasa-hrms-database`:

1. `view_employee_360`: Flattened denormalized view linking employee, profile, department, designation, branch, manager, active CTC, and primary bank.
2. `view_monthly_attendance_summary`: Monthly rollup of days present, leaves taken, LOP, late minutes, and overtime by employee and department.
3. `view_payroll_register`: Comprehensive monthly payout register with all earning and deduction columns pivoted for statutory filing and audit export.
4. `view_document_expiry_tracker`: Fast alerts for documents approaching expiration within 30, 60, or 90 days.
5. `view_loan_recovery_schedule`: Active loans with monthly EMI deduction amounts linked to current payroll periods.
