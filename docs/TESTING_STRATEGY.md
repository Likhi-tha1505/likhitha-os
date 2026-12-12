# LIKHITHA.OS --- Testing Strategy

## 1. Purpose

Verify that LIKHITHA.OS is correct, secure, accessible, responsive,
performant and reliable. A phase is not complete merely because the page
renders.

## 2. Testing levels

1.  **Static checks:** TypeScript, linting, formatting and build.
2.  **Unit tests:** utilities, state transitions, validation and content
    helpers.
3.  **Component tests:** navigation, windows, dialogs, planet controls
    and fallback states.
4.  **API/integration tests:** routes, database operations,
    authentication and authorization.
5.  **End-to-end tests:** complete visitor and admin journeys.
6.  **Manual visual checks:** desktop, tablet, mobile, 3D presentation
    and reduced-motion mode.
7.  **Performance checks:** loading, asset size, frame rate and network
    behaviour.

Exact test libraries and scripts must be recorded in
`TECHNICAL_DECISIONS.md` after selection.

## 3. Critical acceptance scenarios

### Public visitor

-   A first-time visitor can open the site without creating an account
    or entering an email.
-   Landing page, galaxy navigation and essential portfolio content are
    accessible.
-   Projects, skills, achievements, education, contact and resume are
    reachable directly.
-   Recruiter Quest is optional and does not block information.
-   Refreshing a public page does not unexpectedly require
    authentication.
-   No personal visitor information is collected by default.

### Admin

-   Admin route initiates the configured identity flow only when
    requested.
-   Valid identity with an allowlisted verified email can access admin
    functions.
-   A valid but non-allowlisted email is denied admin access.
-   Invalid, expired or tampered identity tokens are rejected.
-   Direct API requests without a valid authorized session are rejected.
-   Client-side role/email manipulation does not grant access.
-   Logout invalidates the session.
-   Draft/publish and content CRUD operations behave as specified.

### 3D and character

-   Galaxy and planets load on supported devices.
-   Character model loads from the deployed public asset URL.
-   Missing/failed model load shows a static fallback and does not break
    navigation.
-   Animation and interaction states do not conflict.
-   Reduced-motion mode limits or disables nonessential movement.
-   Mobile devices receive an appropriate quality level.

### LIKHI Bot

-   API key is never exposed in frontend bundles or network responses.
-   Assistant answers are grounded in approved portfolio content.
-   Missing information is not fabricated.
-   Service errors/timeouts produce a useful fallback.

## 4. Responsive and accessibility checks

-   Test representative desktop, tablet and mobile viewport sizes.
-   Verify keyboard access, visible focus, semantic headings and labels.
-   Check text contrast and readable font sizes.
-   Check reduced-motion preference.
-   Ensure essential content remains available if WebGL is unsupported
    or disabled.
-   Ensure dialogs/windows have sensible focus behaviour and can be
    closed by keyboard.

## 5. Performance checks

-   Measure initial page load and largest assets.
-   Lazy-load optional 3D models and noncritical media.
-   Compress textures and images; use suitable formats.
-   Avoid loading all planet/project media at initial startup.
-   Check for memory leaks and excessive animation loops.
-   Target smooth interaction on typical devices; record actual measured
    frame rates rather than claiming a universal FPS guarantee.

## 6. Test data and privacy

-   Use synthetic test accounts and non-production data.
-   Never put real credentials, private tokens or personal information
    in test fixtures.
-   Keep admin email values in secure environment configuration.
-   Do not use real visitor data for tests.

## 7. Phase exit criteria

A roadmap phase can be marked complete only when: - Its stated
deliverables exist. - Acceptance criteria are verified. - Relevant
automated checks pass. - Manual checks are recorded where automation is
unsuitable. - Known issues are documented. - Documentation is updated. -
The owner approves moving to the next phase.

## 8. Test report template

-   Phase / feature:
-   Environment:
-   Commit:
-   Commands executed:
-   Automated test result:
-   Manual scenarios:
-   Accessibility result:
-   Performance observations:
-   Bugs / limitations:
-   Pass / fail:
-   Owner approval:
