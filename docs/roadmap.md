# LIKHITHA.OS
## COMPLETE DEVELOPMENT ROADMAP
### 16-Phase Implementation Plan

**Project:** LIKHITHA.OS – Interactive 3D Personal Portfolio  
**Document Type:** Development Roadmap and Implementation Plan  
**Version:** 1.0  
**Development Approach:** Phased, Modular, Iterative Development  
**Status:** Proposed Development Plan

---

# 1. Introduction

This document defines the complete development roadmap for LIKHITHA.OS.

The project will be implemented in 16 sequential phases. Each phase focuses on a specific part of the application and must be completed, tested, and validated before moving to the next dependent phase.

The purpose of this roadmap is to:

- Avoid implementing multiple complex features simultaneously.
- Maintain a consistent application architecture.
- Prevent unnecessary code modifications.
- Reduce repeated development instructions.
- Ensure that every feature is implemented systematically.
- Make debugging and testing easier.
- Maintain consistency between the SRS, SAD, PDR, and Project Proposal.

The development must begin from a clean project setup. Existing implementations, if any, must not be assumed to be complete.

# 2. Overall Development Phases

| Phase | Name | Primary Outcome |
|---|---|---|
| 01 | Requirement Analysis and Technical Planning | Finalized development blueprint |
| 02 | Project Initialization and Foundation | Working frontend and backend structure |
| 03 | Design System and UI Foundation | Complete reusable visual system |
| 04 | Landing Page and Entry Experience | Functional welcome interface |
| 05 | 3D Galaxy Environment | Interactive galaxy scene |
| 06 | Living Planets and Planet Interaction | Fully interactive planets |
| 07 | Mini Likhitha Character System | Personalized astronaut guide |
| 08 | Character Dialogue and Animation System | Context-aware character interactions |
| 09 | Desktop OS Interface and Navigation | Floating windows and dock |
| 10 | Portfolio Modules and Content Integration | Complete portfolio information system |
| 11 | Backend, Database and API Development | Dynamic content infrastructure |
| 12 | Admin Authentication and Control Center | Secure administrator dashboard |
| 13 | LIKHI Bot AI Assistant | AI-powered portfolio assistant |
| 14 | Recruiter Quest and Settings | Optional interactive experiences |
| 15 | Integration, Testing and Optimization | Stable and optimized application |
| 16 | Deployment, Documentation and Final Delivery | Production-ready website |

---

# 3. Detailed Phase-Wise Implementation

# PHASE 01 – Requirement Analysis and Technical Planning

**Objective:** Understand the complete project and establish a clear technical implementation plan before writing application code.

## Tasks

### 1.1 Analyse Project Documentation

Read and understand all four project documents:

- Software Requirements Specification (SRS).
- Software Architecture Design (SAD).
- Project Design Report (PDR).
- Project Proposal.

Identify every functional and non-functional requirement.

Extract:
- Required website modules.
- User interactions.
- UI and animation requirements.
- Admin functionality.
- Database requirements.
- API requirements.
- Authentication requirements.
- AI integration requirements.
- Performance and security requirements.

### 1.2 Finalize the Technology Stack

Confirm the technologies that will be used.

Proposed stack:

- Frontend: React.js.
- Language: TypeScript.
- 3D: Three.js and React Three Fiber.
- Styling: CSS or Tailwind CSS.
- Animation: GSAP and appropriate 3D animation tools.
- Backend: Node.js.
- API framework: Express.js.
- Database: PostgreSQL.
- ORM: Prisma.
- Authentication: Google Identity Services / OAuth.
- AI: OpenAI API.
- Media storage: Cloud object storage.
- Version control: Git and GitHub.

The final stack must be consistent throughout the project.

### 1.3 Define Application Architecture

Establish the separation between:

- Frontend application.
- 3D rendering layer.
- UI and window management layer.
- Backend API.
- Authentication services.
- Database.
- Media storage.
- AI services.

### 1.4 Define Application Folder Structure

Plan separate directories for:

- Components.
- Pages.
- Layouts.
- 3D models.
- 3D scenes.
- Animations.
- Hooks.
- Context and state management.
- Services.
- API utilities.
- Backend routes.
- Controllers.
- Middleware.
- Database models.
- Configuration.
- Assets.
- Tests.

### 1.5 Define Feature Dependencies

Identify which modules depend on other modules.

For example:

- Planet selection depends on the 3D galaxy.
- Floating windows depend on the desktop window manager.
- Character dialogue depends on application state.
- Admin content management depends on the backend and database.
- LIKI.bot depends on verified portfolio content.
- Recruiter Quest depends on portfolio navigation events.

## Expected Deliverables

- Finalized technology stack.
- Architecture blueprint.
- Folder structure.
- Feature dependency map.
- Development checklist.
- Technical implementation decisions.

## Phase Completion Criteria

- All four documents have been analysed.
- No major functional requirement remains unidentified.
- Technology choices are finalized.
- Folder structure and architecture are approved.
- Development sequence is established.

**Do not begin major feature development until this phase is completed.**

---

# PHASE 02 – Project Initialization and Foundation

**Objective:** Create the complete development environment and establish a stable frontend and backend foundation.

## Tasks

### 2.1 Initialize the Project

Create the project repository and initialize the frontend and backend.

Set up:
- Package management.
- TypeScript configuration.
- Development scripts.
- Build scripts.
- Linting and formatting.
- Git repository.
- `.gitignore`.

### 2.2 Create the Folder Structure

Establish the planned modular directory structure.

Maintain separation between frontend and backend code.

Avoid placing the entire application inside one large component or file.

### 2.3 Configure Environment Variables

Create appropriate environment configuration files.

Example:

- `.env.example`
- Frontend environment configuration.
- Backend environment configuration.

Prepare placeholders for:
- Database connection.
- Google OAuth client configuration.
- Admin email allowlist.
- OpenAI API key.
- Media storage credentials.
- Session secrets.

Never commit real secrets to GitHub.

### 2.4 Establish Frontend Foundation

Implement:
- Application entry point.
- Main routing.
- Global styles.
- Error boundaries.
- Loading screen foundation.
- Responsive layout foundation.

### 2.5 Establish Backend Foundation

Implement:
- Express application.
- Server entry point.
- Middleware registration.
- API routing structure.
- Centralized error handling.
- Request validation foundation.
- Health-check endpoint.

### 2.6 Establish Development Workflow

Configure:
- Frontend development server.
- Backend development server.
- Concurrent development workflow.
- Git branches or a suitable commit strategy.
- Development documentation.

## Expected Deliverables

- Working React application.
- Working Node.js backend.
- Clean folder structure.
- Environment configuration templates.
- GitHub repository.
- Basic frontend-backend connectivity.

## Phase Completion Criteria

- Frontend starts successfully.
- Backend starts successfully.
- Health-check endpoint responds correctly.
- Environment variables are loaded correctly.
- No secret credentials are exposed.
- Code structure is modular and maintainable.

---

# PHASE 03 – Design System and UI Foundation

**Objective:** Establish the complete visual identity of LIKHITHA.OS before implementing the major interfaces.

## Tasks

### 3.1 Establish the Cosmic Purple Theme

Implement the agreed visual palette.

| Color | Hex Code | Usage |
|---|---|---|
| Midnight Navy | #080817 | Main background |
| Deep Space Blue | #10102B | Secondary surfaces |
| Cosmic Purple | #5426A8 | Primary theme |
| Electric Violet | #8B5CF6 | Highlights |
| Lavender | #C4B5FD | Accent elements |
| Electric Blue | #60A5FA | Interactive accents |
| Soft White | #F5F3FF | Primary text |
| Muted Lavender | #A7A0C2 | Secondary text |

### 3.2 Establish Typography

Use a consistent typography system.

- Space Grotesk – headings.
- Inter – body text.
- Orbitron – selected futuristic labels.
- JetBrains Mono – technical information and metadata.

### 3.3 Develop Reusable Components

Create reusable components for:

- Buttons.
- Navigation controls.
- Cards.
- Modals.
- Tooltips.
- Loading indicators.
- Notifications.
- Dialogues.
- Section headers.
- Icons.
- Form elements.

### 3.4 Establish Visual Effects

Implement reusable visual effects:

- Glow effects.
- Gradients.
- Glass-like surfaces.
- Subtle borders.
- Background particles.
- Smooth transitions.
- Hover feedback.
- Focus states.

### 3.5 Define Responsive Design Rules

Create layout rules for:
- Desktop.
- Laptop.
- Tablet.
- Mobile.

### 3.6 Establish Accessibility Rules

Implement:
- Keyboard focus indicators.
- Readable contrast.
- Reduced-motion support.
- Accessible component labels.
- Responsive text sizing.

## Expected Deliverables

- Complete design token system.
- Reusable component library.
- Global styling.
- Responsive layout rules.
- Accessibility foundation.

## Phase Completion Criteria

- All reusable components follow the same design language.
- Cosmic Purple theme is consistent.
- Typography and spacing are standardized.
- Components work across screen sizes.
- No major visual inconsistency exists.

---

# PHASE 04 – Landing Page and Entry Experience

**Objective:** Develop the first screen visitors encounter when opening LIKHITHA.OS.

## Tasks

### 4.1 Create the Welcome Screen

Include:
- LIKHITHA.OS logo or wordmark.
- Project tagline.
- Professional photograph.
- Name and academic introduction.
- Short introduction.
- Enter My Universe button.
- Direct Resume button.

### 4.2 Implement Visual Presentation

Create:
- Cosmic background.
- Subtle animated stars.
- Atmospheric lighting.
- Background depth.
- Smooth entrance effects.

### 4.3 Implement Navigation

The Enter My Universe button must transition visitors into the galaxy dashboard.

The resume button must open the resume directly.

### 4.4 Implement Loading Experience

Create an appropriate initial loading state.

Ensure that the landing screen does not remain blocked indefinitely if a 3D asset fails.

### 4.5 Implement Responsive Behaviour

On mobile:
- Adjust photograph size.
- Simplify background effects.
- Keep text readable.
- Maintain direct resume access.
- Provide an accessible entry button.

## Expected Deliverables

- Fully functional landing page.
- Professional visual presentation.
- Working navigation.
- Resume access.
- Responsive landing layout.

## Phase Completion Criteria

- Landing page loads correctly.
- Buttons perform their intended actions.
- Transition into the galaxy works.
- Resume access works independently.
- Mobile and desktop layouts are usable.

---

# PHASE 05 – 3D Galaxy Environment

**Objective:** Build the central interactive 3D environment of LIKHITHA.OS.

## Tasks

### 5.1 Set Up the 3D Environment

Use React Three Fiber and Three.js.

Implement:
- Canvas.
- Camera.
- Lighting.
- Scene background.
- Rendering configuration.
- Basic environment controls.

### 5.2 Create the Galaxy

Develop a galaxy containing:
- Central star.
- Multiple orbital paths.
- Stars.
- Nebula-like effects.
- Particle systems.
- Background depth.

### 5.3 Create the Central Star

The central star represents the portfolio owner.

Implement:
- Glowing surface.
- Atmospheric halo.
- Subtle rotation.
- Particle effects.
- Appropriate lighting.

### 5.4 Implement Planetary Orbits

Create orbit paths for the portfolio planets.

Implement:
- Planet positioning.
- Orbital movement.
- Rotation.
- Smooth animation.
- Appropriate spacing.

### 5.5 Implement Camera Controls

The camera should support:
- Initial galaxy view.
- Smooth zoom.
- Controlled movement.
- Planet-focused view.
- Smooth transitions between positions.

### 5.6 Implement Rendering Optimization

Use:
- Instanced rendering where suitable.
- Optimized geometries.
- Efficient materials.
- Texture compression.
- Controlled particle counts.

## Expected Deliverables

- Complete galaxy scene.
- Central star.
- Orbital system.
- Planet placeholders.
- Camera movement.
- Background effects.

## Phase Completion Criteria

- Galaxy renders correctly.
- Planet positions remain stable.
- Camera transitions work smoothly.
- Scene does not produce major rendering errors.
- Performance is acceptable on the target desktop device.

---

# PHASE 06 – Living Planets and Planet Interaction

**Objective:** Transform the galaxy planets into interactive characters with subtle expressions.

## Tasks

### 6.1 Create Planet Models

Develop individual planet models for:

- About.
- Skills.
- Projects.
- Achievements.
- Education.
- Contact.

Each planet should have:
- Unique surface design.
- Individual silhouette or appearance.
- Appropriate material.
- Distinct visual identity.
- Consistent Cosmic Purple art direction.

### 6.2 Implement Facial Expressions

Add subtle character-like facial elements.

Features may include:
- Eyes.
- Natural blinking.
- Eye movement.
- Minimal facial details.
- Optional subtle mouth expressions.

Avoid childish proportions and exaggerated cartoon features.

### 6.3 Implement Idle Animations

Each planet should have:
- Slow rotation.
- Gentle floating.
- Occasional blinking.
- Natural eye movement.

### 6.4 Implement Hover Interaction

When the pointer approaches a planet:
- Eyes subtly follow the pointer.
- Planet receives a gentle highlight.
- Glow intensity increases.
- Appropriate visual feedback appears.

### 6.5 Implement Click Interaction

When a planet is selected:
- Trigger selection animation.
- Make the planet focus toward the visitor.
- Activate atmospheric glow.
- Trigger the appropriate camera transition.
- Notify the application navigation system.

### 6.6 Implement Planet Identification

Each planet must have a unique identifier.

Example:

- `about-planet`
- `skills-planet`
- `projects-planet`
- `achievements-planet`
- `education-planet`
- `contact-planet`

The identifier will be used by navigation, character dialogue, and the window management system.

## Expected Deliverables

- Six individual planet models.
- Planet animations.
- Hover interactions.
- Click interactions.
- Planet selection system.

## Phase Completion Criteria

- Every planet has a unique appearance.
- All planets respond to interactions.
- Animations are smooth.
- Planet selection identifies the correct module.
- Visual style remains professional and consistent.

---

# PHASE 07 – Mini Likhitha Character System

**Objective:** Develop the personalized astronaut character who guides visitors through the portfolio.

## Tasks

### 7.1 Create the Character Model

Create a personalized low-poly 3D astronaut character based on the approved reference photograph.

The character should preserve:
- Recognizable facial appearance.
- Hairstyle.
- Complexion.
- General facial proportions.
- Consistent identity.

The astronaut suit should follow the Cosmic Purple palette.

### 7.2 Develop Character Rigging

Prepare the model for animation.

Include:
- Head movement.
- Arm movement.
- Hand gestures.
- Body movement.
- Leg movement.
- Suitable skeletal rigging.

### 7.3 Implement Character Animations

Create separate animations for:

1. Idle floating.
2. Waving.
3. Pointing.
4. Thinking.
5. Explaining.
6. Flying.
7. Portal entry.
8. Celebrating.
9. Returning.

### 7.4 Implement Character Movement

The character should:
- Float around the galaxy.
- Turn toward selected planets.
- Point toward relevant planets.
- Fly along curved paths.
- Leave a subtle particle trail.
- Enter a portal during transitions.
- Return to the galaxy when appropriate.

### 7.5 Implement Camera Coordination

Coordinate character movement with the 3D camera.

The camera should smoothly follow the character during selected travel animations without making navigation uncomfortable.

### 7.6 Implement Character Interaction

When visitors click the character, display a small interaction menu.

Example options:

- Show me your projects.
- Tell me about yourself.
- Let's explore your skills.
- I want to complete a mission.

Each option should trigger the correct application action.

## Expected Deliverables

- Personalized astronaut model.
- Rigged character.
- Nine animation states.
- Character movement controller.
- Interaction menu.
- Camera coordination.

## Phase Completion Criteria

- Character model loads correctly.
- Required animations play independently.
- Character responds to planet selections.
- Movement and camera transitions work.
- Character appearance remains consistent.

---

# PHASE 08 – Character Dialogue and Animation System

**Objective:** Implement a reusable contextual dialogue system that connects Mini Likhitha with the application.

## Tasks

### 8.1 Develop Speech Bubble Interface

Create speech bubbles as 2D interface elements anchored to the character's position.

They should include:
- Rounded corners.
- Translucent dark background.
- Lavender accents.
- Small directional pointer.
- Smooth appearance and disappearance.
- Responsive positioning.

### 8.2 Implement Three-Dot Loading Animation

When a new dialogue is triggered:

1. Display three animated dots.
2. Keep the message hidden during the loading state.
3. Remove the dots.
4. Display the actual message with a subtle typing effect.
5. Stop the animation when the message is complete or skipped.

The loading state should be short and must not unnecessarily delay navigation.

### 8.3 Implement Context-Aware Dialogue

Dialogue should depend on:
- Selected planet.
- Current application module.
- Current project.
- Visitor action.
- Navigation state.
- Session exploration progress.

Examples:

**About Planet:**

"Welcome! Let's start with a little introduction."

**Skills Planet:**

"Here are the technologies and tools I'm learning and working with."

**Project Planet:**

"Want to see what I've been building?"

### 8.4 Implement Character State Management

Use a structured state machine.

Proposed states:

- IDLE.
- PLANET_SELECTED.
- TRAVELLING.
- INTRODUCTION.
- EXPLORING.
- THINKING.
- EXPLAINING.
- MILESTONE_REACHED.
- CELEBRATING.
- RETURNING.
- SKIPPED.

### 8.5 Implement Dialogue Controls

Visitors should be able to:
- Skip the introduction.
- Skip the current explanation.
- View full details immediately.
- Close the speech bubble.
- Continue exploring without the character.

### 8.6 Implement Session Exploration Memory

Maintain lightweight session-level state to track which sections have already been explored.

When a visitor returns to an explored section, avoid repeating the same introduction unnecessarily.

Example:

"You're back! Want to explore another part?"

### 8.7 Implement Contextual Suggestions

Display suggestions only at meaningful moments.

Examples:

- After exploring a project, suggest another related project.
- After exploring skills, point toward relevant projects.
- After viewing achievements, suggest the education section.
- After completing a quest, celebrate the achievement.

## Expected Deliverables

- Speech bubble system.
- Three-dot loading animation.
- Typing effect.
- Contextual dialogue engine.
- Character state machine.
- Session-level exploration state.
- Skip and direct-navigation controls.

## Phase Completion Criteria

- Dialogue matches the selected module.
- No unrelated messages appear.
- Character animations match dialogue states.
- Visitors can skip all guided interactions.
- Repeated introductions are appropriately controlled.

---

# PHASE 09 – Desktop OS Interface and Navigation

**Objective:** Implement the operating-system-style interface that makes LIKHITHA.OS function like a personalized digital desktop.

## Tasks

### 9.1 Develop the Desktop Layout

Create:
- Main desktop environment.
- Application dock.
- Floating windows.
- Background environment.
- Window controls.

### 9.2 Develop the Application Dock

The dock should provide access to:

- Home.
- Apps.
- Projects.
- Skills.
- LIKI.bot.
- Recruiter Quest.
- Settings.
- Resume.

### 9.3 Implement Floating Windows

Each application should open inside a floating window.

Implement:
- Window title.
- Window header.
- Close button.
- Minimize button.
- Maximize button.
- Restore button.
- Content area.

### 9.4 Implement Window Dragging

Allow visitors to move windows using their title bars.

Ensure that dragging does not accidentally trigger text selection or interfere with interactive elements.

### 9.5 Implement Window Management

Implement:
- Window stacking.
- Focus management.
- Active window highlighting.
- Minimized window state.
- Maximized window state.
- Restore to previous position.
- Closing and reopening.

### 9.6 Implement Navigation Integration

Connect planet selection to the window manager.

Example:

Selecting the Projects Planet should open the ProjectVerse application.

Selecting the Skills Planet should open the Skill Lab application.

Dock shortcuts should open the same modules without requiring galaxy interaction.

### 9.7 Implement Mobile Behaviour

On mobile devices:
- Replace desktop-style dragging with touch-friendly navigation.
- Use full-screen or nearly full-screen application panels.
- Provide accessible back and close controls.
- Keep essential navigation available.

## Expected Deliverables

- Desktop environment.
- Application dock.
- Floating window manager.
- Drag and resize behaviour where appropriate.
- Navigation integration.
- Responsive mobile navigation.

## Phase Completion Criteria

- All dock applications open correctly.
- Window controls work independently.
- Window focus is managed correctly.
- Planet and dock navigation lead to the same modules.
- Mobile navigation remains usable.

---

# PHASE 10 – Portfolio Modules and Content Integration

**Objective:** Develop all portfolio sections and populate them with accurate professional information.

## Tasks

### 10.1 About Me

Include:
- Professional photograph.
- Name.
- Academic background.
- Introduction.
- Interests.
- Learning journey.
- Career goals.

### 10.2 Skill Lab

Organize skills into:

- Programming.
- Web development.
- AI and machine learning.
- Data analytics.
- Tools and technologies.
- Core computer science concepts.

Each skill should have:
- Name.
- Category.
- Description.
- Proficiency description, if appropriate.
- Related projects or evidence.

Do not use arbitrary skill percentages without a defensible measurement method.

### 10.3 ProjectVerse

Create project detail pages or windows.

Each project should support:

- Project title.
- Short description.
- Problem statement.
- Proposed solution.
- Technology stack.
- Architecture.
- Features.
- Implementation details.
- Challenges.
- Results or current progress.
- Screenshots.
- Demo link.
- GitHub repository link.

Represent project status accurately as completed, in progress, prototype, or concept.

### 10.4 Achievement Vault

Include:
- Hackathons.
- Internship experience.
- Awards.
- Milestones.
- Volunteering.
- Other verified accomplishments.

### 10.5 Education Module

Include:
- Institution.
- Degree.
- Specialization.
- Academic timeline.
- Relevant academic activities.

### 10.6 Contact Station

Include:
- Professional email.
- GitHub.
- LinkedIn.
- Resume.
- Other approved professional links.

Do not expose private personal information.

### 10.7 Resume Module

Implement:
- Resume preview.
- Download option.
- Direct access.
- Appropriate mobile behaviour.

### 10.8 Content Integration

Populate each module with verified content.

Use structured data rather than hardcoding information across multiple unrelated components.

## Expected Deliverables

- Complete portfolio modules.
- Project detail layouts.
- Skills presentation.
- Achievement presentation.
- Education section.
- Contact section.
- Resume functionality.
- Verified initial portfolio content.

## Phase Completion Criteria

- All portfolio sections are implemented.
- Navigation works across all modules.
- Content is accurate.
- Links and resume access work.
- No placeholder information remains in the production content.

---

# PHASE 11 – Backend, Database and API Development

**Objective:** Develop the backend infrastructure required for dynamic portfolio content and administrative operations.

## Tasks

### 11.1 Configure Database

Set up PostgreSQL and connect it to the backend.

Use Prisma or the selected ORM to manage database models and migrations.

### 11.2 Design Database Models

Create appropriate models for:

- Admin users.
- Projects.
- Skills.
- Achievements.
- Education.
- Profile information.
- Contact links.
- Media assets.
- Content drafts.
- Published content.
- Administrative activity logs.

The exact schema should be finalized after reviewing the SRS and SAD.

### 11.3 Implement Backend API Structure

Create modular API routes and controllers.

Example:

- `/api/profile`
- `/api/projects`
- `/api/skills`
- `/api/achievements`
- `/api/education`
- `/api/contact`
- `/api/media`
- `/api/admin`

### 11.4 Implement Public APIs

Public endpoints should retrieve only the information required by the public portfolio.

They must return published content only.

### 11.5 Implement Admin APIs

Create protected endpoints for:
- Creating content.
- Reading administrative content.
- Updating content.
- Deleting content.
- Publishing content.
- Unpublishing content.
- Uploading media.

### 11.6 Implement Validation

Validate:
- Required fields.
- Data types.
- URLs.
- Text lengths.
- Image formats.
- File sizes.
- Content status.

### 11.7 Implement Media Storage

Configure media upload and storage.

Support:
- Profile photographs.
- Project images.
- Screenshots.
- Achievement images.
- Other approved media.

Use a storage service rather than relying on temporary local server storage for production uploads.

### 11.8 Implement Error Handling

Create consistent API responses.

Handle:
- Database connection failures.
- Invalid requests.
- Missing content.
- Unauthorized requests.
- Upload errors.
- Server errors.

## Expected Deliverables

- PostgreSQL database.
- Database schema.
- ORM configuration.
- Backend APIs.
- Public content retrieval.
- Protected content management endpoints.
- Media storage integration.
- API validation and error handling.

## Phase Completion Criteria

- Database connects successfully.
- APIs return correct data.
- Published content is publicly accessible.
- Draft content is not exposed publicly.
- Invalid requests are rejected.
- Media uploads work correctly.

---

# PHASE 12 – Admin Authentication and Control Center

**Objective:** Develop the secure administrative environment for managing the website.

This phase is especially important because ordinary visitors must never be forced to log in or provide personal information.

## Tasks

### 12.1 Implement Admin Route

Create a dedicated administrative route:

`/admin`

The public website must not require authentication.

### 12.2 Implement Google Identity Verification

When someone opens the admin route:

- Display the administrator access interface.
- Allow Google identity verification.
- Receive the identity token.
- Send it to the backend.
- Verify the token on the server.

### 12.3 Implement Email Allowlist

Configure administrator email addresses through server-side environment variables or secure configuration.

Example:

`ADMIN_EMAILS=admin1@example.com,admin2@example.com`

The actual addresses will be supplied by the project owner.

### 12.4 Implement Authorization

After token verification:

- Confirm the email is verified.
- Check whether the email exists in the allowlist.
- Grant access only to authorized administrators.
- Reject all other accounts.

Do not trust email addresses supplied directly by the frontend.

### 12.5 Implement Secure Sessions

Use:
- HTTP-only cookies.
- Secure cookies in production.
- SameSite cookie configuration.
- Session expiration.
- Logout functionality.
- Appropriate CSRF protection.
- Rate limiting.

### 12.6 Develop Admin Dashboard

Create a professional dashboard with:

- Overview.
- Project management.
- Skills management.
- Achievement management.
- Education management.
- Profile management.
- Contact management.
- Media library.
- Drafts.
- Published content.
- Activity logs.
- Account/logout controls.

### 12.7 Implement Project Management

Administrators should be able to:

- Add a project.
- Edit project details.
- Delete a project.
- Save as draft.
- Preview a project.
- Publish a project.
- Unpublish a project.
- Upload project images.
- Add GitHub and demo links.
- Change project status.

### 12.8 Implement Other Content Managers

Provide similar CRUD operations for skills, achievements, education, profile information, and contact links.

### 12.9 Implement Immediate Content Updates

When an administrator publishes content:

- Save the changes in the database.
- Refresh or invalidate relevant content caches.
- Update the public portfolio.
- Avoid requiring a frontend rebuild.

### 12.10 Implement Access Denied Experience

If an unauthorized account attempts to enter the admin dashboard:

- Deny administrative access.
- Display a clear message.
- Provide a return-to-portfolio option.
- Do not expose administrative data.

## Expected Deliverables

- Secure admin route.
- Google identity verification.
- Server-side email allowlist.
- Secure administrative sessions.
- Admin dashboard.
- Project CRUD.
- Other content management modules.
- Draft and publishing workflow.
- Access denied handling.
- Activity logging.

## Phase Completion Criteria

- Authorized administrators can access the dashboard.
- Unauthorized accounts cannot access it.
- Public visitors can browse without authentication.
- No Google account password is stored.
- Every protected API verifies administrative permissions.
- Admin changes appear on the public portfolio without rebuilding the frontend.

---

# PHASE 13 – LIKHI Bot AI Assistant

**Objective:** Implement an AI assistant that helps visitors understand the portfolio.

## Tasks

### 13.1 Develop Chat Interface

Create:
- Chat window.
- Message bubbles.
- Input field.
- Send button.
- Loading animation.
- Error messages.
- Conversation display.

### 13.2 Integrate OpenAI API

Configure the AI integration through the backend.

Never expose the OpenAI API key in frontend code.

### 13.3 Establish Portfolio Knowledge Source

Provide the assistant with verified portfolio information.

Include:
- Profile.
- Education.
- Skills.
- Projects.
- Achievements.
- Internship information.
- Contact links.

Initially, structured database content should be sufficient.

More advanced retrieval or RAG can be introduced if the knowledge base grows.

### 13.4 Implement Answer Grounding

The assistant must:
- Answer using available portfolio information.
- Avoid inventing achievements.
- Avoid claiming unverified experience.
- Distinguish completed projects from concepts.
- Provide relevant project references.
- Admit when information is unavailable.

### 13.5 Implement Contextual Integration

Allow LIKI.bot to open relevant portfolio modules.

For example:
- Asking about projects can open ProjectVerse.
- Asking about skills can open Skill Lab.
- Asking about achievements can open Achievement Vault.

### 13.6 Implement Security and Usage Controls

Include:
- Backend request validation.
- Rate limiting.
- Error handling.
- Reasonable message limits.
- Protection against misuse.

Do not require visitor accounts or personal information to use the assistant.

## Expected Deliverables

- Functional chat interface.
- Backend AI integration.
- Verified portfolio knowledge source.
- Context-aware navigation.
- Error handling.
- API security controls.

## Phase Completion Criteria

- LIKI.bot answers portfolio-related questions.
- Responses are grounded in verified information.
- API credentials remain server-side.
- Relevant navigation actions work.
- Visitors can use the assistant without registering.

---

# PHASE 14 – Recruiter Quest and Settings

**Objective:** Add optional engagement features and user-controlled application preferences.

## Tasks

### 14.1 Develop Recruiter Quest

Create a mission-based exploration system.

Example missions:

- Explore About Me.
- Visit Skill Lab.
- Explore one project.
- View achievements.
- Open resume.
- Visit professional profiles.

### 14.2 Implement Mission Tracking

Track actual application interactions.

Store progress locally or in session state without requiring a visitor account.

Do not award completion for actions that did not occur.

### 14.3 Implement Badges

Create achievement badges for completed missions.

Display:
- Mission title.
- Description.
- Completion status.
- Unlock animation.
- Progress indicator.

### 14.4 Implement Optional Quest Navigation

Visitors must be able to:
- Start a quest.
- Pause a quest.
- Skip a quest.
- Exit a quest.
- Browse normally without using the quest.

### 14.5 Develop Settings Module

Include settings for:
- Sound on/off.
- Reduced motion.
- 3D quality.
- Visual effects.
- Accessibility preferences.

### 14.6 Implement Preference Persistence

Save appropriate preferences locally.

Avoid collecting unnecessary visitor information.

## Expected Deliverables

- Recruiter Quest interface.
- Mission system.
- Progress tracking.
- Badge system.
- Settings interface.
- Local preference management.

## Phase Completion Criteria

- Missions accurately reflect visitor interactions.
- Badges unlock correctly.
- Quest remains optional.
- Settings work correctly.
- Preferences persist as intended.
- No visitor registration is required.

---

# PHASE 15 – Integration, Testing and Optimization

**Objective:** Integrate all application modules and ensure that the entire website works reliably.

## Tasks

### 15.1 Complete Module Integration

Connect:

- Landing page.
- Galaxy environment.
- Living planets.
- Mini Likhitha.
- Dialogue system.
- Desktop interface.
- Portfolio modules.
- Backend.
- Database.
- Admin dashboard.
- LIKI.bot.
- Recruiter Quest.
- Settings.

### 15.2 Perform Functional Testing

Verify that every feature performs its intended function.

### 15.3 Perform Integration Testing

Test:
- Frontend and backend communication.
- Database operations.
- Authentication.
- Content publishing.
- AI integration.
- Media uploads.
- Navigation state synchronization.

### 15.4 Perform Security Testing

Test:
- Unauthorized admin access.
- Invalid identity tokens.
- Expired sessions.
- Protected API endpoints.
- Input validation.
- File upload restrictions.
- Exposed secrets.
- Common web vulnerabilities.

### 15.5 Perform Responsive Testing

Test the application on:
- Desktop.
- Laptop.
- Tablet.
- Mobile.

### 15.6 Perform 3D Performance Optimization

Optimize:
- Geometry.
- Textures.
- Lighting.
- Shadows.
- Particles.
- Animation calculations.
- Camera transitions.
- Rendering quality.

### 15.7 Implement Failure Recovery

Provide fallbacks for:
- 3D loading failures.
- API failures.
- Database errors.
- AI service failures.
- Media loading errors.
- Authentication failures.

Important portfolio information must remain accessible even if optional 3D features fail.

### 15.8 Perform Accessibility Testing

Verify:
- Keyboard navigation.
- Reduced motion.
- Contrast.
- Focus states.
- Readable text.
- Accessible alternatives.

### 15.9 Fix Bugs and Regressions

Maintain a bug list and resolve issues systematically.

After fixing a bug, test related features to ensure that the correction does not break existing functionality.

## Expected Deliverables

- Integrated application.
- Test results.
- Bug reports.
- Performance improvements.
- Security validation.
- Responsive validation.
- Final release candidate.

## Phase Completion Criteria

- All major features work together.
- No critical or high-severity unresolved defects remain.
- Authentication and authorization tests pass.
- Application works on supported screen sizes.
- Performance is acceptable.
- Core portfolio information remains accessible during optional service failures.

---

# PHASE 16 – Deployment, Documentation and Final Delivery

**Objective:** Deploy the application and prepare it for actual public use.

## Tasks

### 16.1 Prepare Production Environment

Configure:
- Production frontend.
- Production backend.
- Production database.
- Media storage.
- Domain configuration.
- HTTPS.
- Production environment variables.

### 16.2 Configure Authentication for Production

Configure the correct Google OAuth client settings and authorized origins.

Verify that the backend continues to enforce the administrator allowlist.

### 16.3 Configure Database Deployment

- Apply production migrations.
- Verify database connectivity.
- Configure backups.
- Verify content persistence.

### 16.4 Deploy Frontend and Backend

Deploy the frontend and backend to suitable hosting platforms.

Verify that:
- Frontend communicates with backend.
- Database operations work.
- Media files load.
- AI integration works.
- Admin access works.

### 16.5 Configure Domain and HTTPS

Connect the domain if available.

Ensure HTTPS is enabled.

### 16.6 Perform Production Testing

Test:
- Public website access.
- Landing page.
- Galaxy loading.
- Planet interactions.
- Floating windows.
- Portfolio content.
- Resume access.
- Admin login.
- Content updates.
- LIKI.bot.
- Recruiter Quest.
- Mobile responsiveness.

### 16.7 Prepare Final Documentation

Prepare:
- Installation guide.
- Environment setup guide.
- API documentation.
- Database documentation.
- Admin usage guide.
- Deployment guide.
- Known limitations.
- Maintenance instructions.

### 16.8 Final Handover

Verify:
- Source code is committed.
- No secrets are committed.
- Production credentials are configured securely.
- Documentation is complete.
- Application is accessible.
- Admin access is tested.

## Expected Deliverables

- Deployed LIKHITHA.OS website.
- Production frontend and backend.
- Configured database.
- Working administrator access.
- Complete source code.
- Technical documentation.
- Final testing report.

## Phase Completion Criteria

- Website is publicly accessible.
- HTTPS is active.
- Admin functionality works securely.
- Database and media storage are operational.
- All major features have been validated.
- Documentation and source code are delivered.

---

# 4. Development Dependencies

The following dependency order should be maintained.

| Phase | Depends On |
|---|---|
| 01 | None |
| 02 | Phase 01 |
| 03 | Phase 02 |
| 04 | Phases 02 and 03 |
| 05 | Phases 02 and 03 |
| 06 | Phase 05 |
| 07 | Phases 02 and 05 |
| 08 | Phases 06 and 07 |
| 09 | Phases 03 and 04 |
| 10 | Phases 03 and 09 |
| 11 | Phase 02 |
| 12 | Phase 11 |
| 13 | Phases 10 and 11 |
| 14 | Phases 09 and 10 |
| 15 | Phases 04–14 |
| 16 | Phase 15 |

Some phases can be developed in parallel when their dependencies are satisfied. However, integration and testing must follow the defined sequence.

# 5. Development Rules

The following rules must be followed throughout the project.

## 5.1 Phase Completion Rule

Do not consider a phase complete merely because its interface has been created.

A phase is complete only when:
- Its functionality is implemented.
- Its expected output is available.
- Its requirements are tested.
- Critical errors are resolved.
- Its completion criteria are satisfied.

## 5.2 Code Quality Rule

- Use reusable components.
- Avoid unnecessary code duplication.
- Maintain TypeScript types.
- Use modular backend architecture.
- Keep frontend and backend responsibilities separate.
- Use meaningful naming conventions.
- Avoid oversized components.
- Remove unused code and dependencies.

## 5.3 Existing Feature Protection

Before modifying an existing component:
- Inspect its current implementation.
- Identify dependencies.
- Understand its purpose.
- Preserve working functionality.
- Test related features after changes.

Do not unnecessarily rewrite completed modules.

## 5.4 Documentation Synchronization

When a major technical or functional decision changes, update the relevant project document.

The SRS, SAD, PDR, Project Proposal, and actual implementation must remain consistent.

## 5.5 Security Rule

Never:
- Store Google account passwords.
- Expose API keys in frontend code.
- Trust client-side admin roles.
- Allow unauthorized access to admin APIs.
- Collect unnecessary visitor information.
- Expose draft content publicly.

## 5.6 Visitor Experience Rule

Public visitors must always be able to browse the portfolio without registration.

The character introduction, animations, Recruiter Quest, and AI assistant must not block direct access to important professional information.

## 5.7 Testing Rule

Every phase must include testing before the next dependent phase begins.

Do not postpone all testing until the final phase.

---

# 6. Suggested Phase Tracking

Use the following checklist to track development.

- [ ] Phase 01 – Requirement Analysis and Technical Planning
- [ ] Phase 02 – Project Initialization and Foundation
- [ ] Phase 03 – Design System and UI Foundation
- [ ] Phase 04 – Landing Page and Entry Experience
- [ ] Phase 05 – 3D Galaxy Environment
- [ ] Phase 06 – Living Planets and Planet Interaction
- [ ] Phase 07 – Mini Likhitha Character System
- [ ] Phase 08 – Character Dialogue and Animation System
- [ ] Phase 09 – Desktop OS Interface and Navigation
- [ ] Phase 10 – Portfolio Modules and Content Integration
- [ ] Phase 11 – Backend, Database and API Development
- [ ] Phase 12 – Admin Authentication and Control Center
- [ ] Phase 13 – LIKI.bot AI Assistant
- [ ] Phase 14 – Recruiter Quest and Settings
- [ ] Phase 15 – Integration, Testing and Optimization
- [ ] Phase 16 – Deployment, Documentation and Final Delivery

---

# 7. Final Development Strategy

The recommended implementation strategy is to develop LIKHITHA.OS as a series of stable, independently testable modules.

The first priority is establishing the project foundation and building the core user experience.

The second priority is completing the galaxy, planets, astronaut character, and desktop navigation.

The third priority is implementing dynamic portfolio content, backend infrastructure, and secure administration.

The fourth priority is integrating AI, optional engagement features, and application settings.

The final priority is comprehensive integration, optimization, testing, and deployment.

The project must not sacrifice functionality, security, accessibility, or professional presentation merely to introduce additional visual effects.

**Final Goal:** Deliver a complete, secure, responsive, interactive 3D personal portfolio that functions as a professional digital universe and a maintainable full-stack web application.

**END OF DEVELOPMENT ROADMAP**