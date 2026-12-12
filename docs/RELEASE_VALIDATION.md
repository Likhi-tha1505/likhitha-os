# LIKHITHA.OS Release Validation

## Automated results

- Frontend production build must pass.
- Backend production build must pass.
- Frontend component tests must pass.
- Backend API tests must pass.
- Dependency audit findings must be recorded.
- Public routes must not require visitor authentication.

## Security scenarios

- Public `/api/*` content routes remain accessible.
- `/api/admin/*` rejects unauthenticated requests.
- `/auth/admin/session` rejects missing sessions.
- `/auth/admin/login` rejects invalid or non-allowlisted identities.
- Mutating admin requests require a valid CSRF token.
- Secrets and real administrator emails are absent from source code.
- Invalid JSON returns HTTP 400.

## Responsive scenarios

- Landing, galaxy and desktop windows work at 1440 px.
- Tablet navigation remains usable.
- Mobile panels are full-screen and no desktop drag behavior is required.
- Essential portfolio content remains available without WebGL.

## Failure recovery

- 3D loader shows a static/non-WebGL fallback.
- LIKHI Bot uses its grounded fallback without `OPENAI_API_KEY`.
- Resume uses a pending-publication state until a verified PDF exists.
- Backend health and public APIs remain usable without a database.

## Phase 15 limitation

Manual browser visual checks, real PostgreSQL migration execution, Google OAuth
verification and production performance measurements require owner-provided
credentials and hosting environments.
