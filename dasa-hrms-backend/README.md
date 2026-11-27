# @dasa/hrms-backend

**Modular NestJS REST API and Domain Engines for DASA TECH HRMS**

## Core Architecture
- Consumes `@dasa/hrms-db` for persistence and `@dasa/hrms-contracts` for validation schemas and enums.
- Exposes OpenAPI v3 compliant REST endpoints under `/api/v1/`.
- Multi-tenant query scoping via `TenantInterceptor` and RBAC via `RolesGuard` and `PermissionsGuard`.
- High-precision financial arithmetic avoiding floating point inaccuracy.

## Commands
```bash
# Start development server
pnpm run start:dev

# Run unit tests
pnpm run test

# Build production bundle
pnpm run build
```
