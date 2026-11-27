# DASA TECH HRMS - DEPLOYMENT GUIDE

## 1. Infrastructure Architecture

The production environment consists of:
- **Reverse Proxy / Ingress:** Nginx or Cloudflare managing SSL/TLS termination (TLS 1.3).
- **Frontend SPA:** Nginx container serving optimized React Vite production bundle.
- **Backend API:** Node.js NestJS container cluster running in production mode.
- **Relational Database:** PostgreSQL 15+ managed instance (AWS RDS / Azure Database for PostgreSQL) with automated point-in-time recovery (PITR).
- **Cache & Queue:** Redis 7 managed cluster (AWS ElastiCache / Redis Cloud).
- **Object Storage:** AWS S3 or MinIO bucket with server-side encryption (SSE-S3 / SSE-KMS).

---

## 2. Docker Compose Production Deployment

```bash
# 1. Clone repository to deployment server
git clone https://github.com/dasatech/hrms.git /opt/hrms
cd /opt/hrms

# 2. Configure production secrets
cp .env.example .env
nano .env

# 3. Build and launch container stack
docker compose up -d --build

# 4. Verify service health
docker compose ps
curl http://localhost:4000/api/v1/health
```

---

## 3. Database Migration Deployment Strategy

In production, database schema changes must be applied cleanly without dropping tables:
```bash
# Run pending Prisma migrations safely
pnpm prisma migrate deploy --schema=database/prisma/schema.prisma
```

---

## 4. Backup & Disaster Recovery

- **PostgreSQL Backup:** Automated daily snapshot + continuous WAL archiving for point-in-time recovery up to 35 days.
- **Manual Cold Backup Script:**
```bash
pg_dump -h localhost -U postgres -d hrms_db -F c -b -v -f /backups/hrms_db_$(date +%Y%m%d_%H%M%S).dump
```
- **Restore Verification:**
```bash
pg_restore -h localhost -U postgres -d hrms_recovery_db -v /backups/hrms_db_latest.dump
```
