# LIKHITHA.OS --- Technical Decisions

**Status:** Phase 1 baseline accepted for implementation; external hosting,
database hosting, credentials and owner-approved content remain unresolved.

## 1. Decision principles

Choose technologies that support a polished interactive portfolio while
remaining maintainable for a student developer. Prefer a small, coherent
stack over multiple overlapping libraries. Record changes here with
date, rationale, impact and migration notes.

## 2. Proposed decisions

  -----------------------------------------------------------------------
  Area                    Proposed choice         Status / notes
  ----------------------- ----------------------- -----------------------
  Frontend                React + TypeScript      Proposed; confirm
                                                  versions

  Build tooling           Vite                    Proposed; confirm

  3D rendering            Three.js with React     Proposed
                          Three Fiber             

  3D helpers              Drei, only where useful Proposed; dependency
                                                  approval

  Styling                 CSS or Tailwind CSS     Choose one primary
                                                  approach before Phase 3

  Motion                  GSAP for complex        Proposed
                          sequences; CSS          
                          transitions for simple  
                          UI                      

  Backend                 Node.js + Express       Proposed

  Language                TypeScript across       Proposed
                          frontend/backend where  
                          practical               

  Database                PostgreSQL              Proposed

  ORM                     Prisma                  Proposed

  Admin identity          Google Identity         Proposed; backend token
                          Services / OAuth        validation required

  AI assistant            OpenAI API via backend  Proposed; key must
                          service                 remain server-side

  3D asset format         GLB/glTF                Preferred

  Static images           WebP/PNG/SVG as         Proposed
                          appropriate             

  Version control         Git + GitHub            Selected direction

  Hosting                 To be selected          Compare cost, build
                                                  support, backend and
                                                  database compatibility

  Object storage/CDN      To be selected if asset Measure before deciding
                          size or traffic         
                          requires it             

  Testing                 Unit/component +        Exact tools to be
                          API/integration +       selected
                          end-to-end tests        

  Package manager         To be selected          Use one consistently;
                                                  commit lockfile
  -----------------------------------------------------------------------

## 2.1 Phase 1 accepted baseline

- **Package manager:** npm, with a committed lockfile.
- **Frontend styling:** plain CSS with centralized design tokens and reusable
  component styles; Tailwind CSS is not selected.
- **Frontend testing:** Vitest with React Testing Library.
- **End-to-end testing:** Playwright.
- **Backend testing:** Vitest or Node test runner, selected during backend
  initialization based on compatibility.
- **Motion:** CSS transitions for interface motion and GSAP only if a complex
  sequence requires it.
- **Hosting:** unresolved until deployment planning in Phase 16.
- **Database hosting:** unresolved until deployment planning in Phase 16.
- **Media storage:** project-relative public assets for initial development;
  object storage is deferred unless asset size or traffic requires it.
- **Package versions:** exact package versions will be recorded in lockfiles
  and dependency manifests during Phase 2 initialization.
- **Blender:** no Blender executable is available in the current development
  environment; installation is required before character generation.
- **Phase 3 styling:** plain CSS with centralized custom-property design
  tokens is the accepted primary styling approach.
- **Typography:** `Space Grotesk` for headings, `Inter` for body text,
  `Orbitron` for selected labels, and `JetBrains Mono` for metadata.
- **Component primitives:** typed React components for buttons, cards,
  section headers, notifications, loading indicators, modal dialogs and form
  controls.
- **Phase 5 3D foundation:** Three.js with React Three Fiber and Drei is used
  for the lazy-loaded galaxy scene. The initial implementation uses
  instanced/point-based starfield geometry and no external textures.
- **Phase 6 planet identity:** each planet uses a stable `*-planet` DOM
  identifier, unique surface geometry/accent, cursor-aware eyes, occasional
  blinking, hover scaling/glow, and selection emphasis.
- **Phase 7 character:** an interim procedural GLB and static fallback are
  integrated with movement and interaction controls. A full Blender rig and
  owner-approved facial likeness remain pending external Blender/runtime
  verification.
- **Phase 8 dialogue:** contextual messages are stored in a typed dialogue
  module, loading dots precede a short typing effect, skip/close controls are
  available, visited planets are retained in session storage, and message
  content is limited to verified portfolio inventory.
- **Phase 9 desktop:** the dock and floating window manager support open,
  close, minimize, maximize/restore, focus stacking and mobile full-screen
  panels. Planet selection maps to ProjectVerse, Skill Lab, and the available
  overview modules without claiming later portfolio content is complete.
- **Phase 10 portfolio:** portfolio sections use structured data in
  `frontend/src/data/portfolio.ts`. Only verified profile facts are presented
  as facts; project status, achievements, links and metrics remain
  TODO/concept/prototype until owner verification.
- **Phase 12 admin authentication:** Google ID-token verification is performed
  only on the backend; administrator sessions use HTTP-only cookies and
  production-secure settings. Mutating admin actions require a double-submit
  CSRF token. Real Google client and allowlist values remain private
  owner configuration.
- **Phase 13 LIKHI Bot:** the assistant name is LIKHI Bot. The public backend
  chat endpoint uses approved structured portfolio knowledge, optional OpenAI
  responses, and a grounded local fallback. The OpenAI key remains server-only.
- **Administrator allowlist audit:** the approved project specification and
  existing implementation use
  `sailikhithadonkina.1505@gmail.com` and
  `donkinasailikhitha.1505@gmail.com`. The later shorthand
  `sailithadonkina.1505@gmail.com` and
  `donkinasailikhitha@gmail.com` are not silently substituted.
- **Phase 14 preferences:** Recruiter Quest progress and UI preferences use
  local/session storage only. No visitor account or personal information is
  collected.
- **Phase 15 validation:** 3D quality settings affect renderer pixel ratio,
  reduced motion is honored in the galaxy and UI, and release evidence is
  recorded in `docs/RELEASE_VALIDATION.md`.

## 3. Architecture decisions

-   Keep public portfolio browsing independent of authentication.
-   Keep admin authentication and authorization on the backend.
-   Keep AI API credentials and privileged operations server-side.
-   Separate portfolio content from presentation components so content
    can be updated consistently.
-   Load 3D assets lazily where possible and provide static fallbacks.
-   Use responsive layouts and accessible alternatives for all essential
    information.

## 4. Security decisions

-   No email passwords are stored.
-   Admin access uses verified Google identity and a server-side email
    allowlist.
-   Never rely on frontend-only checks for access control.
-   Use secure, HTTP-only cookies for sessions where applicable, with
    Secure and SameSite settings in production.
-   Apply CSRF protection where cookie-based state-changing requests
    require it.
-   Rate-limit authentication and sensitive endpoints.
-   Keep secrets out of Git and browser bundles.

## 5. Decisions requiring owner confirmation

-   Exact frontend/backend package versions.
-   Tailwind CSS versus plain CSS/CSS modules.
-   Monorepo layout and package manager.
-   Hosting provider and production domain.
-   PostgreSQL hosting provider.
-   Media/object storage provider, if needed.
-   Exact admin email allowlist (supply privately through secure
    configuration, not public source files).
-   Whether audio is enabled by default (recommended: off until user
    opts in).
-   Analytics policy (recommended: no personal-data tracking by
    default).

## 6. Decision log

  ------------------------------------------------------------------------
  Date              Decision           Rationale         Status
  ----------------- ------------------ ----------------- -----------------
  2026-12-09        Use                Assets must be    Accepted
                    project-relative   available after   direction
                    public asset paths deployment, not   
                    for character and  only on the       
                    portfolio media    developer's       
                                       computer          

  2026-12-09        Public visitors do Privacy and       Required
                    not need accounts  frictionless      
                                       recruiter access  

  2026-12-09        Admin allowlist is Prevent           Required
                    checked on the     client-side       
                    backend            privilege         
                                       escalation        
  ------------------------------------------------------------------------

## 7. Change template

For every significant change, add: - **Date:** - **Decision:** -
**Status:** proposed / accepted / superseded - **Context:** -
**Alternatives considered:** - **Rationale:** - **Consequences /
migration:**
