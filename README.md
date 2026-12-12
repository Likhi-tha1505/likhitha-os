# LIKHITHA.OS

**A universe of ideas. An operating system of possibilities.**

LIKHITHA.OS is an interactive, 3D personal portfolio that presents Sai
Likhitha's education, skills, projects, achievements and contact
information through a cosmic galaxy and desktop-inspired interface.

## Experience

-   Cosmic galaxy with interactive planets.
-   Mini Likhitha, a personalized low-poly astronaut guide.
-   Desktop-inspired dock and app windows.
-   About, Skills, Projects, Achievements, Education and Contact
    modules.
-   LIKHI Bot portfolio assistant.
-   Optional Recruiter Quest.
-   Admin content management.

## Privacy and access

-   Public visitors can browse without registration, login or providing
    personal information.
-   Admin access is restricted to owner-approved email addresses
    verified on the backend.
-   Never commit secrets or real environment files.

## Documentation

Read `AGENTS.md` and the files in `docs/` before making implementation
changes: - `PROJECT_PROPOSAL.md` - `SRS.md` - `SAD.md` - `PDR.md` -
`DEVELOPMENT_ROADMAP.md` - `TECHNICAL_DECISIONS.md` -
`TESTING_STRATEGY.md` - `CONTENT_INVENTORY.md` - `ASSET_MANIFEST.md`

## Repository layout (planned)

``` text
LIKHITHA.OS/
├── AGENTS.md
├── README.md
├── .gitignore
├── .env.example
├── docs/
├── frontend/
├── backend/
├── tests/
└── scripts/
```

The actual structure may evolve during Phase 2, but document any
approved changes.

## Phase 2 setup

Use Node.js 22 and npm. Install all workspace dependencies from the repository root:

```powershell
npm install
npm install --prefix frontend
npm install --prefix backend
```

Start both applications:

```powershell
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend health check: `http://localhost:3000/api/health`

Run tests and production builds:

```powershell
npm test
npm run build
```

## Environment configuration

Create local environment files from `.env.example`. Keep actual
credentials in local environment files or the hosting provider's secret
manager. Never commit `.env`.

## Assets

Public assets belong under `frontend/public/assets/`. See
`docs/ASSET_MANIFEST.md` for character, images, 3D models and media
conventions.

## Development workflow

Follow the 16 phases in `docs/DEVELOPMENT_ROADMAP.md`. Complete and test
one phase at a time. Do not mark work complete without verification and
owner approval.

## Content accuracy

Only publish verified, owner-approved information. Use
`docs/CONTENT_INVENTORY.md` to track content and unresolved details.
