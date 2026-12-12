# LIKHITHA.OS Database Schema

Prisma models are defined in `backend/prisma/schema.prisma`.

## Models

- `AdminUser`: administrator identity and allowlist-backed account metadata.
- `Profile`: owner profile and published/draft status.
- `Project`: portfolio projects and repository/demo references.
- `Skill`: categorized technical skills and evidence links.
- `Achievement`: awards, hackathons and verified activities.
- `Education`: academic timeline.
- `ContactLink`: public professional contact destinations.
- `MediaAsset`: uploaded media metadata and storage URLs.
- `ActivityLog`: administrative audit records.

## Workflow

Portfolio entities use `ContentStatus`:

- `DRAFT`
- `PUBLISHED`
- `ARCHIVED`

Public APIs must expose `PUBLISHED` content only.
