# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

## LIKHITHA.OS
**An Interactive 3D Personal Portfolio and Private Content Management System**

**Document Version:** 1.1  
**Document Status:** Updated Requirements Baseline  
**Project Type:** Full-Stack Interactive Web Application  
**Prepared For:** Sai Likhitha  
**Academic Program:** B.Tech – Artificial Intelligence and Data Science  
**Institution:** Vishnu Institute of Technology, Bhimavaram

---

# DOCUMENT CONTROL

| Field | Details |
|---|---|
| Project Name | LIKHITHA.OS |
| Document | Software Requirements Specification |
| Version | 1.1 |
| Document Type | SRS |
| Primary Application | Interactive 3D Personal Portfolio |
| Administrative Module | LIKHITHA.OS Control Center |
| Primary Audience | Recruiters, visitors, developers and administrators |
| Development Approach | Modular, iterative development |

## Revision History

| Version | Description |
|---|---|
| 1.0 | Initial SRS covering the interactive 3D portfolio |
| 1.1 | Added private admin access, email-based authorization, content management and privacy requirements |

---

# 1. INTRODUCTION

## 1.1 Purpose

This Software Requirements Specification defines the functional and non-functional requirements of LIKHITHA.OS, an interactive 3D personal portfolio website designed to present the academic background, technical skills, projects, achievements and professional journey of its owner.

The system combines a visually immersive 3D galaxy environment with a desktop-style operating system interface. Visitors can explore different sections through interactive planets, floating application windows, a navigation dock and an AI-powered assistant.

The application also includes a private administrative module called **LIKHITHA.OS Control Center**. This module allows authorized administrators to manage portfolio content without modifying the application's source code.

This document serves as the primary requirements reference for system architecture, UI/UX design, development, testing and deployment.

## 1.2 Scope

LIKHITHA.OS is a full-stack web application with two primary operating modes:

1. **Public Portfolio Mode:** An open portfolio experience that allows visitors to explore all published information without registering, signing in or providing personal information.
2. **Private Administration Mode:** A restricted content management environment accessible only to email identities explicitly authorized by the portfolio owner.

The application will provide:

- An interactive 3D galaxy environment.
- A personalized astronaut character.
- Professional living planets with subtle expressions.
- A desktop-style interface with floating windows.
- Personal profile and educational information.
- Technical skills and project showcases.
- Achievements and experience sections.
- An AI-powered portfolio assistant.
- An optional recruiter exploration system.
- A private administrative dashboard.
- Dynamic content management without source-code modification.
- Responsive and accessible interfaces.

## 1.3 Intended Audience

This document is intended for:

- The portfolio owner.
- Software developers.
- AI-assisted development tools such as Antigravity.
- UI/UX designers.
- System architects.
- Software testers.
- Academic project evaluators.

## 1.4 Definitions and Abbreviations

| Term | Description |
|---|---|
| SRS | Software Requirements Specification |
| SAD | System Architecture Design |
| PDR | Project Design Report |
| UI | User Interface |
| UX | User Experience |
| CMS | Content Management System |
| API | Application Programming Interface |
| OAuth | Open Authorization |
| 3D | Three-Dimensional |
| AI | Artificial Intelligence |
| ML | Machine Learning |
| Admin | Authorized content administrator |
| Visitor | Public portfolio user |
| Control Center | Private administrative dashboard |
| ProjectVerse | Project showcase environment |
| LIKHI Bot | AI portfolio assistant |

---

# 2. PROJECT OVERVIEW

## 2.1 Project Description

LIKHITHA.OS is designed as a personal digital universe where visitors explore the portfolio owner's professional journey through an interactive galaxy.

Instead of presenting information through conventional webpage sections, the application represents different portfolio categories as planets and interactive environments.

Visitors can select planets, interact with the astronaut guide and open floating application windows to view information.

The system also includes a private content management facility, allowing the owner to update the portfolio independently of the development process.

## 2.2 Vision

To create a visually immersive, technically advanced and professionally useful portfolio that represents an individual's skills, creativity, projects and learning journey through an interactive digital universe.

## 2.3 Core Design Concept

The application combines three concepts:

### A. Universe of Likhitha

- Interactive galaxy.
- Central star representing the portfolio owner.
- Orbiting planets.
- Cosmic environments.
- Spacecraft and particle effects.
- Smooth camera movements and transitions.

### B. Personal Operating System

- Desktop-style interface.
- Floating application windows.
- Interactive navigation dock.
- Minimize, maximize, restore and close operations.
- Contextual widgets.
- Window focus and stacking management.

### C. Private Control Center

- Restricted administrator access.
- Email-based authorization.
- Dynamic content management.
- Project creation and editing.
- Publishing and draft management.
- Portfolio content updates without code modifications.

## 2.4 Target Users

**Public visitors:**
- Recruiters.
- Internship evaluators.
- Developers.
- Students.
- Academic reviewers.
- General visitors.

**Administrators:**
- The portfolio owner.
- Other explicitly authorized email identities.

The public application must not require visitor accounts.

---

# 3. OVERALL SYSTEM DESCRIPTION

## 3.1 Product Perspective

LIKHITHA.OS is an independent web application consisting of:

1. Frontend application.
2. 3D rendering environment.
3. Backend application.
4. Database.
5. Authentication and authorization services for administrators.
6. Content management module.
7. AI assistant integration.
8. File and media management.
9. Deployment and hosting infrastructure.

The application must separate public content access from privileged administrative operations.

## 3.2 Product Functions

The system shall provide the following major functions:

| Module | Primary Function |
|---|---|
| Landing Page | Introduce the portfolio |
| Galaxy Dashboard | Provide interactive navigation |
| Living Planets | Represent portfolio categories |
| Mini Likhitha | Guide visitors through the universe |
| About Me | Display personal and academic profile |
| Skill Lab | Present technical skills |
| ProjectVerse | Showcase projects |
| Achievement Vault | Display achievements and activities |
| Education | Present academic history |
| Contact Station | Provide professional contact links |
| LIKHI Bot | Answer portfolio-related questions |
| Recruiter Quest | Provide optional guided exploration |
| Settings | Manage user interface preferences |
| Control Center | Manage portfolio content securely |

## 3.3 User Classes

### Public Visitor

A public visitor must be able to:

- Open the website directly.
- Explore the portfolio without registration.
- View published projects.
- Read profile and academic information.
- Explore technical skills.
- View achievements.
- Access contact links.
- Download the resume.
- Interact with LIKHI Bot.
- Use available accessibility settings.

A public visitor must not be able to:

- Access the administrative dashboard.
- Create or edit projects.
- Delete portfolio content.
- Publish drafts.
- Modify website settings.
- Perform privileged API operations.

### Authorized Administrator

An authorized administrator must be able to:

- Access the private Control Center.
- View the administrative dashboard.
- Add projects.
- Edit existing projects.
- Delete projects.
- Save drafts.
- Publish or unpublish projects.
- Manage skills and achievements.
- Update profile information.
- Manage education and experience.
- Update resume and contact information.
- Manage media associated with portfolio content.
- Manage authorized administrator email addresses, subject to appropriate authorization.

### Unauthorized User

An unauthorized user may access the public portfolio but must not receive administrative privileges.

Attempting to access administrative routes or APIs must result in access denial.

---

# 4. SYSTEM ENVIRONMENT AND ASSUMPTIONS

## 4.1 Operating Environment

The application shall support:

- Windows.
- macOS.
- Linux.
- Android.
- iOS.

Supported browsers shall include modern versions of:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari.

## 4.2 Hardware Requirements

The application should work on:

- Standard laptops.
- Desktop computers.
- Tablets.
- Smartphones.

The 3D environment should adjust rendering quality according to device capabilities.

## 4.3 Network Requirements

An internet connection is required for:

- Loading the website.
- Retrieving dynamic portfolio content.
- Loading external media.
- Administrator identity verification.
- AI assistant functionality.
- Publishing content changes.

## 4.4 Assumptions

- The portfolio owner will provide accurate personal and professional information.
- The portfolio owner will supply the approved photographs and visual references.
- Authorized administrator email addresses will be configured privately.
- Required third-party API credentials will be provided during deployment.
- The application will use a persistent database.
- Published content will be available to public visitors.
- Draft content will remain inaccessible to public visitors.

---

# 5. FUNCTIONAL REQUIREMENTS

## 5.1 Landing Page

**FR-01: Landing Page Display**

The system shall display a professional landing page containing:

- Portfolio owner's name.
- Professional introduction.
- Academic designation.
- Profile photograph.
- Short introduction.
- Enter My Universe button.
- Resume access option.

**FR-02: Entry Navigation**

The visitor shall be able to enter the interactive galaxy through a clearly visible navigation action.

The transition shall be smooth and visually consistent with the cosmic theme.

## 5.2 Interactive Galaxy

**FR-03: Galaxy Environment**

The system shall render an interactive 3D galaxy containing:

- Central star.
- Orbiting planets.
- Background stars.
- Nebula effects.
- Particle effects.
- Space environment.
- Camera transitions.

**FR-04: Planet Navigation**

Visitors shall be able to select planets to explore corresponding portfolio categories.

**FR-05: Camera Interaction**

The system shall support appropriate camera movement, zooming, rotation and focus transitions.

The camera must not interfere with normal navigation or readability.

## 5.3 Living Planets

**FR-06: Planet Appearance**

Each planet shall have a unique appearance and subtle character-like expression.

The planets must look like professional science-fiction environments rather than childish cartoon characters.

**FR-07: Planet Animation**

Planets shall support:

- Idle rotation.
- Floating movement.
- Natural blinking.
- Subtle eye movement.
- Cursor-following eye movement.
- Hover highlighting.
- Selection animations.

**FR-08: Planet Categories**

The initial planet categories shall include:

| Planet | Purpose |
|---|---|
| About Planet | Personal introduction |
| Skill Planet | Technical skills |
| Project Planet | Project showcase |
| Achievement Planet | Awards and activities |
| Education Planet | Academic information |
| Contact Planet | Contact information |

## 5.4 Mini Likhitha Character

**FR-09: Character Design**

The system shall include a personalized low-poly astronaut character based on a photograph provided by the portfolio owner.

The character shall follow the Cosmic Purple theme.

**FR-10: Character Animations**

The character shall support:

- Idle floating.
- Waving.
- Pointing.
- Thinking.
- Explaining.
- Flying.
- Portal entry.
- Celebrating.
- Returning.

**FR-11: Contextual Interaction**

The character shall react to the selected planet and the visitor's current activity.

The character must not display unrelated messages.

**FR-12: Speech Bubbles**

Speech bubbles shall be displayed as 2D interface overlays anchored to the character.

The dialogue loading sequence shall:

1. Display three animated dots briefly.
2. Remove the dots.
3. Display the character's message using a subtle typing effect.

The visitor shall be able to skip the introduction, individual explanation or guided tour.

**FR-13: Session Awareness**

The application shall maintain relevant exploration state during the current visitor session.

The character may recognize previously explored sections within the same session and avoid repetitive introductions.

Cross-session visitor tracking is not required for the initial release.

## 5.5 Desktop-Style Interface

**FR-14: Floating Windows**

The system shall provide desktop-style floating application windows.

Windows shall support:

- Opening.
- Closing.
- Minimizing.
- Maximizing.
- Restoring.
- Dragging.
- Resizing where appropriate.
- Focus and stacking management.

**FR-15: Navigation Dock**

The dock shall provide navigation access to:

- Home.
- Apps.
- Projects.
- Skills.
- LIKHI Bot.
- Recruiter Quest.
- Settings.
- Resume.

## 5.6 About Me

**FR-16: Profile Information**

The About Me module shall display:

- Profile photograph.
- Introduction.
- Educational background.
- Interests.
- Learning journey.
- Career aspirations.
- Relevant personal achievements.

The content shall be editable through the Control Center.

## 5.7 Skill Lab

**FR-17: Skill Management and Display**

The Skill Lab shall organize skills into appropriate categories, such as:

- Programming languages.
- Web development.
- AI and machine learning.
- Data analytics.
- Development tools.
- Databases.
- Computer science fundamentals.

Skills shall be represented honestly according to the portfolio owner's actual experience.

The system shall not invent proficiency percentages or claim expertise without supporting evidence.

Administrators shall be able to add, edit and remove skills through the Control Center.

## 5.8 ProjectVerse

**FR-18: Project Display**

The ProjectVerse shall display published projects.

Each project may contain:

- Project title.
- Short description.
- Detailed description.
- Problem statement.
- Objectives.
- Technologies used.
- Development approach.
- Features.
- Architecture or workflow.
- Screenshots.
- GitHub repository URL.
- Live demonstration URL.
- Project status.
- Development challenges.
- Results or outcomes.
- Project category.

Project status shall distinguish between:

- Completed.
- In progress.
- Prototype.
- Concept.
- Research.

The system shall not represent unfinished concepts as completed projects.

**FR-19: Dynamic Project Management**

Project information shall be retrieved from the database rather than being permanently hardcoded into frontend components.

The public ProjectVerse shall automatically reflect published content.

The system shall support project creation, editing, deletion, drafting and publishing through the Control Center.

## 5.9 Achievement Vault

**FR-20: Achievement Display**

The system shall display:

- Hackathons.
- Internships.
- Awards.
- Volunteering activities.
- Academic milestones.
- Relevant professional achievements.

Administrators shall be able to update achievement information without modifying application source code.

## 5.10 Education Module

**FR-21: Education Information**

The Education module shall display academic details using a timeline or equivalent visual representation.

Administrators shall be able to add, edit and remove education records.

## 5.11 Contact Station

**FR-22: Contact Information**

The Contact Station shall provide relevant professional contact information and links, such as:

- Email.
- LinkedIn.
- GitHub.
- Resume.

The system shall not require visitors to submit their personal information merely to access contact details.

## 5.12 LIKHI Bot

**FR-23: AI Assistant**

The system shall provide an AI-powered assistant named LIKHI Bot.

The assistant shall answer questions about the portfolio owner's:

- Education.
- Projects.
- Technical skills.
- Achievements.
- Experience.
- Professional interests.
- Contact information.

**FR-24: Grounded Responses**

The assistant shall use verified portfolio information as its knowledge source.

It must not invent projects, achievements, qualifications or professional experience.

If the requested information is unavailable, the assistant shall communicate that limitation.

**FR-25: AI Security**

AI API credentials must be stored on the backend.

They must never be exposed in frontend source code.

## 5.13 Recruiter Quest

**FR-26: Optional Exploration Missions**

The system may provide optional missions encouraging visitors to explore:

- Projects.
- Skills.
- Achievements.
- Resume.
- Professional profiles.

**FR-27: Honest Progress Tracking**

Progress must be based on actual visitor interactions.

The system must not claim that a visitor has completed an activity that they did not perform.

Recruiter Quest shall remain optional and must not block access to portfolio information.

## 5.14 Settings

**FR-28: User Preferences**

The application shall provide settings for:

- Sound.
- Reduced motion.
- Graphics quality.
- Accessibility preferences.

Essential content must remain available when optional visual effects are disabled.

---

# 6. LIKHITHA.OS CONTROL CENTER – ADMINISTRATIVE REQUIREMENTS

This section defines the private content management system and its access restrictions.

## 6.1 Overview

**FR-29: Private Administrative Module**

The system shall provide a private administrative module named LIKHITHA.OS Control Center.

The module shall allow authorized administrators to manage portfolio content through a graphical interface.

The purpose of this module is to eliminate the need for source-code modifications whenever portfolio content needs to be updated.

## 6.2 No Public Login or Signup

**FR-30: Public Access Without Authentication**

The public portfolio shall not require:

- Visitor registration.
- Visitor login.
- Visitor signup.
- Visitor email submission.
- Visitor password creation.
- Visitor account creation.

A visitor must be able to open and explore the portfolio directly.

The application shall not introduce a mandatory authentication screen for ordinary portfolio visitors.

## 6.3 Administrator Identity Verification

**FR-31: Administrator Identity Verification**

Administrator access shall be provided through a secure identity verification mechanism, preferably Google OAuth.

The system shall verify the administrator's email identity through the identity provider.

The website must not ask administrators to provide their Google account password directly to the application.

The application shall not store Google account passwords.

**FR-32: Authorized Email Allowlist**

The backend shall maintain an allowlist of authorized administrator email addresses.

Example configuration:

```env
ADMIN_EMAILS=admin1@gmail.com,admin2@gmail.com
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

The values above are configuration examples and shall be replaced with actual credentials during deployment.

The email allowlist shall be stored in server-side environment configuration or an equally secure administrative configuration system.

The list must never be exposed through public frontend code or public API responses.

**FR-33: Email-Based Authorization**

After successful identity verification, the backend shall:

1. Retrieve the verified email address from the trusted identity provider.
2. Validate that the identity is verified.
3. Normalize the email address.
4. Compare it with the configured administrator email allowlist.
5. Grant administrator permissions only when the email is authorized.
6. Reject access when the email is not authorized.

Email addresses supplied directly by the frontend must never be trusted as proof of identity.

**FR-34: Unauthorized Access**

If an identity is verified but the email is not included in the authorized administrator list:

- Administrative access shall be denied.
- No editing controls shall be made available.
- Privileged API requests shall be rejected.
- The user shall retain access to the public portfolio.

The application must not reveal confidential administrator email addresses.

## 6.4 Private Administrative Route

**FR-35: Admin Route**

The Control Center shall be accessible through a private route, such as:

`/admin`

The route shall not be included as a prominent item in the public navigation dock.

However, hiding the route is not considered a security mechanism.

All administrative access shall be protected by backend authorization.

## 6.5 Administrator Session

**FR-36: Secure Session Management**

After successful authorization, the system shall establish a secure administrator session.

The session shall:

- Be maintained using secure session mechanisms.
- Expire according to configured security policies.
- Support administrator logout.
- Reject expired or invalid sessions.
- Be protected against unauthorized reuse.

Authentication tokens and session credentials shall not be stored insecurely in browser-accessible locations.

## 6.6 Admin Dashboard

**FR-37: Dashboard Overview**

The Control Center shall provide a dashboard showing relevant portfolio management information.

It may include:

- Total published projects.
- Total draft projects.
- Total skills.
- Total achievements.
- Recently updated content.
- Content publishing status.

The dashboard shall use a visual design consistent with LIKHITHA.OS.

## 6.7 Project Management

**FR-38: Add Project**

Administrators shall be able to create a project through a structured form.

The form shall support:

- Project title.
- Short description.
- Full description.
- Project category.
- Technologies.
- Project status.
- Problem statement.
- Objectives.
- Features.
- Development approach.
- GitHub URL.
- Live demo URL.
- Project images.
- Screenshots.
- Results.
- Challenges.
- Publication status.

Required fields shall be validated before saving.

**FR-39: Edit Project**

Administrators shall be able to select an existing project and update its information.

Changes shall be stored in the database.

The updated content shall appear on the public website after successful publication.

**FR-40: Delete Project**

Administrators shall be able to delete projects.

The system shall request confirmation before permanent deletion.

Where practical, soft deletion or recovery mechanisms should be considered to prevent accidental data loss.

**FR-41: Draft Management**

Administrators shall be able to save projects as drafts.

Draft projects must not appear in the public portfolio.

**FR-42: Publish and Unpublish**

Administrators shall be able to publish or unpublish projects.

Only published projects shall be accessible through public portfolio APIs.

Unpublished projects must remain restricted to authorized administrators.

**FR-43: Project Image Management**

Administrators shall be able to upload, replace and remove project images.

The system shall validate file types and sizes.

Uploaded media shall be stored using appropriate file storage rather than being embedded as large binary data in the main project records.

## 6.8 Other Content Management

**FR-44: Skills Management**

Administrators shall be able to add, edit and delete skills.

**FR-45: Achievement Management**

Administrators shall be able to add, edit and delete achievement records.

**FR-46: Education Management**

Administrators shall be able to add, edit and delete education records.

**FR-47: Experience Management**

Administrators shall be able to manage internship and experience records.

**FR-48: Profile Management**

Administrators shall be able to update About Me information and profile details.

**FR-49: Resume Management**

Administrators shall be able to replace the resume file and update the public resume link.

**FR-50: Contact Information Management**

Administrators shall be able to update professional contact links and relevant public contact information.

## 6.9 Content Persistence

**FR-51: Database Persistence**

All administrative changes shall be stored persistently in the database.

Changes must not disappear when the server restarts or the administrator closes the browser.

**FR-52: Dynamic Public Content**

The public portfolio shall retrieve published content dynamically from the backend.

The system must not require a frontend code modification or redeployment for ordinary content changes.

**FR-53: Content Validation**

The backend shall validate administrative data before storing it.

Frontend validation shall improve usability but shall not replace backend validation.

## 6.10 Administrator Management

**FR-54: Authorized Email Configuration**

The system shall support multiple authorized administrator email addresses.

The initial administrator list shall be configured through server-side environment variables.

Only an authorized administrator with appropriate privileges may modify the allowlist through any future administrative interface.

The system shall not allow public visitors to add themselves as administrators.

## 6.11 Administrative Audit Records

**FR-55: Administrative Activity Logging**

The system should maintain an administrative activity log containing relevant events such as:

- Project created.
- Project updated.
- Project deleted.
- Project published.
- Project unpublished.
- Profile updated.
- Skill updated.
- Administrator access granted or denied.

Logs should contain only the information necessary for security and accountability.

Passwords, OAuth secrets, access tokens and unnecessary personal information must never be recorded.

## 6.12 Administrative Workflow

The expected project publishing workflow shall be:

1. Administrator opens `/admin`.
2. Administrator completes trusted identity verification.
3. Backend checks the verified email against the allowlist.
4. Backend establishes an authorized session.
5. Administrator opens the Control Center.
6. Administrator selects Projects.
7. Administrator creates or edits a project.
8. Administrator saves it as a draft or publishes it.
9. Backend validates and stores the information.
10. Public portfolio retrieves the updated published content.

---

# 7. EXTERNAL INTERFACE REQUIREMENTS

## 7.1 User Interface

The application shall use a consistent Cosmic Purple visual theme.

Primary colors:

- Midnight navy.
- Deep space blue.
- Cosmic purple.
- Violet.
- Lavender.
- Electric blue.

The interface shall maintain professional readability and clear navigation.

## 7.2 Administrative Interface

The Control Center shall use a professional dashboard layout.

It shall include:

- Sidebar navigation.
- Dashboard overview.
- Content tables or cards.
- Add and edit forms.
- Save and publish actions.
- Confirmation dialogs.
- Success and error notifications.
- Session and logout controls.

The admin interface must be usable without interacting with the 3D galaxy.

## 7.3 Hardware Interface

The application shall operate on devices with standard input and output capabilities.

Supported interactions:

- Mouse.
- Keyboard.
- Touchscreen.

## 7.4 Software Interface

The application may integrate with:

- Identity provider for administrator verification.
- Database service.
- File storage service.
- AI service.
- Hosting provider.
- Analytics service, only if explicitly enabled and privacy requirements are respected.

## 7.5 Communication Interface

The frontend shall communicate with the backend using secure HTTPS requests.

Administrative endpoints shall require valid authenticated sessions and authorization checks.

Public read endpoints shall expose only published portfolio content.

---

# 8. NON-FUNCTIONAL REQUIREMENTS

## 8.1 Performance

**NFR-01: Initial Loading**

The application shall optimize initial loading by prioritizing essential content.

**NFR-02: 3D Performance**

The 3D environment should aim for approximately 30–60 FPS depending on the device.

**NFR-03: Asset Optimization**

3D models, textures, images and animations shall be optimized.

**NFR-04: Lazy Loading**

Non-essential 3D assets and optional modules shall be loaded when required.

**NFR-05: Dynamic Content Performance**

The application shall retrieve portfolio data efficiently using appropriate API and database strategies.

## 8.2 Security

**NFR-06: Backend Authorization**

All administrative operations shall be authorized on the backend.

**NFR-07: Secret Protection**

Sensitive credentials shall be stored in server-side environment variables or a secure secret manager.

**NFR-08: No Password Collection**

The application shall not collect or store visitors' Google passwords.

**NFR-09: API Protection**

Administrative APIs shall reject unauthenticated and unauthorized requests.

**NFR-10: Input Validation**

All administrative inputs shall be validated and sanitized.

**NFR-11: Session Protection**

Administrative sessions shall use secure cookies and appropriate protection mechanisms.

**NFR-12: Transport Security**

All production communication shall use HTTPS.

## 8.3 Privacy

**NFR-13: No Public Registration**

The system shall not require visitors to register or create accounts.

**NFR-14: No Visitor Email Collection**

The system shall not request or collect visitor email addresses merely to access the portfolio.

**NFR-15: Minimal Data Collection**

The application shall avoid unnecessary collection of personal information.

**NFR-16: Administrator Identity Data**

The system may process the verified email address of an administrator solely to determine whether administrative access is authorized.

**NFR-17: No Cross-Session Visitor Tracking by Default**

Persistent visitor tracking shall not be required for the initial release.

**NFR-18: AI Privacy**

The AI assistant shall receive only the information required to answer portfolio-related questions. Sensitive administrator credentials and private configuration must never be included in AI requests.

## 8.4 Reliability

**NFR-19: Data Persistence**

Portfolio content shall remain available after server restarts.

**NFR-20: Error Recovery**

The application shall handle failed API requests, database errors and media upload failures gracefully.

**NFR-21: Backup**

A suitable database backup strategy shall be established before production deployment.

## 8.5 Usability

**NFR-22: Navigation**

Visitors shall be able to reach important portfolio information without unnecessary interaction.

**NFR-23: Recruiter Accessibility**

Resume, projects, skills and contact information shall be accessible quickly.

**NFR-24: Admin Usability**

The Control Center shall allow ordinary content updates without requiring programming knowledge.

## 8.6 Maintainability

**NFR-25: Modular Architecture**

The application shall use modular and reusable components.

**NFR-26: Separation of Concerns**

The frontend, backend, database, authentication and content management responsibilities shall be separated appropriately.

**NFR-27: Dynamic Data**

Portfolio content shall be managed through the database rather than requiring code changes.

## 8.7 Scalability

**NFR-28: Content Scalability**

The system shall support adding additional projects, skills, achievements and other content without redesigning the application.

**NFR-29: Module Scalability**

New portfolio modules shall be incorporable without major architectural changes.

## 8.8 Accessibility

**NFR-30: Reduced Motion**

The application shall provide a reduced-motion option.

**NFR-31: Keyboard Navigation**

Important functionality shall be accessible through keyboard navigation.

**NFR-32: Readability**

Text shall maintain sufficient contrast and readable sizing.

**NFR-33: Non-3D Access**

Essential portfolio content shall remain accessible even if 3D rendering fails or is disabled.

## 8.9 Responsiveness

**NFR-34: Responsive Layout**

The application shall adapt to desktop, tablet and mobile devices.

**NFR-35: Mobile Simplification**

On mobile devices, complex 3D interactions may be simplified and floating windows may become full-screen panels.

The essential content and administrative functions shall remain usable.

---

# 9. SYSTEM ARCHITECTURE REQUIREMENTS

This section defines architecture-level requirements without locking the implementation to an unverified technology stack.

The detailed technology selection and component architecture shall be documented in the SAD.

## 9.1 Frontend Architecture

The frontend shall contain:

- Landing page.
- Galaxy environment.
- 3D planet components.
- Character system.
- Desktop window manager.
- Navigation dock.
- Portfolio modules.
- LIKHI Bot interface.
- Recruiter Quest.
- Settings.
- Control Center.

## 9.2 Backend Architecture

The backend shall manage:

- Public portfolio APIs.
- Administrative APIs.
- Identity verification.
- Email allowlist authorization.
- Session management.
- Database operations.
- Media uploads.
- AI assistant integration.
- Content validation.
- Audit logging.

## 9.3 Database Architecture

The database shall store structured portfolio information.

The data model should support entities such as:

- Projects.
- Skills.
- Achievements.
- Education.
- Experience.
- Profile.
- Resume.
- Contact information.
- Administrative audit records.

## 9.4 Authentication Architecture

The authentication system shall be restricted to administrative functionality.

Public visitors shall not need authentication.

Administrator authorization shall be performed by the backend using verified identity information and the configured email allowlist.

## 9.5 Data Flow

### Public Visitor Flow

1. Visitor opens the website.
2. Frontend loads the public portfolio.
3. Frontend requests published content.
4. Backend retrieves published database records.
5. Backend returns public content.
6. Frontend displays information through the relevant portfolio modules.

### Administrator Flow

1. Administrator opens the private route.
2. Identity provider verifies the administrator.
3. Backend receives trusted identity information.
4. Backend checks the authorized email allowlist.
5. Backend creates an authorized session.
6. Administrator accesses the Control Center.
7. Administrator submits content changes.
8. Backend validates authorization and data.
9. Database stores the changes.
10. Public APIs return the newly published content.

---

# 10. DATA REQUIREMENTS

## 10.1 Project Data

Each project record should support:

| Field | Description |
|---|---|
| ID | Unique project identifier |
| Title | Project name |
| Slug | Unique URL-friendly identifier |
| Short Description | Brief project introduction |
| Full Description | Detailed explanation |
| Category | Project category |
| Technologies | Technology list |
| Status | Completed, in progress, prototype or concept |
| Problem Statement | Problem addressed |
| Objectives | Project goals |
| Features | Main functionalities |
| GitHub URL | Repository link |
| Demo URL | Live project link |
| Images | Associated media |
| Results | Verified outcomes |
| Challenges | Development challenges |
| Publication Status | Draft or published |
| Created At | Creation timestamp |
| Updated At | Last modification timestamp |

## 10.2 Skill Data

Each skill record may include:

- ID.
- Skill name.
- Category.
- Description.
- Related projects.
- Display order.

## 10.3 Achievement Data

Each achievement record may include:

- ID.
- Title.
- Organization.
- Date.
- Description.
- Category.
- Supporting image or document.
- Display status.

## 10.4 Education Data

Each education record may include:

- Institution.
- Degree.
- Specialization.
- Start year.
- End year or current status.
- Relevant description.

## 10.5 Administrator Configuration

Administrator configuration shall include:

- Authorized email allowlist.
- Identity provider configuration.
- OAuth client credentials.
- Session configuration.

Sensitive configuration shall remain server-side.

## 10.6 Data Validation

The backend shall validate:

- Required fields.
- URL formats.
- Text lengths.
- File formats.
- File sizes.
- Allowed publication statuses.
- Administrator permissions.

---

# 11. USE CASE SPECIFICATIONS

## 11.1 Use Case: Explore Portfolio

**Actor:** Public Visitor

**Precondition:** Website is available.

**Main Flow:**

1. Visitor opens the website.
2. Landing page appears.
3. Visitor enters the galaxy.
4. Visitor selects a planet.
5. Relevant portfolio window opens.
6. Visitor explores the information.
7. Visitor navigates to another module.

**Postcondition:** Visitor accesses the requested public information.

## 11.2 Use Case: View Project

**Actor:** Public Visitor

**Precondition:** At least one project is published.

**Main Flow:**

1. Visitor opens ProjectVerse.
2. System retrieves published projects.
3. Project cards are displayed.
4. Visitor selects a project.
5. System displays project details.
6. Visitor may open GitHub or demo links.

**Postcondition:** Project information is displayed.

## 11.3 Use Case: Administrator Access

**Actor:** Authorized Administrator

**Precondition:** Administrator email exists in the configured allowlist.

**Main Flow:**

1. Administrator navigates to `/admin`.
2. System initiates trusted identity verification.
3. Administrator completes identity verification.
4. Backend receives the verified identity.
5. Backend checks the email allowlist.
6. Access is granted.
7. Control Center is displayed.

**Postcondition:** Administrator can manage permitted portfolio content.

## 11.4 Use Case: Unauthorized Access

**Actor:** Unauthorized User

**Precondition:** User is not included in the administrator allowlist.

**Main Flow:**

1. User attempts to access `/admin`.
2. System performs identity verification if required.
3. Backend checks the verified email.
4. Email is not found in the allowlist.
5. Access is denied.
6. User may continue using the public portfolio.

**Postcondition:** No administrative permissions are granted.

## 11.5 Use Case: Add Project

**Actor:** Authorized Administrator

**Precondition:** Administrator has a valid authorized session.

**Main Flow:**

1. Administrator opens Control Center.
2. Administrator selects Projects.
3. Administrator selects Add Project.
4. System displays the project form.
5. Administrator enters project details.
6. System validates the input.
7. Administrator selects Save Draft or Publish.
8. Backend stores the project.
9. System displays a success notification.

**Postcondition:** Project is stored in the database.

If published, it becomes available through the public ProjectVerse.

## 11.6 Use Case: Edit Project

**Actor:** Authorized Administrator

**Precondition:** Project exists and administrator has permission.

**Main Flow:**

1. Administrator opens Projects.
2. Administrator selects a project.
3. System displays existing information.
4. Administrator modifies the required fields.
5. System validates the updated data.
6. Administrator saves changes.
7. Backend updates the database.
8. System displays a confirmation.

**Postcondition:** Updated project information is stored.

## 11.7 Use Case: Delete Project

**Actor:** Authorized Administrator

**Precondition:** Project exists.

**Main Flow:**

1. Administrator selects a project.
2. Administrator chooses Delete.
3. System displays a confirmation dialog.
4. Administrator confirms.
5. Backend validates permission.
6. Project is deleted or moved to a recoverable deleted state.
7. System displays the result.

**Postcondition:** Deleted project is no longer publicly available.

## 11.8 Use Case: Publish Project

**Actor:** Authorized Administrator

**Precondition:** Project information is valid.

**Main Flow:**

1. Administrator opens a draft project.
2. Administrator selects Publish.
3. Backend validates the project.
4. Publication status is updated.
5. Public API makes the project available.
6. ProjectVerse displays the published project.

**Postcondition:** Project becomes publicly accessible.

---

# 12. USER INTERACTION AND NAVIGATION WORKFLOWS

## 12.1 Public Navigation Workflow

Landing Page → Enter My Universe → Galaxy Dashboard → Select Planet → Open Application Window → Explore Content.

## 12.2 Character Interaction Workflow

Idle → Planet Selected → Travelling → Introduction → Exploring → Milestone Reached → Returning → Idle.

Additional states may include:

- Thinking.
- Explaining.
- Celebrating.
- Skipped.

Character behaviour must be controlled by actual application state.

## 12.3 Admin Workflow

Private Admin Route → Identity Verification → Email Authorization → Control Center → Select Content Module → Add/Edit/Delete → Save/Publish → Database Update.

## 12.4 Admin and Public Separation

The public portfolio and Control Center shall use separate interaction paths.

Public visitors shall never be required to enter the administrative environment.

The Control Center shall not interfere with the public galaxy experience.

---

# 13. BUSINESS RULES AND SYSTEM CONSTRAINTS

## 13.1 Business Rules

1. Public portfolio information shall be accessible without registration.
2. Public visitors shall not receive administrative permissions.
3. Only verified email identities in the administrator allowlist may access the Control Center.
4. All privileged operations must be authorized by the backend.
5. Only published content shall be publicly visible.
6. Draft content shall remain private.
7. Administrators shall be able to manage portfolio content without changing source code.
8. Essential portfolio information must not depend entirely on 3D rendering.
9. Resume and important project information must remain easily accessible.
10. AI-generated responses must be grounded in available portfolio data.

## 13.2 Technical Constraints

- The application requires a suitable browser and internet connection.
- The 3D experience depends on device graphics capabilities.
- External identity verification depends on the configured identity provider.
- AI assistant functionality depends on an available AI service.
- Database availability is required for dynamic content management.
- Production credentials must be configured securely.

## 13.3 Content Constraints

The portfolio must display only accurate information.

Projects must have honest status labels.

The application must not fabricate:

- Project completion.
- Internship experience.
- Awards.
- Technical expertise.
- Measurable outcomes.
- Academic achievements.

---

# 14. SECURITY AND PRIVACY REQUIREMENTS

## 14.1 Authentication and Authorization

Authentication shall be implemented only for administrative access.

Public visitors shall not be required to authenticate.

Authorization shall use verified identity information and the administrator allowlist.

## 14.2 Credential Management

The system shall never require the administrator's email account password to be stored in the application's `.env` file.

The following shall not be exposed:

- OAuth client secrets.
- API keys.
- Session secrets.
- Database credentials.
- Private administrator configuration.

## 14.3 API Security

The backend shall:

- Verify administrative sessions.
- Check authorization for every privileged operation.
- Validate incoming requests.
- Reject unauthorized content modifications.
- Apply appropriate rate limits.
- Prevent unauthorized file uploads.
- Protect against common web application vulnerabilities.

## 14.4 Session Security

Production sessions shall use appropriate protections, including:

- Secure cookies.
- HttpOnly cookies.
- SameSite cookie settings.
- Session expiration.
- CSRF protection where applicable.
- Secure logout and session invalidation.

## 14.5 Data Privacy

The system shall not collect visitor personal information unnecessarily.

Public access shall not depend on email identification.

If optional analytics are introduced in the future, they must be designed with appropriate transparency and privacy controls.

---

# 15. PERFORMANCE AND OPTIMIZATION REQUIREMENTS

## 15.1 3D Optimization

- Use optimized 3D models.
- Compress textures.
- Limit unnecessary particle effects.
- Reuse materials and geometry where appropriate.
- Reduce rendering quality on low-end devices.
- Avoid unnecessary animation calculations.

## 15.2 Application Optimization

- Lazy-load optional modules.
- Optimize images.
- Cache appropriate public content.
- Use efficient database queries.
- Avoid unnecessary API requests.
- Separate public and administrative data retrieval.

## 15.3 Administrative Optimization

- Display manageable project lists.
- Support loading and saving states.
- Prevent accidental duplicate submissions.
- Provide meaningful error messages.
- Confirm destructive operations.

---

# 16. ACCESSIBILITY REQUIREMENTS

The application shall provide:

- Keyboard-accessible navigation.
- Readable text.
- Appropriate contrast.
- Reduced-motion mode.
- Alternative access to essential information.
- Clear form labels.
- Accessible validation messages.
- Mobile-friendly interactions.

The Control Center shall prioritize conventional usability over complex 3D interactions.

---

# 17. ERROR HANDLING AND RECOVERY

## 17.1 Public Application Errors

The application shall gracefully handle:

- Failed content retrieval.
- Missing images.
- 3D loading failures.
- AI service unavailability.
- Network interruptions.

A visitor must still be able to access essential portfolio information when optional features fail.

## 17.2 Administrative Errors

The Control Center shall handle:

- Failed identity verification.
- Unauthorized email addresses.
- Expired sessions.
- Invalid form inputs.
- Database failures.
- File upload failures.
- Duplicate submissions.
- Failed publication requests.

The system shall display understandable error messages.

## 17.3 Data Recovery

The system should support database backups and recovery procedures.

Critical administrative actions should not silently fail.

---

# 18. ACCEPTANCE CRITERIA

The application shall be considered to meet its initial requirements when the following conditions are satisfied.

## 18.1 Public Portfolio

- [ ] Landing page displays correctly.
- [ ] Visitors can enter the galaxy.
- [ ] Planets are interactive.
- [ ] Portfolio modules display the correct information.
- [ ] Floating windows work correctly.
- [ ] Character interactions are functional.
- [ ] Published projects are visible.
- [ ] Resume and contact links work.
- [ ] LIKHI Bot responds using portfolio information.
- [ ] Mobile layout remains usable.

## 18.2 Admin Control Center

- [ ] Public visitors can access the website without login.
- [ ] No public signup system exists.
- [ ] No public visitor email collection is required.
- [ ] `/admin` opens the private administrative access flow.
- [ ] Identity verification works.
- [ ] Authorized emails receive administrator access.
- [ ] Unauthorized emails are rejected.
- [ ] Admin authorization is checked on the backend.
- [ ] Administrator sessions are protected.
- [ ] Projects can be created.
- [ ] Projects can be edited.
- [ ] Projects can be deleted.
- [ ] Projects can be saved as drafts.
- [ ] Projects can be published and unpublished.
- [ ] Images can be uploaded and updated.
- [ ] Other portfolio content can be managed.
- [ ] Changes persist in the database.
- [ ] Published changes appear on the public website without code modifications.
- [ ] Drafts are not publicly accessible.
- [ ] Sensitive credentials are not exposed.

## 18.3 Privacy and Security

- [ ] Visitors are not forced to provide personal information.
- [ ] Google passwords are never collected or stored.
- [ ] Administrator email configuration remains private.
- [ ] Public APIs do not expose drafts.
- [ ] Unauthorized API modifications are rejected.
- [ ] Production traffic uses HTTPS.

---

# 19. TESTING REQUIREMENTS

## 19.1 Functional Testing

Test all public modules and administrative features.

## 19.2 UI Testing

Verify:

- Layout consistency.
- Window interactions.
- Planet interactions.
- Responsive layouts.
- Admin form behaviour.

## 19.3 Authentication Testing

Verify:

- Successful identity verification.
- Authorized email access.
- Unauthorized email rejection.
- Invalid identity rejection.
- Session expiration.
- Logout.
- Direct API access without authentication.

## 19.4 Authorization Testing

Verify that unauthorized users cannot:

- Create projects.
- Modify projects.
- Delete projects.
- Publish drafts.
- Modify skills.
- Modify achievements.
- Change administrative settings.

## 19.5 Database Testing

Verify:

- Data creation.
- Data updates.
- Data deletion.
- Draft persistence.
- Publication status.
- Data retrieval.
- Backup and recovery.

## 19.6 Performance Testing

Evaluate:

- Initial loading.
- 3D rendering performance.
- API response time.
- Database retrieval.
- Mobile performance.
- Asset loading.

## 19.7 Privacy Testing

Verify that:

- Visitors are not asked to register.
- Visitors are not asked for email addresses.
- No visitor account is created.
- Administrator identity data is used only for access authorization.
- Sensitive credentials are not exposed in browser requests or source files.

---

# 20. DEVELOPMENT PRIORITIES

The project shall be implemented in manageable phases.

## Phase 1: Foundation

- Finalize project architecture.
- Initialize the frontend and backend.
- Configure the development environment.
- Establish database connectivity.
- Create the base folder structure.

## Phase 2: Core Visual Environment

- Develop the landing page.
- Create the galaxy environment.
- Implement the planet system.
- Establish the Cosmic Purple design system.

## Phase 3: Character and Interaction

- Develop Mini Likhitha.
- Implement animations.
- Create contextual dialogue.
- Connect character behaviour to application state.

## Phase 4: Desktop Interface

- Develop the floating window manager.
- Create the navigation dock.
- Implement application navigation.
- Add responsive behaviour.

## Phase 5: Portfolio Modules

- About Me.
- Skill Lab.
- ProjectVerse.
- Achievement Vault.
- Education.
- Contact Station.

## Phase 6: Database Integration

- Create database models.
- Develop public content APIs.
- Connect portfolio modules to dynamic data.
- Validate data retrieval.

## Phase 7: Control Center

- Create the private admin route.
- Implement identity verification.
- Implement email allowlist authorization.
- Develop the admin dashboard.
- Create project management.
- Implement draft and publishing workflows.
- Add skills, achievements, education and profile management.
- Add media upload support.
- Implement audit records.

## Phase 8: AI Assistant

- Integrate LIKHI Bot.
- Connect verified portfolio information.
- Implement safe backend AI requests.
- Test response accuracy.

## Phase 9: Final Features

- Recruiter Quest.
- Settings.
- Accessibility.
- Performance optimization.

## Phase 10: Testing and Deployment

- Functional testing.
- Security testing.
- Responsive testing.
- Performance testing.
- Production deployment.
- Environment configuration.
- Database backup setup.

---

# 21. FUTURE ENHANCEMENTS

The following features may be considered after the initial release:

- Advanced analytics dashboard.
- Additional admin roles and permissions.
- Content version history.
- Project scheduling and automatic publication.
- Content preview before publication.
- Rich-text editing.
- Additional media management.
- Enhanced AI portfolio assistant.
- Additional galaxy environments.
- Advanced 3D interactions.
- Optional visitor engagement analytics with privacy safeguards.
- More advanced recruiter exploration missions.

These features are not mandatory for the initial release unless explicitly approved.

---

# 22. SYSTEM CONSTRAINTS AND IMPLEMENTATION GUIDELINES

1. The system must maintain a clear separation between public and administrative functionality.
2. Public visitors must never be forced into a login or signup flow.
3. Administrator access must be based on trusted identity verification and a server-side email allowlist.
4. The backend must enforce all administrative permissions.
5. Portfolio content must be database-driven.
6. Ordinary content updates must not require source-code modifications.
7. The initial release must prioritize working functionality over unnecessary visual complexity.
8. The 3D experience must not prevent access to important professional information.
9. The implementation must use reusable and maintainable components.
10. All secrets must remain outside public frontend code.
11. The application must remain consistent with the approved Cosmic Purple design direction.
12. The character, planets, interface and animations must belong to one coherent visual universe.

---

# 23. GLOSSARY

| Term | Meaning |
|---|---|
| LIKHITHA.OS | Name of the interactive personal portfolio |
| Universe of Likhitha | The 3D galaxy environment |
| Mini Likhitha | Personalized astronaut guide |
| Living Planets | Interactive planets with subtle character expressions |
| ProjectVerse | Portfolio project showcase |
| Skill Lab | Technical skills module |
| Achievement Vault | Achievements and activities module |
| LIKHI Bot | AI-powered portfolio assistant |
| Recruiter Quest | Optional portfolio exploration missions |
| Control Center | Private administrative content management system |
| Email Allowlist | Server-side list of authorized administrator email addresses |
| Draft | Content saved but not publicly published |
| Published Content | Content available to public visitors |
| OAuth | Standard authorization protocol used for trusted identity verification |

---

# 24. CONCLUSION

LIKHITHA.OS is intended to be more than a conventional personal portfolio. It combines an immersive 3D galaxy, an interactive desktop-style interface, a personalized astronaut guide and structured professional information into one unified experience.

The addition of LIKHITHA.OS Control Center makes the system maintainable and independently manageable. Authorized administrators can update projects, skills, achievements and other portfolio information through a private dashboard without changing application source code.

The application follows a privacy-first public access model: visitors can explore the portfolio directly without registering, logging in or providing personal information. Administrative privileges are granted only after trusted identity verification and backend validation against the configured email allowlist.

This SRS establishes the functional requirements, security rules, privacy expectations, system behaviour and acceptance criteria that shall guide the subsequent System Architecture Design, Project Design Report, Project Proposal, development and testing phases.

**End of Software Requirements Specification – Version 1.1**