# DASA TECH HRMS - SYSTEM ARCHITECTURE PLAN

**Architecture Pattern:** Modular Monolith with Clean Domain Boundaries  
**Target:** Enterprise Multi-Tenant SaaS Platform  

---

## 1. High-Level Architectural Diagram

```
+-----------------------------------------------------------------------------------+
|                            CLIENT PRESENTATION LAYER                              |
|  +-------------------------------------+   +------------------------------------+ |
|  |     Web Application (React 18)      |   |   Future Mobile (React Native/Expo)| |
|  | Vite, Tailwind, Shadcn, TanStack Q. |   |   Shared Types, Contracts & DTOs   | |
|  +-------------------------------------+   +------------------------------------+ |
+------------------------------------------+----------------------------------------+
                                           | HTTPS / WSS
                                           v
+-----------------------------------------------------------------------------------+
|                        API GATEWAY & BACKEND ENTRY LAYER                          |
|  +------------------------------------------------------------------------------+ |
|  | NestJS Modular Monolith API Gateway (HTTP & WebSocket Endpoints)             | |
|  | Global Exception Filters | Request Logging | Helmet | CORS | Rate Limiting   | |
|  +------------------------------------------------------------------------------+ |
+------------------------------------------+----------------------------------------+
                                           |
                                           v
+-----------------------------------------------------------------------------------+
|                       SECURITY & AUTHORIZATION MIDDLEWARE                         |
|  +-------------------------+ +-------------------------+ +----------------------+ |
|  | JWT / Session Validator | | Tenant Context Resolver | | Dynamic RBAC / PBAC  | |
|  | (Argon2id, Refresh Rot.)| | (Membership & Scope)    | | (Role & Permission)  | |
|  +-------------------------+ +-------------------------+ +----------------------+ |
+------------------------------------------+----------------------------------------+
                                           |
                                           v
+-----------------------------------------------------------------------------------+
|                       CORE DOMAIN MODULES & SERVICES                              |
|  +-------------------+  +-------------------+  +-------------------+              |
|  | Organization & Co |  | Employee Master   |  | Attendance & Shift|              |
|  +-------------------+  +-------------------+  +-------------------+              |
|  +-------------------+  +-------------------+  +-------------------+              |
|  | Leave & Overtime  |  | Payroll & Calc.   |  | Approval Engine   |              |
|  +-------------------+  +-------------------+  +-------------------+              |
|  +-------------------+  +-------------------+  +-------------------+              |
|  | Recruitment & ATS |  | Performance / OKR |  | Assets & Inventory|              |
|  +-------------------+  +-------------------+  +-------------------+              |
|  +-------------------+  +-------------------+  +-------------------+              |
|  | Compliance Engine |  | Engagement & Exit |  | Analytics & BI    |              |
|  +-------------------+  +-------------------+  +-------------------+              |
+------------------------------------------+----------------------------------------+
                                           |
                                           v
+-----------------------------------------------------------------------------------+
|                     DATA ACCESS & INFRASTRUCTURE LAYER                            |
|  +------------------------+ +------------------------+ +------------------------+ |
|  | Prisma ORM             | | Redis / BullMQ         | | Object Storage Adapter | |
|  | PostgreSQL (NUMERIC,   | | (Job queues, cache,    | | (S3/MinIO compatible,  | |
|  |  TIMESTAMPTZ, Indices) | |  event coordination)   | |  signed secure URLs)   | |
|  +------------------------+ +------------------------+ +------------------------+ |
+-----------------------------------------------------------------------------------+
```

---

## 2. Layered Architecture Principles

1. **Presentation Layer (Web SPA):**
   - React 18 with TypeScript in strict mode.
   - Vite as build tool for fast HMR and optimized production bundles.
   - Tailwind CSS with design tokens for consistent spacing, colors, and typography.
   - TanStack Query (v5) for server state caching, pagination, deduplication, and optimistic updates.
   - Zustand for client-side state (sidebar collapse, tenant switcher, active filter states).
   - React Hook Form + Zod for type-safe forms with real-time validation.

2. **API & Controller Layer:**
   - Thin NestJS controllers responsible strictly for routing, Swagger decorators, DTO serialization, and parameter extraction.
   - Never place business logic or raw database queries inside controllers.

3. **Application & Domain Service Layer:**
   - Encapsulates all business rules (e.g., leave sandwich rule, overtime cap calculations, EPF/ESI statutory deduction rules, pro-rata pay).
   - Pure domain services are stateless and unit-testable.

4. **Approval & Workflow Engine:**
   - Universal engine that decouples business approval policies from individual modules.
   - Workflows support single-level, multi-level sequential, amount-based, and department-based routing.
   - Immutable audit history of every request, transition, comment, and actor.

5. **Data Access Layer:**
   - Prisma ORM utilizing typed repositories.
   - Strict adherence to PostgreSQL `NUMERIC(15, 2)` or `NUMERIC(18, 4)` for all currency and calculation amounts. No floating-point math!
   - Transactional safety using `prisma.$transaction` for multi-step operations (e.g., payroll finalization, leave balance deduction).

---

## 3. Monorepo Organization

```
hrms/
├── apps/
│   ├── web/                     # React 18 + Vite SPA
│   └── api/                     # NestJS Core Backend API
├── packages/
│   ├── shared-types/            # Common TypeScript interfaces & enums
│   ├── validation/              # Zod validation schemas shared between web & api
│   ├── api-client/              # Strongly typed API client library
│   ├── constants/               # System-wide constants, statuses, codes
│   └── config/                  # Shared ESLint, TSConfig, Prettier
├── database/
│   ├── prisma/                  # Prisma schema, migrations, seeders
│   └── erd/                     # Mermaid & SVG ER diagrams
├── docs/                        # Comprehensive technical documentation
├── tests/                       # E2E, integration, security & k6 load tests
├── scripts/                     # Seed, backup, migration & deployment scripts
├── docker/                      # Dockerfile & Docker Compose configurations
└── mobile/                      # Mobile architecture & future Expo readiness
```
