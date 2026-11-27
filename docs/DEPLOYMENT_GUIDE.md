# DASA TECH HRMS – ENTERPRISE DEPLOYMENT & INFRASTRUCTURE RUNBOOK
## Containerized Multi-Tenant Production Architecture
**Technologies:** Docker, Docker Compose, PostgreSQL 15, Redis 7, MinIO S3, NestJS, Vite Nginx

---

## 1. INFRASTRUCTURE ARCHITECTURE

The DASA TECH HRMS architecture is divided into decoupled layers designed for horizontal scaling:

```
                      Internet / Enterprise Clients
                                    │
                                    ▼
                     [ Reverse Proxy (Nginx) ]
                                    │
                ┌───────────────────┴───────────────────┐
                ▼                                       ▼
     [ Frontend SPA Container ]              [ Backend NestJS API ]
      (React + Vite on Port 3000)             (REST API on Port 4000)
                                                        │
                      ┌─────────────────────────────────┼──────────────────┐
                      ▼                                 ▼                  ▼
             [ PostgreSQL 15 ]                    [ Redis 7 ]         [ MinIO S3 ]
         (Schema & Reporting Views)            (Cache & Queues)     (Document Vault)
```

---

## 2. LOCAL DEVELOPMENT QUICKSTART

### 2.1 Prerequisites
- Node.js >= 20.x
- pnpm >= 9.x
- Docker Engine >= 24.x & Docker Compose

### 2.2 Booting Local Environment
1. Clone the repository and enter the workspace directory:
   ```powershell
   cd d:\dasa\projects\hrms
   ```

2. Install dependencies across all decoupled packages:
   ```powershell
   pnpm install
   ```

3. Spin up infrastructure services (PostgreSQL, Redis, MinIO):
   ```powershell
   cd dasa-hrms-infra
   docker compose up -d postgres redis minio
   cd ..
   ```

4. Run database migrations & seed scripts:
   ```powershell
   # Generate Prisma client and types
   pnpm --filter @dasa/hrms-db generate

   # Deploy database migrations
   pnpm --filter @dasa/hrms-db migrate:deploy

   # Seed standard enterprise tenant & roles
   pnpm --filter @dasa/hrms-db run seed

   # (Optional) Seed realistic 150-employee demo tenant with 6 months history
   pnpm --filter @dasa/hrms-db run seed:demo
   ```

5. Start Backend and Frontend in development mode:
   ```powershell
   # Terminal 1: Backend API (runs on http://localhost:4000)
   pnpm --filter @dasa/hrms-backend start:dev

   # Terminal 2: Frontend SPA (runs on http://localhost:3000)
   pnpm --filter @dasa/hrms-frontend dev
   ```

---

## 3. PRODUCTION DOCKER COMPOSE DEPLOYMENT

To deploy the entire production stack using Docker Compose:

```powershell
cd dasa-hrms-infra
docker compose up -d --build
```

### Healthcheck Verifications:
- Backend Health: `curl -I http://localhost:4000/api/v1/health`
- Frontend Portal: Open `http://localhost:3000` in browser.
- MinIO S3 Console: Open `http://localhost:9001` (User: `minioadmin`, Pass: `minioadminpassword`).

---

## 4. AUTOMATED K6 LOAD TESTING

A high-concurrency load testing suite is included in `dasa-hrms-infra/k6/k6-load.js`. It simulates shift start punch spikes up to 500 concurrent virtual users (VUs):

```powershell
k6 run dasa-hrms-infra/k6/k6-load.js
```

### Performance SLA Thresholds Enforced:
- 95% of API requests completed within 350ms (`p(95) < 350ms`).
- 99% of API requests completed within 750ms (`p(99) < 750ms`).
- Aggregate error rate strictly less than 1% (`rate < 0.01`).

---

## 5. DATABASE BACKUP & RESTORE RUNBOOK

### Automated PostgreSQL Backup:
```powershell
docker exec -t dasa-hrms-postgres pg_dump -U postgres -d dasa_hrms > backup_$(date +%Y%m%d_%H%M%S).sql
```

### Database Restore:
```powershell
cat backup_file.sql | docker exec -i dasa-hrms-postgres psql -U postgres -d dasa_hrms
```
