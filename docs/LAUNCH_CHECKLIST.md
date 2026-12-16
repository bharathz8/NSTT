# Client Launch Checklist

Before disabling Demo Mode (`NEXT_PUBLIC_DEMO_MODE=false`) and deploying to production, verify and replace every item below with client-approved details:

## 1. Brand & Visual Assets
- [ ] Replace placeholder `apps/web/public/brand/logo.svg` and `BrandLogo.tsx` with the official NS Tours and Travels logo.
- [ ] Supply client-approved or commercially licensed local photography in `apps/web/public/images/` and update `docs/ASSET_LICENSES.md`.
- [ ] Review and approve vehicle category images and indicative seating capacities in `packages/shared/src/constants.ts`.

## 2. Business & Contact Configuration
- [ ] Set `NEXT_PUBLIC_BUSINESS_NAME`
- [ ] Set `NEXT_PUBLIC_BUSINESS_PHONE` (verified business phone number)
- [ ] Set `NEXT_PUBLIC_WHATSAPP_NUMBER` (international format without `+`, e.g., `9198XXXXXXXX`)
- [ ] Set `NEXT_PUBLIC_BUSINESS_EMAIL`
- [ ] Set `NEXT_PUBLIC_BUSINESS_ADDRESS`
- [ ] Set `NEXT_PUBLIC_SITE_URL` (production HTTPS URL)
- [ ] Set `NEXT_PUBLIC_DEMO_MODE="false"`
- [ ] Optionally configure `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_LINKEDIN_URL` (or leave empty to hide).

## 3. Legal & SEO
- [ ] Review and approve the draft Privacy Policy at `apps/web/app/(marketing)/privacy-policy/page.tsx` and update `NEXT_PUBLIC_PRIVACY_POLICY_VERSION`.
- [ ] Confirm service operating cities/areas for `apps/web/app/(marketing)/about/page.tsx`.
- [ ] Verify `Organization` / `LocalBusiness` JSON-LD structured data in `apps/web/app/layout.tsx`.

## 4. Security & Infrastructure
- [ ] Generate a strong random `SESSION_SECRET` (minimum 32+ characters).
- [ ] Set `COOKIE_SECURE=true` and serve over HTTPS.
- [ ] Set `TRUST_PROXY=true` if running behind Nginx, Cloudflare, or a load balancer.
- [ ] Create the production administrator account using `pnpm db:create-admin` (never use dev seed credentials).
- [ ] Confirm `NODE_ENV=production` so development seed scripts cannot run and search indexing is enabled when `NEXT_PUBLIC_DEMO_MODE=false`.
- [ ] If scaling `apps/api` to multiple instances, replace the in-memory `express-rate-limit` store with a shared store (e.g., PostgreSQL or Redis rate-limit store).
