# LIKHITHA.OS API Documentation

## Public endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | Health status |
| GET | `/api/profile` | Published profile |
| GET | `/api/projects` | Published project summaries |
| GET | `/api/skills` | Published skills |
| GET | `/api/achievements` | Published achievements |
| GET | `/api/education` | Published education records |
| GET | `/api/contact` | Published contact links |
| GET | `/api/media` | Published media references |
| POST | `/api/assistant/chat` | Send a grounded LIKHI Bot question |

## Assistant request

```json
{
  "message": "What skills does Sai Likhitha have?"
}
```

The message is 2–1000 characters. Unknown information is not invented.

## Administrator endpoints

| Method | Path | Purpose |
|---|---|---|
| POST | `/auth/admin/login` | Verify a Google ID token |
| GET | `/auth/admin/session` | Read the authorized session |
| GET | `/auth/admin/csrf` | Get a CSRF token |
| POST | `/auth/admin/logout` | End the session |
| Protected | `/api/admin/*` | Content and media administration |

All mutating administrator requests require the authenticated HTTP-only session,
an allowlisted verified email and a matching `X-CSRF-Token`.
