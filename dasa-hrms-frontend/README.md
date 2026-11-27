# @dasa/hrms-frontend

**Enterprise React 18 + TypeScript Web Application for DASA TECH HRMS**

## Architecture & Principles
- 100% decoupled from backend source code; consumes `@dasa/hrms-contracts` for API client and schema types.
- Follows 6 corporate screen patterns: List View, Detail View (360), Drawer/Form, Multi-Step Wizard, Approval Screen, and Settings View.
- Multi-tenant tenant scoping and role-based route/action guard enforcement.

## Commands
```bash
# Start local development server
pnpm run dev

# Compile TypeScript and bundle production assets
pnpm run build

# Preview production build locally
pnpm run preview
```
