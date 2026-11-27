# @dasa/hrms-infra

**Infrastructure Orchestration, Docker Containers, CI Templates and Load Testing**

## Directory Structure
- `docker-compose.yml`: Local multi-service cluster running PostgreSQL 15, Redis 7, MinIO, NestJS Backend, and React Vite Frontend.
- `docker/`: Multi-stage Dockerfiles for Backend and Frontend.
- `nginx/`: Nginx reverse proxy configuration mapping `/api/` to Backend and `/` to Frontend.
- `k6/`: Performance load tests (`k6-smoke.js`, `k6-load.js`) verifying SLA thresholds (p95 < 350ms).
- `scripts/`: Dev startup and verification scripts (`dev.ps1`, `dev.sh`).

## Quick Start
```bash
# Launch database, cache and storage
docker compose up -d postgres redis minio

# Run k6 load test
k6 run k6/k6-load.js
```
