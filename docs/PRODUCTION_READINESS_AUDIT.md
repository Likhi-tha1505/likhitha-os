# LIKHITHA.OS Production Readiness Audit

**Audit date:** 2026-12-11

## Verdict

The implementation is feature-rich and builds/tests pass, but it is **not
production-ready** until database migrations, real Google/OIDC credentials,
the final character asset, real portfolio content/resume, PostgreSQL hosting,
HTTPS/domain setup and production smoke testing are complete. No deployment
was performed.

## Verified

- Root frontend and backend builds pass.
- Frontend tests pass: 6.
- Backend tests pass: 11.
- Public health/profile and LIKHI Bot fallback smoke checks pass.
- Unauthenticated `/auth/admin/session` returns HTTP 401.
- Exact original two-administrator allowlist is preserved:
  - `sailikhithadonkina.1505@gmail.com`
  - `donkinasailikhitha.1505@gmail.com`
- Case-insensitive and whitespace-normalized allowlist matching is implemented.
- Every other verified Google identity receives `VIEWER`.
- Public portfolio routes do not require visitor authentication.
- Draft PUBLISHED filtering is implemented in public Prisma-backed routes.
- Multer upload signatures are checked for supported MIME types.
- Viewer logout is supported.
- Production `SESSION_SECRET` fail-fast behavior is implemented.

## Security findings

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟠 HIGH | docker-compose.yml | 7,11,25 | PostgreSQL publication/fixed credential configuration; fixed by private network exposure and required secrets | 9/10 |
| 2 | 🟠 HIGH | backend/package-lock.json | Prisma Effect dependency chain | npm audit reports a Prisma Effect ReDoS advisory; no force downgrade applied | 8/10 |

The Compose finding was remediated in source. `POSTGRES_PASSWORD` and
`SESSION_SECRET` are now mandatory environment values, and PostgreSQL is no
longer published to the host.

## Fixed implementation bugs

- Added normalized allowlist candidate comparison.
- Added viewer logout authorization.
- Added production session-secret validation.
- Added file signature validation for JPEG, PNG, WebP and PDF uploads.
- Added static published-content fallback if the API/database is unavailable.
- Added resume and media download endpoints.
- Added public database-backed profile/project/skill/achievement/education/
  experience/certification/contact routes.

## Remaining blockers

- No PostgreSQL service or migration execution.
- No real Google OAuth client ID or verified owner allowlist credentials.
- No production session secret.
- No real OpenAI API key or approved model.
- No verified resume PDF.
- No owner-approved final Mini Likhitha character GLB/animation verification.
- No project screenshots or fully verified achievement/project details.
- Docker is unavailable in the audit environment.
- Manual desktop/mobile/browser/WebGL validation is not complete.
- No public domain, HTTPS certificate or production hosting.
- The 1.22 MB Three.js chunk needs continued optimization.

## Recommended hosting architecture

- Frontend: Nginx static container or managed static hosting with SPA routing.
- Backend: containerized Node.js/Express service.
- Database: managed PostgreSQL with private network access.
- Sessions: encrypted HTTP-only secure cookies and a secret manager.
- Media: object storage/CDN rather than local container uploads.
- Deployment: CI build/test before container deploy.

## Step-by-step deployment

1. Provision PostgreSQL and set `DATABASE_URL`.
2. Run `npx prisma migrate deploy` from `backend/`.
3. Configure Google OAuth authorized origins and `GOOGLE_CLIENT_ID`.
4. Configure both exact administrator emails through `ADMIN_EMAILS`.
5. Generate a strong `SESSION_SECRET`.
6. Configure OpenAI credentials only if enabling provider answers.
7. Provide and test the verified resume and final character asset.
8. Deploy frontend/backend with HTTPS.
9. Run public, admin, viewer, upload, draft/publish and logout smoke tests.
10. Deploy only after all external blockers pass.
