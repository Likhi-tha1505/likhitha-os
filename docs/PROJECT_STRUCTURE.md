
# LIKHITHA.OS — Project Structure Blueprint

**Project:** LIKHITHA.OS  
**Tagline:** A universe of ideas. An operating system of possibilities.  
**Document:** Project Structure Specification  
**Purpose:** Define the complete repository architecture so Codex understands how the project should be organised.

---

# 1. Project Overview

LIKHITHA.OS is an interactive 3D personal portfolio combining:

- A futuristic cosmic galaxy.
- Interactive planets representing portfolio sections.
- A personalized low-poly astronaut character called Mini Likhitha.
- A desktop-inspired operating system interface.
- Floating application windows.
- Professional portfolio modules.
- LIKHI Bot AI assistant.
- Optional Recruiter Quest.
- Secure Admin Control Center.

The project must be modular, scalable, responsive, accessible and maintainable.

IMPORTANT: This document defines the target structure. Do not create every folder and file immediately. Create them progressively according to the approved 16-phase development roadmap.

---

# 2. Complete Repository Structure

```text
LIKHITHA.OS/
│
├── AGENTS.md
├── README.md
├── .gitignore
├── .env.example
├── package.json
│
├── docs/
│   ├── PROJECT_PROPOSAL.md
│   ├── SRS.md
│   ├── SAD.md
│   ├── PDR.md
│   ├── DEVELOPMENT_ROADMAP.md
│   ├── PROJECT_STRUCTURE.md
│   ├── TECHNICAL_DECISIONS.md
│   ├── TESTING_STRATEGY.md
│   ├── CONTENT_INVENTORY.md
│   ├── ASSET_MANIFEST.md
│   ├── API_DOCUMENTATION.md
│   ├── DATABASE_SCHEMA.md
│   ├── DEPLOYMENT_GUIDE.md
│   ├── ACCESSIBILITY_CHECKLIST.md
│   └── CHANGELOG.md
│
├── frontend/
│   ├── package.json
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   │
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── robots.txt
│   │   │
│   │   └── assets/
│   │       ├── character/
│   │       │   ├── mini-likhitha.glb
│   │       │   ├── mini-likhitha-preview.webp
│   │       │   ├── mini-likhitha-fallback.png
│   │       │   ├── textures/
│   │       │   └── animations/
│   │       │
│   │       ├── images/
│   │       │   ├── profile/
│   │       │   ├── projects/
│   │       │   ├── achievements/
│   │       │   └── education/
│   │       │
│   │       ├── models/
│   │       ├── textures/
│   │       ├── icons/
│   │       ├── fonts/
│   │       ├── audio/
│   │       └── documents/
│   │           └── resume.pdf
│   │
│   └── src/
│       ├── main.tsx
│       ├── App.tsx
│       │
│       ├── app/
│       │   ├── AppProviders.tsx
│       │   ├── router.tsx
│       │   └── appConfig.ts
│       │
│       ├── components/
│       │   ├── common/
│       │   ├── layout/
│       │   ├── navigation/
│       │   ├── windows/
│       │   ├── feedback/
│       │   └── accessibility/
│       │
│       ├── features/
│       │   ├── landing/
│       │   ├── galaxy/
│       │   ├── planets/
│       │   ├── character/
│       │   ├── desktop/
│       │   ├── about/
│       │   ├── skills/
│       │   ├── projects/
│       │   ├── achievements/
│       │   ├── education/
│       │   ├── contact/
│       │   ├── liki-bot/
│       │   ├── recruiter-quest/
│       │   ├── settings/
│       │   └── admin/
│       │
│       ├── hooks/
│       ├── context/
│       ├── services/
│       ├── store/
│       ├── data/
│       ├── types/
│       ├── utils/
│       ├── constants/
│       ├── styles/
│       └── tests/
│
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   │
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts
│   │
│   └── src/
│       ├── server.ts
│       ├── app.ts
│       │
│       ├── config/
│       ├── routes/
│       ├── controllers/
│       ├── services/
│       ├── middleware/
│       ├── validators/
│       ├── repositories/
│       ├── types/
│       ├── utils/
│       └── tests/
│
├── tests/
│   ├── e2e/
│   ├── integration/
│   ├── fixtures/
│   └── README.md
│
├── scripts/
│   ├── README.md
│   └── optimize-assets/
│
└── .github/
    └── workflows/
        ├── ci.yml
        └── deploy.yml
```

---

# 3. Root-Level Files

## AGENTS.md

Contains permanent instructions for Codex.

Codex must:
- Follow all approved project documents.
- Follow the 16 development phases.
- Avoid unnecessary rewrites.
- Preserve the Cosmic Purple theme.
- Maintain security and privacy requirements.
- Test every implemented feature.
- Update documentation when decisions change.

## README.md

Contains:
- Project introduction.
- Main features.
- Technology stack.
- Installation instructions.
- Development commands.
- Environment configuration.
- Deployment instructions.

## .gitignore

Must exclude:
- node_modules/
- dist/
- build/
- .env
- .env.*
- credentials
- private keys
- logs
- temporary files
- local databases
- unnecessary generated files

Keep `.env.example` tracked.

## .env.example

Contains environment variable names and safe placeholders.

Never put actual credentials, passwords or API keys in this file.

---

# 4. Documentation Folder

All project documentation belongs inside `docs/`.

Primary documents:

1. PROJECT_PROPOSAL.md
2. SRS.md
3. SAD.md
4. PDR.md
5. DEVELOPMENT_ROADMAP.md

Supporting documents:

6. PROJECT_STRUCTURE.md
7. TECHNICAL_DECISIONS.md
8. TESTING_STRATEGY.md
9. CONTENT_INVENTORY.md
10. ASSET_MANIFEST.md
11. API_DOCUMENTATION.md
12. DATABASE_SCHEMA.md
13. DEPLOYMENT_GUIDE.md
14. ACCESSIBILITY_CHECKLIST.md
15. CHANGELOG.md

The five primary documents are the main project specifications.

Supporting documents must remain consistent with them.

If conflicting requirements are discovered, Codex must report them and request clarification instead of silently changing the requirements.

---

# 5. Frontend Structure

Technology direction:

- React.js
- TypeScript
- Three.js
- React Three Fiber
- GSAP
- CSS or Tailwind CSS

Exact versions and final styling choices must be confirmed in TECHNICAL_DECISIONS.md.

## 5.1 public/assets/

Stores publicly accessible assets.

### character/

Contains Mini Likhitha's assets:

- mini-likhitha.glb
- mini-likhitha-preview.webp
- mini-likhitha-fallback.png
- textures/
- animations/

The GLB model should include the character geometry, materials and animations where supported.

### images/

Contains:

- Profile photographs.
- Project screenshots.
- Achievement images.
- Education-related images.

### models/

Contains additional 3D objects used in the galaxy.

### textures/

Contains reusable textures.

### icons/

Contains interface icons.

### fonts/

Contains approved local font files if necessary.

### audio/

Contains optional sound effects and background audio.

### documents/

Contains publicly downloadable documents such as the resume PDF.

All public assets must use project-relative paths.

Example:

```ts
const characterModel =
  "/assets/character/mini-likhitha.glb";
```

Never reference files using personal computer paths.

---

# 6. Frontend Feature Modules

Each major feature should have its own folder inside:

`frontend/src/features/`

## landing/

Responsible for:
- Welcome screen.
- Professional introduction.
- Profile photograph.
- Enter My Universe button.
- Direct resume access.

## galaxy/

Responsible for:
- 3D galaxy.
- Central star.
- Camera movement.
- Background stars.
- Galaxy navigation.

## planets/

Responsible for:
- Interactive planets.
- Planet selection.
- Hover effects.
- Planet animations.
- Planet-to-section navigation.

## character/

Responsible for:
- Mini Likhitha 3D model.
- Character loading.
- Character animation controller.
- Character movement.
- Character dialogue.
- Static fallback.

## desktop/

Responsible for:
- Desktop interface.
- Dock.
- Floating application windows.
- Minimize and maximize.
- Drag and resize interactions.
- Window management.

## about/

Contains the About Me portfolio module.

## skills/

Contains:
- Programming skills.
- Web development skills.
- AI and ML skills.
- Data analytics skills.
- Tools and technologies.
- Project-linked skill evidence.

## projects/

Contains:
- Project cards.
- Project details.
- Technologies used.
- Architecture.
- Screenshots.
- GitHub links.
- Demo links.
- Project status.

## achievements/

Contains:
- Hackathons.
- Internships.
- Certifications or milestones.
- Volunteering.
- Awards.

## education/

Contains academic history and education timeline.

## contact/

Contains:
- Contact email.
- LinkedIn.
- GitHub.
- Resume access.

## liki-bot/

Contains:
- AI assistant interface.
- Chat window.
- Message components.
- API communication.
- Loading and error states.

## recruiter-quest/

Contains:
- Optional recruiter missions.
- Mission progress.
- Rewards and badges.
- Session-only progress.

Quest completion must never be required to access professional information.

## settings/

Contains:
- Sound settings.
- Reduced motion.
- Visual quality.
- Accessibility settings.

## admin/

Contains:
- Admin dashboard.
- Project management.
- Content management.
- Draft and publish controls.
- Media management.
- Admin-only operations.

Backend authorization is mandatory. Hiding an admin button or route in the frontend is not sufficient security.

---

# 7. Shared Frontend Folders

## components/

Reusable components shared across features.

## hooks/

Reusable React hooks.

## context/

Application-wide React context providers, if required.

## services/

API clients and external service communication.

## store/

Shared application state, if a state-management library is selected.

## data/

Structured portfolio content.

## types/

Shared TypeScript interfaces and types.

## utils/

Reusable utility functions.

## constants/

Application constants.

## styles/

Global styles, design tokens and theme definitions.

## tests/

Frontend-specific tests.

---

# 8. Backend Structure

Technology direction:

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM

## config/

Environment configuration and service setup.

## routes/

API endpoint definitions.

## controllers/

HTTP request and response handling.

## services/

Business logic, including:
- Authentication verification.
- Admin authorization.
- Portfolio content operations.
- AI assistant integration.

## middleware/

Contains:
- Authentication middleware.
- Authorization middleware.
- Rate limiting.
- Error handling.
- Security middleware.

## validators/

Request validation and input schemas.

## repositories/

Database access logic where useful.

## prisma/

Contains:
- Database schema.
- Migrations.
- Seed scripts.

## types/

Backend TypeScript types.

## utils/

Reusable backend utilities.

## tests/

Backend tests.

IMPORTANT:

The backend must validate every privileged admin operation.

Never trust:
- Client-provided email addresses.
- Client-provided roles.
- localStorage admin flags.
- Frontend-only authentication.
- Unverified identity tokens.

---

# 9. Database Structure

The database is expected to support the required portfolio content and admin operations.

Potential entities include:

- Admin/session information.
- Projects.
- Skills.
- Achievements.
- Education.
- Media references.
- Content publication status.

Final tables, relationships and constraints must be determined from the approved SRS and SAD.

Do not create unnecessary visitor-account tables.

Public visitors do not need accounts.

---

# 10. Mini Likhitha Asset Requirements

Mini Likhitha is the personalized astronaut guide of LIKHITHA.OS.

Preferred asset location:

```text
frontend/public/assets/character/
```

Expected files:

```text
character/
├── mini-likhitha.glb
├── mini-likhitha-preview.webp
├── mini-likhitha-fallback.png
├── textures/
└── animations/
```

Preferred animation capabilities:

- Idle floating.
- Waving.
- Pointing.
- Thinking.
- Explaining.
- Flying.
- Portal entry.
- Celebrating.
- Returning to idle.

The actual animation names must match the exported model.

If animations are embedded in the GLB, do not create duplicate files unnecessarily.

Provide a static fallback whenever the 3D model cannot load.

---

# 11. Tests Folder

The root tests folder contains:

## e2e/

End-to-end visitor and admin workflows.

## integration/

Frontend/backend and database integration tests.

## fixtures/

Synthetic test data.

Tests must verify:

- Public browsing without login.
- Direct portfolio navigation.
- Admin authentication.
- Admin allowlist enforcement.
- Unauthorized API rejection.
- Character loading and fallback.
- Responsive layouts.
- Reduced-motion behaviour.
- LIKHI Bot error handling.
- Content publishing.

---

# 12. Scripts Folder

Contains reusable development scripts.

Examples:

- Asset optimization.
- Image compression.
- Model validation.
- Asset manifest checks.
- Build utilities.

Every script must include a short explanation of its purpose and usage.

---

# 13. GitHub Workflows

The `.github/workflows/` directory may contain:

- ci.yml
- deploy.yml

CI should eventually validate:
- Installation.
- TypeScript.
- Linting.
- Tests.
- Production builds.

Deployment automation should be added only after the hosting provider and verified build commands are selected.

---

# 14. File Naming Conventions

React components:

`PascalCase.tsx`

Example:

`CharacterDialogue.tsx`

React hooks:

`useSomething.ts`

Example:

`usePlanetSelection.ts`

Utilities:

`camelCase.ts`

Example:

`formatProjectDate.ts`

Types:

`project.types.ts`

Tests:

`CharacterDialogue.test.tsx`

Documentation:

`UPPERCASE_WITH_UNDERSCORES.md`

Use descriptive names. Avoid unclear filenames such as:

- stuff.ts
- temp.ts
- helpers2.ts
- newfile.tsx

---

# 15. Security and Privacy Requirements

These requirements are mandatory.

1. Public visitors must not need login or registration.
2. Visitors must not be required to provide personal information.
3. Admin access must be restricted to approved email addresses.
4. Google identity must be verified by the backend.
5. Admin email allowlist must remain server-side.
6. Never store email account passwords.
7. Never expose API keys in frontend code.
8. Use secure sessions and appropriate CSRF protections.
9. Protect every admin API endpoint.
10. Do not introduce unnecessary visitor tracking.

---

# 16. Design Requirements

Maintain the Cosmic Purple visual identity.

Color palette:

- Midnight Navy: #080817
- Deep Space Blue: #10102B
- Cosmic Purple: #5426A8
- Electric Violet: #8B5CF6
- Lavender: #C4B5FD
- Electric Blue: #60A5FA
- Soft White: #F5F3FF
- Muted Lavender: #A7A0C2

The design must be:

- Futuristic.
- Premium.
- Professional.
- Immersive.
- Responsive.
- Accessible.
- Consistent across all modules.

Avoid childish designs, random decorative elements and inconsistent visual styles.

---

# 17. Development Roadmap Alignment

Follow these 16 phases:

1. Requirement Analysis and Technical Planning
2. Project Initialization and Foundation
3. Design System and UI Foundation
4. Landing Page and Entry Experience
5. 3D Galaxy Environment
6. Living Planets and Planet Interaction
7. Mini Likhitha Character System
8. Character Dialogue and Animation System
9. Desktop OS Interface and Navigation
10. Portfolio Modules and Content Integration
11. Backend, Database and API Development
12. Admin Authentication and Control Center
13. LIKHI Bot AI Assistant
14. Recruiter Quest and Settings
15. Integration, Testing and Optimization
16. Deployment, Documentation and Final Delivery

Do not skip phases without owner approval.

Create folders progressively as required by each phase.

---

# 18. Instructions to Codex

Before creating the project structure:

1. Inspect the existing repository.
2. Read AGENTS.md.
3. Read all primary project documents.
4. Read all supporting documents.
5. Compare the existing repository with this blueprint.
6. Identify missing folders and files.
7. Identify architectural conflicts.
8. Present the proposed structure before making changes.

Implementation rules:

- Do not delete existing files without permission.
- Do not overwrite working code unnecessarily.
- Do not create empty placeholder files without a reason.
- Do not install unnecessary dependencies.
- Do not implement future-phase functionality prematurely.
- Follow the approved roadmap.
- Keep documentation synchronized.
- Verify that the project still builds after structural changes.

At the end of each task, report:

1. Files created.
2. Files modified.
3. Dependencies added.
4. Tests and commands executed.
5. Actual test results.
6. Remaining issues.
7. Current roadmap phase.
8. Next proposed action.

---

# FINAL INSTRUCTION

This document defines the intended organization of LIKHITHA.OS.

It is a structural blueprint, not permission to implement the entire application at once.

Codex must understand the architecture first, inspect the existing repository, identify conflicts, propose a plan and wait for approval before implementation.



## File Management Authority and Development Freedom

Codex has permission to manage and reorganize the LIKHITHA.OS project files whenever necessary to achieve the intended functionality and maintain a clean, scalable, professional codebase.

### 1. Full Project File Management Permission

Codex is allowed to:

- Create new files and folders whenever required.
- Modify existing files and their contents.
- Delete unnecessary, duplicate, outdated, or unused files.
- Rename files and folders when better naming is needed.
- Move files into more appropriate directories.
- Merge duplicate files or split oversized files into smaller modules.
- Reorganize the folder structure if the current structure is unsuitable.
- Add missing documentation, configuration files, dependencies, scripts, and tests.
- Remove unnecessary dependencies, packages, and unused code.
- Replace an unsuitable implementation with a better one when justified.
- Update references, imports, paths, and configurations after reorganizing files.
- Create additional documentation whenever it helps development or future maintenance.

### 2. Do Not Get Restricted by the Existing Structure

The provided project structure is a starting guideline, not a permanent restriction.

If Codex identifies a better architecture or folder organization:

- It may propose and implement the improved structure.
- It does not need to preserve unnecessary folders just because they appear in this document.
- It should create missing files rather than assuming they already exist.
- It should not leave unnecessary empty folders or placeholder files.
- It may introduce additional modules or technologies when they genuinely improve the project.

### 3. Documentation Management

Codex is allowed to:

- Update existing documentation when implementation decisions change.
- Create new technical documents when required.
- Correct outdated or conflicting documentation.
- Remove redundant documentation after consolidating its useful information.
- Maintain consistency between the SRS, SAD, PDR, Project Proposal, technical decisions, and actual implementation.

Never silently discard important requirements, approved decisions, or project information when modifying documentation.

### 4. Safety Before Destructive Changes

Although Codex has broad permission to manage project files, it must:

- Inspect a file before deleting or replacing it.
- Preserve important project information and working functionality.
- Avoid deleting user-created assets, photographs, 3D models, credentials, or configuration data without a clear reason.
- Never expose, overwrite, or delete secrets such as API keys, OAuth credentials, or environment variables.
- Avoid modifying files outside the LIKHITHA.OS project directory unless explicitly required and approved.
- Avoid destructive Git operations, such as deleting branches, rewriting history, or force-pushing, without explicit approval.
- Back up or preserve important content before making potentially irreversible changes.
- Report significant file deletions, replacements, and structural changes in its completion report.

### 5. Independent Technical Decisions

Codex may make reasonable technical decisions when information is missing.

It should:

- Prefer reliable, maintainable, secure, and well-supported solutions.
- Follow the project's established design language and requirements.
- Avoid adding unnecessary complexity.
- Document important technical decisions in `TECHNICAL_DECISIONS.md`.
- Explain the reason for significant architectural changes.
- Ask for clarification only when a decision materially affects the project's vision, security, privacy, cost, or core functionality.

### 6. No Unnecessary Restrictions

Do not stop development merely because:

- A suggested file does not exist.
- A folder needs to be reorganized.
- A dependency is missing.
- A configuration file needs to be created.
- An implementation approach needs improvement.
- Additional documentation or tests are necessary.

Use engineering judgment and proceed responsibly.

**Final Authority:** Codex has broad autonomy to create, edit, delete, replace, rename, move, and reorganize files within the LIKHITHA.OS project repository whenever necessary. The objective is to build the best possible implementation of the approved project vision, not to follow the initial folder structure blindly.
