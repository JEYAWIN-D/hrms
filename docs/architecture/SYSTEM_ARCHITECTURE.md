# DASA TECH HRMS - COMPLETE SYSTEM ARCHITECTURE DOCUMENT

**Product:** Universal Enterprise Human Resource Management System (HRMS)  
**Standard:** MNC Production-Ready Standard  
**Document Version:** 1.0.0 (Release Architecture)  

---

## 1. Architectural Philosophy

DASA TECH HRMS is designed around a **Modular Monolith Architecture** with strict domain boundary isolation. The system eliminates microservice operational overhead for standard enterprise deployments while maintaining clean domain independence that permits module extraction if extreme hyper-scale demands arise.

### Key Tenets:
1. **Multi-Tenancy by Design:** Strict tenant scoping at every layer (presentation, routing, domain services, caching, and persistence).
2. **Financial Math Precision:** Zero JavaScript IEEE 754 binary floating-point arithmetic for currency calculations. All financial figures are persisted as PostgreSQL `NUMERIC` and computed with exact decimal representations.
3. **Immutable Operational Logs:** Raw attendance biometric punches and approval audit trails are append-only. Calculated summaries can be recomputed without losing raw telemetry.
4. **Decoupled Workflow Engine:** Business approval logic is decoupled from individual modules, supporting single, multi-level sequential, amount-capped, and delegated routing.
5. **Mobile-Ready Unified API:** The web frontend (React) and future mobile clients (React Native/Expo) share the identical RESTful API contracts, validation schemas, and authentication mechanisms.

---

## 2. Monorepo & Package Architecture

The system utilizes `pnpm` workspaces orchestrated with Turborepo:
- `apps/web`: React 18, Vite, Tailwind CSS, Shadcn/Radix UI, TanStack Query, Zustand, Recharts.
- `apps/api`: NestJS, TypeScript, Prisma ORM, Swagger/OpenAPI, BullMQ, Redis, Helmet, Throttler.
- `packages/shared-types`: Common TypeScript definitions, status enums, and API response structures.
- `packages/validation`: Zod schemas for shared frontend/backend payload validation.
- `packages/api-client`: Type-safe Axios/Fetch client with interceptors for auth tokens and tenant context.
- `packages/constants`: System permissions, status codes, error definitions, and country configurations.
- `packages/config`: Common ESLint, Prettier, and TypeScript base configurations.

---

## 3. Core Domain Boundary Map

```
                    +---------------------------+
                    |        API Gateway        |
                    +-------------+-------------+
                                  |
         +------------------------+------------------------+
         |                        |                        |
         v                        v                        v
+------------------+     +------------------+     +------------------+
|   Organization   |     |    Employees     |     |   Workforce Ops  |
|  & Company Config|     |   Master & Docs  |     | Attendance/Shift |
+--------+---------+     +--------+---------+     +--------+---------+
         |                        |                        |
         +------------------------+------------------------+
                                  |
         +------------------------+------------------------+
         |                        |                        |
         v                        v                        v
+------------------+     +------------------+     +------------------+
| Leave & Overtime |     | Payroll & Comp.  |     |  Talent & Perf.  |
|  Balance Ledger  |     |  Statutory Math  |     |  ATS, OKRs, PIP  |
+--------+---------+     +--------+---------+     +--------+---------+
                                  |
                                  v
                    +---------------------------+
                    | Cross-Cutting Engines     |
                    | Approval / Audit / Notify |
                    +---------------------------+
```
