# DASA TECH HRMS - ARCHITECTURAL DECISION RECORDS (ADR)

## ADR 01: Modular Monolith vs. Microservices Architecture

- **Context:** An enterprise HRMS requires high consistency across employees, attendance, leaves, and payroll. Microservices introduce distributed transactions, network latency, and operational complexity.
- **Decision:** Implement a **Modular Monolith** with strict domain boundaries in NestJS. Each module maintains its own controllers, services, DTOs, and typed database repositories.
- **Consequence:** High transactional consistency (`prisma.$transaction`), sub-10ms inter-module calls, simplified local debugging, and container deployment while keeping clean domain boundaries that allow future module extraction if hyper-scale warrants it.

---

## ADR 02: Exact Decimal Arithmetic for Financial Calculations

- **Context:** Standard JavaScript IEEE 754 floating-point arithmetic introduces roundoff errors (e.g., `0.1 + 0.2 !== 0.3`). In enterprise payroll with thousands of employees and multi-component statutory tax deductions, floating-point drift is legally unacceptable.
- **Decision:** Enforce PostgreSQL `NUMERIC(15, 2)` across all salary, earning, deduction, loan, and tax entities. Backend calculations utilize scaled integer arithmetic or validated decimal strings.
- **Consequence:** 100% mathematical accuracy guaranteed with zero roundoff discrepancies down to the paisa/cent.

---

## ADR 03: Immutable Raw Attendance Punch Ledger

- **Context:** Raw punches from biometric readers, face recognition terminals, and mobile GPS must never be tampered with or overwritten by attendance regularizations.
- **Decision:** Biometric punches are stored in `raw_attendance_events` as an append-only immutable ledger. The daily calculated record in `daily_attendance_summaries` is derived from the raw events. Regularization requests create audited adjustment records without mutating the original raw punch.
- **Consequence:** Full legal defensibility in industrial labor compliance audits.
