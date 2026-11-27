# Contributing to DASA TECH HRMS

Thank you for your interest in contributing to the DASA TECH Universal Enterprise HRMS platform.

## Development Standards

1. **Strict TypeScript:** All code must be strictly typed. The use of `any` is prohibited unless explicitly justified.
2. **Financial Math Rule:** Never use JavaScript floating-point arithmetic for currency calculations. All financial figures must use scaled integers or exact decimal strings backed by PostgreSQL `NUMERIC`.
3. **Multi-Tenancy Rule:** Every database query involving business records must be explicitly scoped by `tenantId`. Never trust client-provided tenant headers without validated authentication.
4. **Clean Commits:** Write conventional commit messages (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`).
5. **Testing Requirement:** Critical payroll, authorization, tenant isolation, attendance, and leave calculation logic must be accompanied by automated tests.

## Local Workflow

1. Fork or branch from `develop`.
2. Install dependencies: `pnpm install`.
3. Run tests before committing: `pnpm test`.
4. Ensure code formatting: `pnpm run format`.
5. Submit a Pull Request targeting `develop`.
