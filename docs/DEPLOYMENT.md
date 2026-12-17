# Deployment, Backup & Operations Guide

## Database Migrations

The first migration captures the original schema. For an existing database created with db push, verify that it matches the baseline before marking it applied with `pnpm --filter @ns-tours/api exec prisma migrate resolve --applied 20261216000000_baseline`. Skip this step on an empty database. The next migration adds the three service types. Deploy it before accepting new service enquiries.
Apply Prisma migrations in production:
```bash
pnpm --filter @ns-tours/api db:migrate
```

## Creating the Initial Administrator
Do not ship default credentials. Create an administrator securely via environment variables:
```bash
ADMIN_EMAIL="ops@yourdomain.com" ADMIN_PASSWORD="StrongUniquePassword!2026" ADMIN_DISPLAY_NAME="Operations Lead" pnpm db:create-admin
```

## Database Backup & Restore (PostgreSQL)
### Backup
```bash
pg_dump "$DATABASE_URL" --format=custom --file="ns_tours_backup_$(date +%Y%m%d_%H%M%S).dump"
```

### Restore
```bash
pg_restore --dbname="$DATABASE_URL" --clean --if-exists "ns_tours_backup_YYYYMMDD_HHMMSS.dump"
```

## Soft Deletion & Permanent Purge Policy
Routine administrative deletion sets `deleted_at` on `enquiries` so accidental deletions can be audited or recovered. To permanently purge records soft-deleted more than 90 days ago, run an explicit maintenance query during a scheduled maintenance window after taking a backup:
```sql
DELETE FROM enquiries WHERE deleted_at IS NOT NULL AND deleted_at < NOW() - INTERVAL '90 days';
```

## Multi-Instance Rate Limiting Note
The API currently uses `express-rate-limit` with an in-memory store for single-instance simplicity. Before deploying multiple horizontal backend replicas, configure a shared rate-limit store.
