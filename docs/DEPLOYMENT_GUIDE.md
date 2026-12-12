# LIKHITHA.OS Deployment Guide

## Local container stack

The Compose file is suitable for local production-style verification, not as a
claim that the application is deployed publicly.

```powershell
docker compose up --build
```

Replace all `replace-me` placeholders before using the stack outside a local
test environment. Never commit real credentials.

## Required environment

- `DATABASE_URL`
- `SESSION_SECRET`
- `GOOGLE_CLIENT_ID`
- `ADMIN_EMAILS`
- `OPENAI_API_KEY` if AI responses are enabled
- `OPENAI_MODEL`
- `FRONTEND_URL`

The approved administrator allowlist remains:
`sailikhithadonkina.1505@gmail.com,donkinasailikhitha.1505@gmail.com`.
Do not replace it with shorthand or unverified email addresses.

## Database

Once a real PostgreSQL database is available:

```powershell
npx prisma migrate deploy
```

Run the command from `backend/` after configuring `DATABASE_URL`.

## HTTPS and domain

The selected hosting provider and domain are unresolved. Configure HTTPS,
cookie `Secure` behavior and Google OAuth authorized origins at that provider.

## External configuration still required

- Production hosting provider
- Production domain
- PostgreSQL host and credentials
- Google OAuth client ID and owner allowlist
- Session secret
- OpenAI API key
- Media object storage credentials
- Verified resume PDF
- Blender-generated owner-approved final character GLB
