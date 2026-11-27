# Changelog

All notable changes to the DASA TECH Universal Enterprise HRMS platform will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0-enterprise] - 2026-11-27

### Added
- **Monorepo Foundation:** Monorepo architecture with `pnpm` workspaces and Turborepo.
- **Relational Schema:** Comprehensive Prisma PostgreSQL schema modeling 24 HRMS domains with UUID primary keys, tenant scoping, and financial precision (`NUMERIC(15,2)`).
- **Core Security & Auth:** Argon2id password hashing, JWT bearer authentication with refresh token rotation, and multi-tenant context resolution.
- **Role-Based & Permission Access Control:** Fine-grained PBAC guards (`RolesGuard`, `PermissionsGuard`) enforcing enterprise authorization on all endpoints.
- **Organization & Multi-Branch:** Multi-company, legal entity, branch, department hierarchy, and interactive organization chart.
- **Employee Master & LifeCycle:** Full employee profile, contact directory, document vault, and immutable career progression timeline.
- **Attendance & Shifts:** Biometric punch ledger, raw event preservation, daily summaries, regularization workflows, and shift master definitions.
- **Exact Decimal Payroll:** Exact decimal financial compensation engine with automated leave/LOP synchronization, statutory deductions (EPF, ESI, PT, TDS), and audit locking.
- **Employee & Manager Self-Service:** Mobile-ready ESS/MSS portals for check-ins, leave applications, expense claims, and team approvals.
- **Talent & Performance:** OKRs, KPI weightage scoring, appraisal cycles, and training catalogs.
- **Industry Extension Framework:** Configurable industry presets for IT, Manufacturing, Healthcare, Education, Retail, Construction, Logistics, and Agriculture.
- **Enterprise UI/UX Design System:** Corporate UI component library built with Tailwind CSS, Radix UI, Lucide icons, and Recharts analytics.
- **Containerization & CI/CD:** Production Dockerfiles, Nginx reverse proxy configuration, Docker Compose, and GitHub Actions CI workflow.
