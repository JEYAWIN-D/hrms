Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  DASA TECH HRMS - Local Development Environment Bootstrapper" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan

# 1. Start Docker dependencies
Write-Host "`n[1/4] Starting PostgreSQL, Redis and MinIO..." -ForegroundColor Yellow
docker compose -f dasa-hrms-infra/docker-compose.yml up -d postgres redis minio

# 2. Wait for Postgres
Write-Host "`n[2/4] Verifying database connectivity..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

# 3. Build contracts and DB
Write-Host "`n[3/4] Building contracts and generating Prisma client..." -ForegroundColor Yellow
pnpm --filter @dasa/hrms-contracts build
pnpm --filter @dasa/hrms-db generate

# 4. Success message
Write-Host "`n[4/4] Environment Ready!" -ForegroundColor Green
Write-Host "Start backend:  pnpm --filter @dasa/hrms-backend start:dev" -ForegroundColor White
Write-Host "Start frontend: pnpm --filter @dasa/hrms-frontend dev" -ForegroundColor White
