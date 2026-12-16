# NS Tours and Travels — Website & Lead Management Platform

Production-ready enquiry-generation website and lead management platform for **NS Tours and Travels**, built as a `pnpm` monorepo with Next.js (App Router), Three.js / React Three Fiber, GSAP, Express.js, Prisma, and PostgreSQL.

## Prerequisites
- Node.js >= 20 (tested on v22.12.0)
- pnpm >= 9 (`9.15.0`)
- Docker Desktop (or a local PostgreSQL 16+ instance)

## 1. Dependency Installation
```bash
pnpm install
```

## 2. Environment Configuration
Copy `.env.example` to `.env` at the repository root and adjust values as needed:
```bash
cp .env.example .env
```

## 3. Starting PostgreSQL
```bash
docker compose up -d postgres
```

## 4. Applying Migrations & Generating Prisma Client
```bash
pnpm db:generate
pnpm db:migrate
```

## 5. Creating an Administrator (or Seeding Dev Data)
Create an administrator account:
```bash
ADMIN_EMAIL="admin@nstours.local" ADMIN_PASSWORD="ChangeMe!2026#Strong" pnpm db:create-admin
```
For local development/testing only (creates dev admin + 3 demo enquiries; blocked in `production`):
```bash
pnpm db:seed
```

## 6. Running Development Servers
```bash
pnpm dev
```
- Public website: `http://localhost:3000`
- Admin dashboard: `http://localhost:3000/admin/login`
- Backend API: `http://localhost:4000`
- OpenAPI spec: `http://localhost:4000/api/v1/docs/openapi.json`

## 7. Running Tests
```bash
pnpm test
pnpm typecheck
```
End-to-end Playwright tests (with servers running):
```bash
pnpm test:e2e
```

## 8. Building Production Artifacts
```bash
pnpm build
```

## 9. Replacing Demo Business Details & Disabling Demo Mode
See `docs/LAUNCH_CHECKLIST.md` for the full list of client-provided values, logo/image replacement steps, and setting `NEXT_PUBLIC_DEMO_MODE=false`.

## 10. Deployment, Backup & Recovery
See `docs/DEPLOYMENT.md` for production Dockerfiles, migration steps, PostgreSQL `pg_dump` / `pg_restore` instructions, and permanent purge procedures.
