# DASA TECH HRMS - ENTITY-RELATIONSHIP (ER) ARCHITECTURE

```mermaid
erDiagram
    TENANT ||--o{ COMPANY : owns
    TENANT ||--o{ USER : contains
    COMPANY ||--o{ BRANCH : operates
    COMPANY ||--o{ DEPARTMENT : structures
    COMPANY ||--o{ DESIGNATION : defines
    COMPANY ||--o{ EMPLOYEE : employs
    
    BRANCH ||--o{ EMPLOYEE : assigns
    DEPARTMENT ||--o{ EMPLOYEE : categorizes
    DESIGNATION ||--o{ EMPLOYEE : assigns_title
    EMPLOYEE ||--o{ EMPLOYEE : reports_to
    
    USER ||--o{ USER_ROLE : holds
    ROLE ||--o{ USER_ROLE : assigned
    ROLE ||--o{ ROLE_PERMISSION : grants
    PERMISSION ||--o{ ROLE_PERMISSION : defines
    
    EMPLOYEE ||--o{ EMPLOYEE_PROFILE : has
    EMPLOYEE ||--o{ EMPLOYEE_CONTACT : has
    EMPLOYEE ||--o{ EMPLOYEE_BANK : has
    EMPLOYEE ||--o{ EMPLOYEE_DOCUMENT : maintains
    EMPLOYEE ||--o{ EMPLOYMENT_HISTORY : records
    
    EMPLOYEE ||--o{ RAW_ATTENDANCE_EVENT : generates
    EMPLOYEE ||--o{ DAILY_ATTENDANCE_SUMMARY : aggregates
    EMPLOYEE ||--o{ ROSTER_SCHEDULE : scheduled
    SHIFT_MASTER ||--o{ ROSTER_SCHEDULE : applies
    
    EMPLOYEE ||--o{ LEAVE_BALANCE : owns
    LEAVE_TYPE ||--o{ LEAVE_BALANCE : allocates
    EMPLOYEE ||--o{ LEAVE_APPLICATION : requests
    LEAVE_TYPE ||--o{ LEAVE_APPLICATION : categorizes
    
    EMPLOYEE ||--o{ EMPLOYEE_SALARY : assigned
    SALARY_STRUCTURE ||--o{ EMPLOYEE_SALARY : structures
    PAYROLL_PERIOD ||--o{ PAYROLL_RUN : processes
    PAYROLL_RUN ||--o{ PAYROLL_RUN_EMPLOYEE : calculates
    EMPLOYEE ||--o{ PAYROLL_RUN_EMPLOYEE : receives
    PAYROLL_RUN_EMPLOYEE ||--o{ PAYSLIP : generates
    
    EMPLOYEE ||--o{ EXPENSE_CLAIM : files
    EMPLOYEE ||--o{ EMPLOYEE_LOAN : borrows
    EMPLOYEE ||--o{ ASSET_ASSIGNMENT : possesses
    ASSET ||--o{ ASSET_ASSIGNMENT : allocated
    
    EMPLOYEE ||--o{ PERFORMANCE_REVIEW : evaluated
    APPRAISAL_CYCLE ||--o{ PERFORMANCE_REVIEW : conducts
    
    EMPLOYEE ||--o{ EXIT_REQUEST : initiates
    APPROVAL_WORKFLOW ||--o{ APPROVAL_REQUEST : manages
```

---

## Relational Constraints & Invariants

1. **Multi-Tenancy:** All major entity tables contain a foreign key `tenantId UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE`.
2. **Financial Precision:** Currency values utilize PostgreSQL `NUMERIC(15,2)` with check constraints preventing illegal negative values where applicable.
3. **Auditing:** All operational tables have `createdAt TIMESTAMPTZ`, `updatedAt TIMESTAMPTZ`, and optional `deletedAt TIMESTAMPTZ` for soft-deletion.
4. **Approval Versioning:** Changes to workflow definitions create new versions without mutating existing pending approval requests.
