# LIKHITHA.OS --- Codex Project Instructions

## 1. Project identity

LIKHITHA.OS is a polished, interactive, 3D personal portfolio. Tagline:
**A universe of ideas. An operating system of possibilities.**

The experience combines: - A navigable cosmic galaxy with a central star
and orbiting planets. - A desktop-inspired interface with floating app
windows and a dock. - A personalized low-poly astronaut guide, Mini
Likhitha. - Professional portfolio content that recruiters can access
directly.

## 2. Source-of-truth documents

Before implementation, read: 1. `docs/PROJECT_PROPOSAL.md` 2.
`docs/SRS.md` 3. `docs/SAD.md` 4. `docs/PDR.md` 5.
`docs/DEVELOPMENT_ROADMAP.md` 6. Supporting documents in `docs/`

If these documents are not present, ask the user to add them. Do not
invent their missing contents.

The SRS defines requirements, SAD defines architecture, PDR defines
product/design behaviour, the Proposal defines project scope, and the
Roadmap defines phase order. If documents conflict, report the conflict
and ask for a decision; do not silently choose.

## 3. Development workflow

-   Follow the 16 roadmap phases in order.
-   Work on one phase or explicitly approved subtask at a time.
-   At the beginning of a phase, inspect the existing repository and
    identify dependencies.
-   Before coding, provide a concise implementation plan and list files
    expected to change.
-   Do not skip a phase, change its scope, or start a later phase
    without user approval.
-   After implementation, run relevant checks and tests, report exact
    outcomes, and list remaining issues.
-   Update supporting documentation when a technical decision or
    implementation detail changes.
-   Do not claim a feature is complete unless it has been implemented
    and verified.

## 4. Technical baseline

The current proposed baseline is: - Frontend: React.js + TypeScript -
3D: Three.js / React Three Fiber - Styling: CSS and/or Tailwind CSS,
chosen consistently - Animation: GSAP where useful - Backend: Node.js +
Express - Database: PostgreSQL + Prisma - Admin identity: Google
Identity Services / OAuth, verified on the backend - AI assistant:
OpenAI API called only from the backend - Version control: Git and
GitHub

Confirm exact versions, package manager, styling approach, hosting,
storage and deployment choices in `docs/TECHNICAL_DECISIONS.md` before
implementation. Do not add competing frameworks or dependencies without
explaining the need and receiving approval.

## 5. Product and design rules

-   Preserve the Cosmic Purple visual identity:
    -   Midnight Navy `#080817`
    -   Deep Space Blue `#10102B`
    -   Cosmic Purple `#5426A8`
    -   Electric Violet `#8B5CF6`
    -   Lavender `#C4B5FD`
    -   Electric Blue `#60A5FA`
    -   Soft White `#F5F3FF`
    -   Muted Lavender `#A7A0C2`
-   Typography proposal: Space Grotesk headings, Inter body, Orbitron
    labels, JetBrains Mono metadata.
-   The experience must feel premium, futuristic, coherent and
    professional---not childish or generic.
-   Keep navigation and essential portfolio content discoverable. Do not
    force recruiters to complete a quest or conversation to see
    projects, skills, contact details or resume.
-   Support desktop, tablet and mobile. On mobile, use accessible
    full-screen panels rather than forcing desktop-style draggable
    windows.
-   Provide reduced-motion support, keyboard navigation, readable
    contrast and non-3D access to essential content.
-   Optimize 3D assets, textures and loading. Provide a static fallback
    if 3D fails.

## 6. Visitor privacy and admin security --- mandatory

-   Public visitors must never be required to sign up, log in, provide
    an email address or submit personal information to browse the
    portfolio.
-   Do not add visitor accounts, visitor identity tracking or
    personal-data analytics unless the user explicitly approves a
    revised requirement.
-   Only the owner-approved email allowlist may access admin functions.
-   Use Google identity verification. The backend must validate the
    identity token and verified email.
-   Keep the admin email allowlist and secrets on the server, for
    example in environment configuration. Never hardcode secrets in
    frontend code.
-   Never store an email account password in `.env` or the database.
-   Do not trust client-provided email, role, localStorage or
    frontend-only route guards for authorization.
-   Protect every admin API on the backend. Use secure sessions/cookies,
    appropriate CSRF protections, rate limiting and logout.
-   A non-allowlisted user must remain able to browse the public
    portfolio and must not gain admin access.
-   Do not invent admin email addresses. Use placeholders until the
    owner supplies the allowlist.

## 7. Portfolio content integrity

-   Use only user-provided or user-approved facts.
-   Do not invent grades, awards, dates, results, percentages,
    responsibilities, project status, links or testimonials.
-   Mark unknown information as `TODO: confirm with owner`.
-   Keep EUNOIA accurately described as an emotional-support /
    regret-sharing platform (Regret Archive), not a passport-management
    project.
-   Distinguish implemented work from concepts, prototypes, hackathon
    ideas and future plans.
-   Do not exaggerate skill proficiency or internship outcomes.

## 8. Mini Likhitha and media assets

-   The character is a personalized low-poly astronaut based on the
    owner's approved reference image.
-   Preserve recognizable features when creating or importing the model;
    use the user's approved asset only.
-   Prefer a `.glb` model with embedded materials/textures and
    animations where available.
-   Keep source assets in documented project-relative paths under
    `frontend/public/assets/`.
-   Provide a static image fallback. Do not reference local absolute
    paths such as `C:\\Users\\...`.
-   Record filenames, formats, licences/ownership, dimensions, file
    sizes and intended use in `docs/ASSET_MANIFEST.md`.
-   Do not commit API keys, private credentials or unnecessary huge
    source files. Consider Git LFS or object storage for large assets
    after measuring size.

## 9. AI assistant

-   LIKHI Bot must answer using approved portfolio information.
-   Keep the OpenAI API key on the backend only.
-   Avoid presenting unverified claims as facts. Provide a graceful
    fallback if the AI service is unavailable.
-   Do not send visitor personal data to the AI service; the public
    portfolio should not need it.

## 10. Code quality and repository hygiene

-   Inspect before editing. Preserve working code and existing
    conventions.
-   Prefer small, maintainable components and clear separation of
    concerns.
-   Use TypeScript types for application data and component interfaces.
-   Validate and sanitize untrusted inputs on the backend.
-   Keep configuration in environment variables; provide `.env.example`
    with names and safe placeholders only.
-   Never commit `.env`, credentials, tokens, private keys, database
    dumps or `node_modules`.
-   Add meaningful tests for critical flows, especially admin
    authorization and public visitor access.
-   Avoid unnecessary dependencies and premature abstractions.

## 11. Required completion report

At the end of each task, report: 1. What changed. 2. Files created or
modified. 3. Commands/tests run and their actual results. 4. Known
limitations or TODOs. 5. Whether the current roadmap phase meets its
completion criteria. 6. The next proposed step (do not start it without
approval).
