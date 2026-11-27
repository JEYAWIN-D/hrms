# DASA TECH HRMS - KNOWN ISSUES & LIMITATIONS REPORT

**Release:** v1.0.0-enterprise  
**Date:** November 2026  

---

## 1. Statutory Compliance Scope
- **Initial Jurisdiction:** India statutory compliance rules (EPF, ESIC, State Professional Tax, and Income Tax TDS under Old and New Regimes) are fully modeled and validated.
- **International Expansions:** Statutory engines for additional jurisdictions (e.g. US W-2/W-4, UK PAYE, UAE WPS) are architecturally extensible via `effective_from` rules and country codes, but localized calculation packages must be enabled per deployment.

## 2. Hardware Device Adapters
- **Biometric Terminals:** Webhook-based push and HTTP pull ingestion APIs are supported out of the box (`AttendanceDevice` API). Specialized RS-485 or legacy proprietary serial connections require a local gateway agent to forward punches via the secure HTTP webhook.

## 3. Asynchronous Heavy Reports
- Exporting multi-year attendance muster rolls for organizations with >100,000 employees should be dispatched to BullMQ background workers with S3 pre-signed notification links to avoid HTTP connection timeouts.
