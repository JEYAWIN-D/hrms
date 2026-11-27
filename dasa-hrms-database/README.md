# @dasa/hrms-db

**Independent PostgreSQL Database Repository for DASA TECH Universal Enterprise HRMS**

## Responsibilities
- PostgreSQL schema modeling via Prisma ORM
- Database migrations and versioning
- Multi-tenant Row-Level Security (RLS) policies
- High-performance SQL reporting views (`view_employee_360`, `view_monthly_attendance_summary`, `view_payroll_register`)
- Enterprise seed datasets including super admin, tenant admin, demo tenant, and statutory masters

## Commands
```bash
# Generate Prisma Client
pnpm run generate

# Run migrations
pnpm run migrate:dev

# Run production seed
pnpm run seed

# Open Prisma Studio GUI
pnpm run studio
```
