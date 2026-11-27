# DASA TECH – UNIVERSAL ENTERPRISE HUMAN RESOURCE MANAGEMENT SYSTEM (HRMS)

> **MNC Production-Ready Enterprise Multi-Tenant, Multi-Company, Multi-Industry SaaS Platform**  
> *Developed for Dasa Technologies Group*

[![License](https://img.shields.io/badge/License-Proprietary-blue.svg)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61dafb.svg)](https://react.dev/)
[![NestJS](https://img.shields.io/badge/NestJS-10.4-e0234e.svg)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15%2B-336791.svg)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2d3748.svg)](https://www.prisma.io/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ed.svg)](https://www.docker.com/)

---

## 1. Product Overview

**DASA TECH HRMS** is an enterprise-grade, multi-tenant Human Resource Management System engineered to unify core human capital management, complex multi-shift rosters, exact decimal financial payroll, talent development, and regulatory compliance into a unified SaaS core.

Unlike rigid monolithic ERPs or single-industry HR apps, DASA TECH HRMS operates on a **Single Universal Core with Dynamic Industry Extensions**, allowing software companies, textile factories, multi-specialty hospitals, academic institutions, retail chains, and construction contractors to operate on the same reliable engine.

---

## 2. Product Objectives

- **One Universal Core, Diverse Industry Extensions:** Zero codebase forks for different industries; business policies, rosters, and formulas adapt via tenant-scoped metadata.
- **Strict Multi-Tenancy & Data Isolation:** Complete isolation between enterprise tenants down to the database record, cache key, and file storage bucket.
- **Mathematical Decimal Precision:** Zero IEEE 754 binary floating-point drift in salary, bonus, tax, or deduction arithmetic.
- **Immutable Auditability:** Raw biometric punches and approval transactions are immutable ledgers; calculation summaries can be recomputed without destroying source events.
- **Unified Web & Mobile Architecture:** Identical REST API contracts, validation schemas, and security tokens shared between React web and React Native mobile.

---

## 3. Supported Industries

| Industry | Tailored Extension Features |
|---|---|
| **IT & Software** | Project allocations, billable vs non-billable timesheets, developer skill matrices, remote geofencing. |
| **Manufacturing & Garments** | Shift rotation, operator line allocations, piece-rate wages, factory overtime rules, safety badges. |
| **Hospitals & Diagnostic Labs** | 24/7 emergency rotational duty, on-call doctors/nurses scheduling, medical license renewals. |
| **Schools & Higher Education** | Teaching vs non-teaching staff, academic term calendars, teacher substitution, timetable sync. |
| **Retail & FMCG Chains** | Store-wise shift rosters, store manager approval scopes, sales incentive multipliers. |
| **Construction & Field** | Site-wise labor badges, contractor daily wages, safety training certifications, severe weather downtime. |
| **Logistics & Transportation** | Fleet driver trip sheets, commercial driver license renewals, route allowances. |
| **Agriculture & Seasonal** | Seasonal harvest crews, piece-work crop yields, flexible daily wage tracking. |

---

## 4. Complete 24-Module Feature Inventory

1. **Organization & Company Configuration:** Multi-company, legal entities, branches, departments, interactive SVG org chart, holiday calendars.
2. **Manpower Planning & Headcount Budget:** Position management, vacancy pipeline, budget vs actual headcount forecasting.
3. **Recruitment & Applicant Tracking (ATS):** Career portal, resume parsing, interview panels, multi-round scoring, automated offer letters.
4. **Employee Master & Profiles:** Comprehensive employee master, demographics, statutory details, emergency contacts, career timelines.
5. **Onboarding & Document Verification:** Pre-boarding checklist, digital document signing, buddy assignment, probation tracking.
6. **Attendance Management:** Biometric, face recognition, web punch, mobile GPS geofencing, raw punch preservation, regularization.
7. **Shift & Rotational Rosters:** Day, evening, graveyard shifts, break management, grace periods, shift swap workflows.
8. **Leave & Absence Governance:** Prorated annual quotas, leave ledger, sandwich rules, holiday exclusions, approval hierarchy.
9. **Overtime Management:** Category-specific OT policies, pre/post OT authorization, payroll multiplier sync.
10. **Payroll & Compensation Engine:** Exact NUMERIC decimal math, retroactive adjustments, loan EMI deductions, statutory tax calculations.
11. **Employee Self-Service (ESS):** Mobile-first personal portal for checking in, requesting leaves, viewing payslips, and asset tracking.
12. **Manager Self-Service (MSS):** Team attendance overview, shift allocation, leave/overtime approval inbox.
13. **Performance Management & OKRs:** Strategic goals, key results, weightage scoring, 360-degree feedback, appraisal cycles.
14. **Training & Skill Development:** Competency matrix, course catalog, completion tracking, skill-gap analysis.
15. **Asset & Inventory Lifecycle:** Hardware asset tags, serial numbers, allocation records, maintenance, exit clearance verification.
16. **Employee Expense & Reimbursement:** Multi-category claims, receipt uploads, per-diem allowances, finance disbursement.
17. **Loans, Advances & Benefits:** Principal loans, amortization schedules, automated monthly payroll EMI deductions.
18. **Employee Engagement:** Company-wide or branch-scoped circulars, recognition awards, confidential grievances.
19. **Statutory & Regulatory Compliance:** EPF, ESIC, Professional Tax, TDS, Gratuity, Bonus registers (India-first, globally extensible).
20. **Contract & Vendor Workforce:** Contractor headcounts, vendor agreements, compliance verification, invoice verification.
21. **Travel & Field Activity:** Client visit logs, tour programs, GPS-validated visit confirmations, travel allowances.
22. **Separation & Exit Management:** Resignation workflow, notice period buyout, department clearances, Full & Final (F&F) settlement.
23. **Enterprise Reports & BI Analytics:** Statutory registers (Form 16, Form 25, ECR), payroll variance, headcount attrition BI.
24. **Administration, Security & Integrations:** Fine-grained RBAC/PBAC, maker-checker approval engine, immutable audit trails.

---

## 5. Technology Stack

### Frontend Application
- **Framework:** React 18.3 + TypeScript (strict mode)
- **Bundler:** Vite 5.4
- **Styling:** Tailwind CSS 3.4 with corporate design tokens
- **Component Primitives:** Radix UI primitives & Lucide Icons
- **State Management:** Zustand (client state) & TanStack Query v5 (server cache)
- **Form & Validation:** React Hook Form + Zod
- **Data Visualizations:** Recharts

### Backend Core
- **Platform:** Node.js v20+ / v24+ with TypeScript
- **Framework:** NestJS 10.4 (modular monolith)
- **Database ORM:** Prisma 5.22
- **Database Engine:** PostgreSQL 15+
- **Security & Crypto:** Argon2id password hashing, Helmet, JWT with refresh token rotation
- **API Standards:** RESTful API with Swagger / OpenAPI 3.0 specification
- **Background Jobs:** BullMQ + Redis 7

---

## 6. System Architecture Diagram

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

## 7. Project Folder Structure

```
hrms/
├── apps/
│   ├── web/                     # React 18 SPA (Vite, Tailwind, TanStack Query)
│   │   ├── src/
│   │   │   ├── components/      # UI primitives, enterprise layouts, data tables
│   │   │   ├── features/        # Module views (Dashboard, Org, Employees, Attendance, Payroll, etc.)
│   │   │   ├── routes/          # ProtectedRoute, router navigation
│   │   │   └── stores/          # Zustand auth & tenant stores
│   │   └── vite.config.ts
│   └── api/                     # NestJS Core Backend API
│       ├── src/
│       │   ├── common/          # Filters, guards, interceptors, decorators
│       │   ├── database/        # PrismaService & DatabaseModule
│       │   └── modules/         # Auth, Tenants, Organization, Employees, Attendance, Payroll, Health
│       └── nest-cli.json
├── packages/
│   ├── shared-types/            # DTOs, interfaces, and shared enums
│   ├── validation/              # Zod validation schemas
│   ├── api-client/              # Strongly typed HTTP client
│   ├── constants/               # Permissions, system roles, codes
│   └── config/                  # Shared TypeScript base configuration
├── database/
│   ├── prisma/                  # schema.prisma, migrations, seeds
│   └── erd/                     # Entity-relationship diagrams
├── docs/                        # Complete technical manuals & security policies
├── docker/                      # Production Dockerfiles and Nginx reverse proxy
├── tests/                       # Integration, unit, security & k6 load tests
├── docker-compose.yml           # Full-stack container orchestration
├── turbo.json                   # Monorepo build pipeline
└── package.json                 # Monorepo dependencies & workspace scripts
```

---

## 8. Prerequisites

- **Node.js:** v20.x or v24.x LTS
- **Package Manager:** `pnpm` v9.x (`corepack enable && corepack prepare pnpm@9.11.0 --activate`)
- **Database:** PostgreSQL 15+
- **Cache / Message Queue:** Redis 7+
- **Object Storage:** AWS S3 or MinIO
- **Docker:** Docker Desktop v24+

---

## 9. Local Installation & Setup

```bash
# 1. Clone repository
git clone https://github.com/dasatech/hrms.git
cd hrms

# 2. Configure environment
cp .env.example .env

# 3. Install monorepo dependencies
pnpm install

# 4. Generate Prisma Client
pnpm run db:generate

# 5. Run Database Migrations
npx prisma migrate dev --schema=database/prisma/schema.prisma --name init

# 6. Seed Demo Enterprise Data
pnpm run db:seed
```

---

## 10. Development & Startup Commands

```bash
# Start all apps in parallel (API on :4000, Web on :3000)
pnpm run dev

# Start backend API exclusively
pnpm --filter @hrms/api dev

# Start frontend web exclusively
pnpm --filter @hrms/web dev

# Build all packages and applications for production
pnpm run build

# Run automated tests
pnpm run test
```

---

## 11. Interactive API Documentation

Once the backend is started, interactive Swagger OpenAPI 3.0 documentation is available at:
👉 **`http://localhost:4000/api/docs`**

Features interactive endpoint testing, bearer JWT authentication, request body schemas, and response samples across all 24 modules.

---

## 12. Security Practices

- **Zero Plaintext Secrets:** Passwords hashed with Argon2id; session refresh tokens cryptographically rotated.
- **Tenant Data Isolation:** Tenant identity validated from signed server JWT claims; direct object parameter tampering (IDOR) is rejected with HTTP 404.
- **Strict Content Security:** Helmet HTTP headers, CORS origin allowlists, input validation via Zod, and output sanitization.
- **Secure File Access:** Sensitive employee documents (PAN, Aadhaar, contracts) are stored in S3-compatible private buckets accessible only via short-lived pre-signed URLs (5-minute expiry).

---

## 13. Release Notes & Versioning

- **v1.0.0-enterprise:** Initial production-grade release containing all 24 core modules, industry extensions, decimal financial engine, and multi-tenant PostgreSQL schema.
