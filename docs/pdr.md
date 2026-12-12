# PROJECT DESIGN REPORT (PDR)

# LIKHITHA.OS
### An Interactive 3D Personal Portfolio and Private Content Management System

**Document Version:** 1.0  
**Document Status:** Initial Design Baseline  
**Project Type:** Full-Stack Interactive Web Application  
**Prepared For:** Sai Likhitha  
**Academic Program:** B.Tech – Artificial Intelligence and Data Science  
**Institution:** Vishnu Institute of Technology, Bhimavaram

---

# DOCUMENT CONTROL

| Field | Details |
|---|---|
| Project Name | LIKHITHA.OS |
| Document | Project Design Report |
| Version | 1.0 |
| Reference Documents | SRS and SAD |
| Primary Theme | Cosmic Purple |
| Design Style | Premium Futuristic 3D Interface |
| Main Experience | Interactive Galaxy + Desktop OS |
| Admin Interface | Private Content Management System |

## Revision History

| Version | Description |
|---|---|
| 1.0 | Initial project design specification |

---

# 1. INTRODUCTION

## 1.1 Purpose

This Project Design Report defines the visual, interaction, interface and component-level design of LIKHITHA.OS.

It translates the requirements and architecture into a practical design specification that can be followed during frontend and backend implementation.

It describes:

- Visual identity and design language.
- Colour palette and typography.
- Landing page.
- Interactive galaxy.
- Living planets.
- Mini Likhitha astronaut character.
- Desktop-style interface.
- Floating application windows.
- Portfolio modules.
- AI assistant.
- Recruiter Quest.
- Admin Control Center.
- Content management forms.
- Responsive behaviour.
- Interaction and animation specifications.
- Accessibility.
- Design validation.

## 1.2 Design Objectives

The design shall:

1. Create a memorable and immersive portfolio.
2. Present professional information clearly.
3. Combine a 3D galaxy with a desktop-like interface.
4. Make navigation intuitive.
5. Give every planet a distinct identity.
6. Integrate Mini Likhitha as a guide.
7. Make projects easy for recruiters to explore.
8. Allow administrators to update content without editing source code.
9. Maintain a consistent visual identity.
10. Work across desktop, tablet and mobile devices.

## 1.3 Core Design Concept

LIKHITHA.OS combines three connected ideas:

**1. Universe of Likhitha**

A 3D galaxy representing different areas of the portfolio.

**2. Personal Operating System**

A desktop-like interface where each portfolio section opens as an application window.

**3. Astronaut Exploration**

Mini Likhitha acts as the guide who helps visitors explore the universe.

The experience must feel like entering a premium sci-fi exploration environment, not a conventional portfolio with a space background.

---

# 2. DESIGN IDENTITY

## 2.1 Product Name

**LIKHITHA.OS**

## 2.2 Tagline

**A universe of ideas. An operating system of possibilities.**

## 2.3 Visual Direction

The complete design shall follow a Cosmic Purple sci-fi aesthetic.

Visual characteristics:

- Deep-space backgrounds.
- Midnight navy surfaces.
- Cosmic purple and violet lighting.
- Lavender highlights.
- Electric-blue accents.
- Cinematic lighting.
- Subtle particles.
- Smooth camera movement.
- Glass-like interface panels.
- Premium 3D objects.
- Controlled glow effects.

The visual style must remain professional, sophisticated and readable.

Avoid:

- Childish cartoon graphics.
- Excessive neon effects.
- Overloaded animations.
- Unnecessary decorative elements.
- Generic space-template designs.
- Inconsistent colours.
- Oversized text effects.

## 2.4 Colour Palette

| Colour | Hex Code | Purpose |
|---|---|---|
| Midnight Navy | `#080817` | Main background |
| Deep Space Blue | `#10102B` | Secondary background |
| Cosmic Purple | `#5426A8` | Primary accent |
| Electric Violet | `#8B5CF6` | Interactive highlights |
| Lavender | `#C4B5FD` | Secondary accent |
| Electric Blue | `#60A5FA` | Focus and active states |
| Soft White | `#F5F3FF` | Primary text |
| Muted Lavender | `#A7A0C2` | Secondary text |
| Glass Surface | `rgba(255,255,255,0.07)` | Translucent panels |

These colours form the initial design palette. Their contrast must be checked before final implementation.

## 2.5 Typography

Recommended typography:

| Typeface | Usage |
|---|---|
| Space Grotesk | Headings |
| Inter | Body text |
| Orbitron | Small futuristic labels |
| JetBrains Mono | Technical metadata and code-style details |

Typography principles:

- Maintain readability.
- Avoid using futuristic fonts for long paragraphs.
- Use consistent heading hierarchy.
- Avoid excessive letter spacing.
- Ensure responsive font sizing.

## 2.6 Design Tokens

The frontend shall maintain shared design tokens for:

- Colours.
- Typography.
- Spacing.
- Border radius.
- Shadows.
- Glow effects.
- Transitions.
- Z-index layers.
- Window dimensions.
- Responsive breakpoints.

These tokens shall be defined centrally rather than repeated across components.

---

# 3. INFORMATION ARCHITECTURE

## 3.1 Main Application Structure

```text
LIKHITHA.OS
│
├── Landing Page
│
├── Galaxy Dashboard
│   ├── Central Star
│   ├── About Planet
│   ├── Skills Planet
│   ├── Project Planet
│   ├── Achievement Planet
│   ├── Education Planet
│   └── Contact Planet
│
├── Desktop Interface
│   ├── Home
│   ├── About
│   ├── Skills
│   ├── Projects
│   ├── Achievements
│   ├── Education
│   ├── Contact
│   └── Resume
│
├── LIKHI Bot
│
├── Recruiter Quest
│
├── Settings
│
└── Admin Control Center
    ├── Overview
    ├── Projects
    ├── Skills
    ├── Achievements
    ├── Education
    ├── Experience
    ├── Profile
    ├── Resume
    ├── Media
    └── Audit Logs
```

## 3.2 Navigation Hierarchy

Visitors can explore through:

1. The landing page.
2. Direct navigation to the galaxy.
3. Clicking planets.
4. The desktop dock.
5. Application windows.
6. Contextual character guidance.

Recruiters must be able to access important information without completing optional missions or watching the full character introduction.

The Resume and Projects sections must remain easy to reach.

---

# 4. LANDING PAGE DESIGN

## 4.1 Purpose

The landing page introduces LIKHITHA.OS and gives visitors an entry point into the interactive portfolio.

It should establish the visual identity immediately.

## 4.2 Layout

The landing page shall contain:

### Header

- LIKHITHA.OS logo or wordmark.
- Minimal navigation.
- Resume shortcut.
- Enter Universe button.

### Main Hero Section

- Professional photograph of Likhitha.
- Name: Sai Likhitha.
- Role: AI & Data Science Student.
- Short introduction.
- Main call-to-action.
- Secondary resume action.

### Background

- Animated star field.
- Subtle nebula.
- Slow-moving cosmic particles.
- Low-intensity ambient lighting.

## 4.3 Suggested Hero Copy

**SAI LIKHITHA**

*Exploring the intersection of AI, data and technology.*

B.Tech Artificial Intelligence and Data Science student interested in building meaningful technology, exploring intelligent systems and continuously learning.

Primary action: **ENTER MY UNIVERSE**

Secondary action: **VIEW RESUME**

This text is a starting point and can be edited through the content management system.

## 4.4 Landing Page Interaction

1. Page loads.
2. Background particles appear.
3. Professional photograph fades into view.
4. Main introduction appears.
5. Visitor selects Enter My Universe.
6. Camera or scene transitions into the galaxy.
7. Mini Likhitha appears.

The introduction must not block direct navigation.

---

# 5. GALAXY DASHBOARD DESIGN

## 5.1 Overview

The galaxy is the central visual environment of LIKHITHA.OS.

It represents different sections of the portfolio as planets orbiting a central star.

## 5.2 Scene Layout

The scene shall include:

- Central star.
- Six primary planets.
- Background star field.
- Nebula.
- Particle effects.
- Mini Likhitha.
- Camera.
- Navigation dock.

## 5.3 Central Star

The central star represents Likhitha.

Visual properties:

- Purple-white luminous core.
- Soft lavender corona.
- Controlled particle effects.
- Slow rotation or pulsing light.
- Subtle orbital glow.

Selecting the central star shall return the visitor to the main galaxy overview or open the Home window.

## 5.4 Planet Placement

Initial planet arrangement:

| Planet | Portfolio Section | Suggested Position |
|---|---|---|
| About Planet | About Me | Upper-left |
| Skill Planet | Skills | Upper-right |
| Project Planet | Projects | Right |
| Achievement Planet | Achievements | Lower-right |
| Education Planet | Education | Lower-left |
| Contact Planet | Contact | Left |

Planet positions shall be adjustable to achieve visual balance and avoid overlap.

## 5.5 Planet Visual Design

Each planet shall have:

- Unique geometry.
- Unique surface texture.
- Subtle facial features.
- Individual rotation.
- Individual idle behaviour.
- Interactive eye movement.
- Hover and selection responses.

All planets shall follow the same Cosmic Purple art direction.

## 5.6 Professional Living Planets

The planets must look like sophisticated sci-fi objects with subtle character-like expressions.

They must not resemble exaggerated cartoon characters.

### Facial Design

- Eyes integrated into the surface.
- Natural blinking.
- Small gaze movements.
- Subtle expressions.
- Minimal mouth details where appropriate.

### Idle Animation

- Slow planetary rotation.
- Gentle floating.
- Occasional blinking.
- Subtle eye movement.
- Soft ambient glow.

### Hover Animation

- Eyes notice the cursor.
- Eye movement follows the cursor subtly.
- Surface glow increases slightly.
- Planet receives a restrained highlight.

### Click Animation

- Eyes focus on the visitor.
- Planet becomes visually active.
- Selection glow appears.
- Character reacts.
- Camera moves toward the selected planet.
- Corresponding window opens.

## 5.7 Planet Personalities

| Planet | Personality | Visual Behaviour |
|---|---|---|
| About | Welcoming | Soft gaze and gentle expression |
| Skills | Analytical | Curious eye movement |
| Projects | Creative | More energetic surface animation |
| Achievements | Confident | Stable and composed expression |
| Education | Knowledge-oriented | Calm, observant expression |
| Contact | Approachable | Friendly gaze and subtle blink |

Personalities must be communicated through subtle animation, not exaggerated facial expressions.

---

# 6. MINI LIKHITHA CHARACTER DESIGN

## 6.1 Character Concept

Mini Likhitha is the main guide of the galaxy.

The character shall be a personalized low-poly astronaut based on a photograph supplied by the portfolio owner.

The model must retain recognizable visual characteristics from the approved reference.

## 6.2 Appearance

- Low-poly 3D game character.
- Astronaut suit.
- Midnight navy base.
- Purple and violet details.
- Lavender highlights.
- Electric-blue accents.
- Premium helmet design.
- Subtle glowing suit elements.

The character must fit naturally into the galaxy environment.

## 6.3 Character Animations

| Animation | Description | Trigger |
|---|---|---|
| Idle Floating | Gentle floating movement | Default |
| Waving | Greets the visitor | First interaction |
| Pointing | Points to a planet | Navigation guidance |
| Thinking | Small thinking movement | Processing |
| Explaining | Natural hand gestures | Explaining content |
| Flying | Travels through space | Planet selection |
| Portal Entry | Enters a portal | Opening section |
| Celebrating | Celebratory movement | Mission completion |
| Returning | Flies back | Closing a section |

Animations shall be selected based on the interaction context.

## 6.4 Character Placement

The character should not permanently occupy the centre of the screen.

It should:

- Float near the galaxy.
- Move toward selected planets.
- Point toward important objects.
- Stay clear of important text.
- Avoid blocking navigation.
- Return to a comfortable idle position.

## 6.5 Character Interaction Menu

Clicking Mini Likhitha shall open a compact contextual menu.

Example options:

- Tell me about yourself.
- Show me your projects.
- Explore your skills.
- Show achievements.
- Start a recruiter mission.

The menu shall remain optional.

Visitors must always be able to navigate directly.

---

# 7. DIALOGUE AND SPEECH BUBBLE DESIGN

## 7.1 Overview

Mini Likhitha shall communicate using 2D speech bubbles.

The bubbles shall be positioned relative to the character's head.

## 7.2 Visual Style

- Rounded corners.
- Translucent dark-purple background.
- Lavender border or subtle glow.
- Small pointer.
- Readable text.
- Smooth appearance and disappearance.

## 7.3 Dialogue Sequence

The system shall follow this sequence:

1. Interaction trigger occurs.
2. Three animated dots appear.
3. Dots disappear.
4. Message appears with a subtle typing effect.
5. Character animation matches the message.
6. Bubble disappears or waits for the next interaction.

There shall be no text displayed while the loading dots are active.

## 7.4 Contextual Dialogue

Examples:

| Context | Suggested Dialogue |
|---|---|
| First visit | Welcome to my universe! |
| About Planet | Let me introduce myself. |
| Skills Planet | Here's what I've been learning. |
| Project Planet | Let's explore what I've built. |
| Achievement Planet | Here are some milestones from my journey. |
| Education Planet | Here's my academic journey. |
| Contact Planet | Want to connect? Let's talk. |
| Returning visitor | You're back! Ready to explore another part? |
| Mission complete | Mission accomplished! |

Messages shall be configurable and associated with application state.

## 7.5 Skip Controls

Visitors must be able to:

- Skip the current message.
- Skip the introduction.
- Skip the guided tour.
- Open full information immediately.

The system shall not force visitors to wait through animations.

---

# 8. DESKTOP INTERFACE DESIGN

## 8.1 Overview

The desktop interface represents the operating system aspect of LIKHITHA.OS.

It shall provide a familiar application-window experience within the 3D environment.

## 8.2 Desktop Layout

The desktop shall contain:

- Galaxy background.
- Floating application windows.
- Navigation dock.
- Optional status information.
- Character.
- Contextual interface elements.

## 8.3 Dock Design

The dock shall contain:

| Icon | Application |
|---|---|
| Home | Galaxy Overview |
| About | About Me |
| Skills | Skill Lab |
| Projects | ProjectVerse |
| Achievements | Achievement Vault |
| LIKHI Bot | AI Assistant |
| Recruiter Quest | Missions |
| Settings | Preferences |
| Resume | Resume Document |

The dock shall use a translucent dark surface with subtle purple highlights.

## 8.4 Dock Interactions

- Hover displays the application name.
- Click opens the application.
- Active application receives a highlight.
- Repeated clicks may focus an existing window.
- Minimized applications can be restored.

The dock shall remain compact and must not obstruct the 3D environment.

## 8.5 Floating Application Windows

Each application shall open in a reusable floating window.

### Window Header

- Application icon.
- Window title.
- Minimize button.
- Maximize button.
- Close button.

### Window Body

Displays the relevant portfolio module.

### Window Behaviour

- Draggable on desktop.
- Resizable where appropriate.
- Supports multiple windows.
- Active window appears above inactive windows.
- Minimized windows remain available through the dock.
- Maximized windows use available viewport space.
- Closing a window restores the appropriate navigation state.

## 8.6 Mobile Behaviour

On mobile:

- Floating windows become full-screen panels.
- Dragging is not required.
- Navigation dock becomes a compact bottom navigation or menu.
- 3D quality is reduced where needed.
- Important actions remain accessible.

---

# 9. PORTFOLIO MODULE DESIGNS

# 9.1 ABOUT ME – ABOUT PLANET

## Purpose

Present the portfolio owner's background, interests and aspirations.

## Layout

- Professional photograph.
- Name and role.
- Short introduction.
- Education summary.
- Interests.
- Learning journey.
- Career aspirations.
- Resume shortcut.

## Design

Use a clean profile panel with a subtle purple background, readable typography and limited decoration.

The section should feel professional rather than overly futuristic.

# 9.2 SKILL LAB – SKILLS PLANET

## Purpose

Present technical skills and learning areas.

## Categories

- Programming Languages.
- Web Development.
- AI and Machine Learning.
- Data Analytics.
- Databases.
- Tools and Platforms.

## Layout

Each skill shall display:

- Skill name.
- Category.
- Short description.
- Optional project evidence.
- Optional proficiency description.

Avoid arbitrary percentages or misleading skill bars.

Skill levels may be described honestly, for example:

- Beginner.
- Familiar.
- Working knowledge.
- Intermediate.

These labels should be editable and used only when accurate.

## Interaction

Selecting a skill may display related projects.

# 9.3 PROJECTVERSE – PROJECT PLANET

## Purpose

This is the most important portfolio module for recruiters.

It shall present projects in a detailed and structured format.

## Project Listing Layout

Each project card shall contain:

- Project thumbnail.
- Project title.
- Short description.
- Category.
- Project status.
- Technology tags.
- View details action.
- GitHub link where available.
- Live demo link where available.

## Project Detail Layout

Each project detail window shall support:

1. Project overview.
2. Problem statement.
3. Objectives.
4. Proposed solution.
5. Features.
6. Technology stack.
7. System architecture.
8. Implementation details.
9. Screenshots.
10. Challenges.
11. Results.
12. Future improvements.
13. GitHub repository.
14. Live demonstration.

Not every project will necessarily have all these sections. Missing information shall not be fabricated.

## Initial Project Content

The initial portfolio may include:

- EUNOIA – emotional support and regret-sharing platform.
- AI-Powered Sports Talent Assessment Platform.
- Power Consumption Monitoring and Optimization Web Application.
- Data Analytics Internship Projects.
- Future machine learning projects.

Each project shall have an accurate status such as completed, in progress, prototype, concept or research.

## Project Filtering

Visitors may filter projects by:

- Category.
- Technology.
- Status.
- Type.

Search shall support project titles and relevant descriptions.

# 9.4 ACHIEVEMENT VAULT – ACHIEVEMENT PLANET

## Purpose

Display milestones, competitions, internships and volunteering activities.

## Layout

Use a timeline or card grid.

Each achievement may contain:

- Title.
- Organization.
- Date.
- Description.
- Event image or certificate.
- Position or result where applicable.

Examples may include:

- Failathon VIT.
- R&D Hackathon VIT.
- TechXplore AI&DS.
- Smart India Hackathon participation.
- SkillCraft Technology internship.
- Google Cloud Arcade milestones.
- NSS volunteering.
- ISRO volunteering.

Information must accurately distinguish awards, participation, volunteering and milestones.

# 9.5 EDUCATION – EDUCATION PLANET

## Purpose

Present academic background.

## Layout

- Institution.
- Degree.
- Specialization.
- Academic timeline.
- Relevant academic interests.
- Optional achievements.

The layout shall use a vertical timeline or education cards.

# 9.6 CONTACT STATION – CONTACT PLANET

## Purpose

Allow recruiters and visitors to connect.

## Layout

- Professional email address.
- LinkedIn profile.
- GitHub profile.
- Resume download.
- Optional contact links.

The portfolio shall not require visitors to create an account or submit personal information to access these links.

External links shall open safely.

---

# 10. LIKHI Bot INTERFACE DESIGN

## 10.1 Purpose

LIKHI Bot shall act as an AI-powered assistant that answers questions about the portfolio.

## 10.2 Interface

The assistant shall open in a floating window.

Components:

- Assistant header.
- Character icon.
- Conversation area.
- Suggested questions.
- Message input.
- Send button.
- Loading indicator.

## 10.3 Suggested Questions

- What projects has Likhitha worked on?
- Which technologies does she know?
- Tell me about her hackathon experience.
- What is her educational background?
- Where can I find her GitHub?
- How can I contact her?

## 10.4 Interaction

1. Visitor opens LIKHI Bot.
2. Assistant displays a welcome message.
3. Visitor asks a question.
4. Frontend sends the message to the backend.
5. Backend retrieves relevant portfolio information.
6. AI provider generates a response using that context.
7. Response appears in the conversation.

## 10.5 Error State

If the AI service is unavailable, the interface shall provide a friendly error message and keep the rest of the portfolio accessible.

---

# 11. RECRUITER QUEST DESIGN

## 11.1 Purpose

Recruiter Quest is an optional gamified exploration feature.

It encourages visitors to explore important sections without forcing them to complete tasks.

## 11.2 Example Missions

| Mission | Completion Condition |
|---|---|
| Meet the Explorer | Open About |
| Explore the Skill Lab | Open Skills |
| Discover a Project | Open a project detail |
| Find a Milestone | Open Achievements |
| Connect | Open Contact |
| Download the Resume | Trigger resume download |

Mission completion shall be based on actual application interactions.

The system must not claim a resume was downloaded if only the resume window was opened.

## 11.3 Rewards

Possible rewards:

- Explorer badge.
- Project Explorer badge.
- Skill Investigator badge.
- Achievement Hunter badge.
- Mission Complete badge.

Rewards are decorative and shall not block access to information.

## 11.4 Progress Tracking

Initially, mission progress shall be stored locally for the current visitor session or browser preference where appropriate.

No visitor account is required.

---

# 12. SETTINGS INTERFACE DESIGN

## 12.1 Purpose

Allow visitors to customize their experience.

## 12.2 Settings

- Sound on/off.
- Reduced motion.
- Graphics quality.
- Particle intensity.
- Character guidance on/off.
- Guided introduction on/off.
- Interface preferences.

Settings shall be accessible through a floating application window.

The system shall respect operating-system reduced-motion preferences by default where possible.

---

# 13. ADMIN CONTROL CENTER DESIGN

## 13.1 Purpose

The Control Center is a private interface that allows authorized administrators to update the portfolio without changing application code.

It shall be separate from the normal visitor experience.

## 13.2 Access Design

Public visitors shall not encounter a login or signup screen.

The `/admin` route shall initiate Google identity verification.

After identity verification:

- Backend retrieves the verified email.
- Backend compares it against the private administrator email allowlist.
- Authorized emails receive access.
- Other emails receive an access-denied response.

The website shall not request or store Google account passwords.

The administrator email list shall be maintained in server-side configuration.

## 13.3 Admin Entry Screen

The initial admin page shall be minimal.

It shall display:

**LIKHITHA.OS CONTROL CENTER**

*Private administrative access.*

Button: **Continue with Google**

Small supporting text:

*Access is restricted to approved administrator accounts.*

This page is only accessible through the private admin route and is not part of public navigation.

## 13.4 Access Denied Screen

When a non-authorized account attempts access:

- Display a clear access-denied message.
- Do not display the admin dashboard.
- Do not expose the administrator email list.
- Provide a safe option to return to the public portfolio.

Suggested message:

**Access Restricted**

This Google account does not have administrative permissions.

Return to Portfolio.

## 13.5 Admin Dashboard Layout

The Control Center shall use a professional dashboard design.

### Sidebar

- Overview.
- Projects.
- Skills.
- Achievements.
- Education.
- Experience.
- Profile.
- Resume.
- Media Library.
- Audit Logs.
- Logout.

### Main Dashboard

Display:

- Total projects.
- Published projects.
- Draft projects.
- Skills count.
- Achievements count.
- Recent updates.
- Quick actions.

These values shall come from the database.

## 13.6 Dashboard Visual Design

The admin dashboard shall use a restrained version of the Cosmic Purple theme.

Recommended design:

- Dark navy sidebar.
- Deep purple header accents.
- Clear content cards.
- Minimal glow.
- High readability.
- Consistent spacing.
- Accessible form controls.

Unlike the public galaxy experience, the Control Center shall prioritize productivity over visual effects.

---

# 14. ADMIN CONTENT MANAGEMENT DESIGN

## 14.1 Project Manager

The Project Manager is the most important administrative feature.

It shall allow administrators to add, view, edit, publish, unpublish and delete projects.

## 14.2 Project List Screen

Display a table or responsive list containing:

| Column | Description |
|---|---|
| Project | Project title |
| Category | Project category |
| Status | Completed, in progress, prototype, concept or research |
| Visibility | Draft, published or unpublished |
| Updated | Last update |
| Actions | Edit, view, publish, delete |

Filters:

- All.
- Published.
- Draft.
- Unpublished.
- By category.

Search shall support project titles.

## 14.3 Add Project Screen

The form shall contain the following fields:

### Basic Information

- Project title.
- Project slug.
- Short description.
- Full description.
- Project category.

### Project Details

- Problem statement.
- Objectives.
- Proposed solution.
- Features.
- Implementation details.
- Challenges.
- Results.
- Future improvements.

### Technical Details

- Technology stack.
- Programming languages.
- Frameworks.
- Databases.
- Tools.

### Links

- GitHub repository URL.
- Live demo URL.
- Documentation URL.

### Media

- Project thumbnail.
- Screenshots.
- Architecture diagram.
- Demo images.

### Status

- Project status.
- Publication status.
- Display order.

## 14.4 Project Form Actions

The form shall provide:

- Save Draft.
- Publish.
- Preview.
- Cancel.

For existing projects, it shall also provide:

- Update.
- Unpublish.
- Delete.

## 14.5 Edit Project Behaviour

1. Administrator opens Projects.
2. Administrator selects a project.
3. Existing project information is loaded from the backend.
4. Form fields are populated.
5. Administrator modifies required fields.
6. Frontend validates input.
7. Backend validates input again.
8. Database record is updated.
9. Success message appears.
10. Public content cache is refreshed.

The update shall not require source-code changes or a frontend rebuild.

## 14.6 Delete Project Behaviour

Deletion shall require confirmation.

Suggested confirmation:

**Delete this project?**

This action will remove the project from the portfolio. Continue?

Where practical, implement soft deletion or a recovery mechanism before permanent deletion.

## 14.7 Preview Behaviour

The Preview action shall display how the project will appear to public visitors.

Draft previews must require an active authorized admin session and must never be exposed through public project endpoints.

---

# 15. OTHER ADMIN MODULES

## 15.1 Skills Manager

Administrators shall be able to:

- Add a skill.
- Edit a skill.
- Delete a skill.
- Assign a category.
- Add a description.
- Link relevant projects.
- Change display order.

## 15.2 Achievement Manager

Administrators shall be able to:

- Add achievements.
- Edit existing records.
- Add organization details.
- Add dates.
- Add descriptions.
- Upload supporting images.
- Publish or unpublish records.

## 15.3 Education Manager

Administrators shall be able to:

- Add education records.
- Edit academic details.
- Change timelines.
- Add descriptions.
- Update display order.

## 15.4 Experience Manager

Administrators shall be able to:

- Add internships.
- Add volunteering.
- Add roles.
- Edit descriptions.
- Add dates.
- Add relevant links.

## 15.5 Profile Manager

Administrators shall be able to update:

- Name.
- Introduction.
- Profile photograph.
- Professional role.
- Biography.
- Email.
- LinkedIn.
- GitHub.
- Other public profile links.

## 15.6 Resume Manager

Administrators shall be able to:

- Upload a new resume.
- Replace the existing resume.
- Update resume metadata.
- Preview the file.
- Set the current public resume.

## 15.7 Media Manager

Administrators shall be able to:

- Upload media.
- View uploaded files.
- Search media.
- Select images for projects.
- Replace images.
- Delete unused media.

The system shall validate media types and sizes.

## 15.8 Audit Log Screen

The system shall display administrative actions.

Possible fields:

- Administrator email.
- Action.
- Resource.
- Date and time.
- Result.

Sensitive credentials and tokens shall never be displayed.

---

# 16. COMPLETE ADMIN WORKFLOW

## 16.1 Authentication Workflow

```mermaid
flowchart TD
    A[Open /admin] --> B[Continue with Google]
    B --> C[Google Identity Verification]
    C --> D[Backend Validates Identity]
    D --> E[Read Verified Email]
    E --> F{Email in Admin Allowlist?}

    F -->|Yes| G[Create Secure Admin Session]
    G --> H[Open Control Center]

    F -->|No| I[Access Denied]
    I --> J[Return to Public Portfolio]
```

## 16.2 Content Update Workflow

```mermaid
flowchart TD
    A[Open Admin Dashboard] --> B[Select Content Module]
    B --> C[Select Add or Edit]
    C --> D[Display Content Form]
    D --> E[Enter or Modify Information]
    E --> F[Validate Input]
    F --> G{Valid?}

    G -->|No| H[Show Validation Errors]
    H --> E

    G -->|Yes| I[Submit to Backend]
    I --> J[Check Admin Session]
    J --> K[Validate Data on Server]
    K --> L[Save to Database]
    L --> M[Refresh Admin Data]
    M --> N[Refresh Public Content Cache]
    N --> O[Display Success]
```

## 16.3 Public Visibility Workflow

```mermaid
flowchart TD
    A[Portfolio Visitor] --> B[Request Project Data]
    B --> C[Public Projects API]
    C --> D[Database Query]
    D --> E{Published?}
    E -->|Yes| F[Return Project]
    E -->|No| G[Exclude Project]
    F --> H[Display on Portfolio]
```

---

# 17. USER EXPERIENCE AND INTERACTION DESIGN

## 17.1 First-Time Visitor Experience

1. Visitor opens LIKHITHA.OS.
2. Landing page appears.
3. Professional introduction is displayed.
4. Visitor selects Enter My Universe.
5. Galaxy scene loads.
6. Mini Likhitha appears and greets the visitor.
7. Visitor can select a planet or use the dock.
8. Selected content opens.
9. Visitor explores projects and other information.
10. Visitor can return to the galaxy at any time.

## 17.2 Recruiter Experience

The recruiter should be able to:

1. Open the portfolio.
2. Access projects immediately.
3. Read project details.
4. Inspect technologies and implementation.
5. Review skills and experience.
6. Download the resume.
7. Access contact links.

The recruiter must not be forced to:

- Sign up.
- Provide an email address.
- Complete a mission.
- Interact with the character.
- Watch an introduction.
- Navigate through every planet.

## 17.3 Returning Visitor Experience

During a session, the application may track previously explored sections.

On returning to the galaxy, Mini Likhitha may provide a contextual message.

The system shall avoid repetitive dialogue.

Cross-session personal tracking is optional and shall not be required for the initial release.

---

# 18. RESPONSIVE DESIGN

## 18.1 Desktop

Desktop provides the full experience.

Features:

- Full 3D galaxy.
- Floating windows.
- Draggable panels.
- Full navigation dock.
- Character animations.
- High-quality effects where supported.

## 18.2 Tablet

Tablet layout shall:

- Preserve the galaxy.
- Simplify complex animations.
- Use adaptive window sizing.
- Support touch interaction.
- Reduce particle effects when necessary.

## 18.3 Mobile

Mobile layout shall prioritize content and usability.

Features:

- Optimized 3D scene.
- Reduced model and texture complexity.
- Touch-friendly planet selection.
- Full-screen application panels.
- Compact navigation.
- Simplified character movement.
- Clear project cards.
- Accessible resume and contact actions.

## 18.4 Responsive Design Rules

- Avoid horizontal scrolling.
- Maintain readable text.
- Maintain sufficient touch target size.
- Prevent character overlays from covering content.
- Preserve access to all important modules.
- Avoid requiring hover interactions on touch devices.

---

# 19. ACCESSIBILITY DESIGN

The application shall support:

- Keyboard navigation.
- Visible focus indicators.
- Appropriate text contrast.
- Screen-reader labels.
- Reduced-motion settings.
- Alternative text for images.
- Accessible buttons.
- Logical heading hierarchy.
- Direct content access without 3D interaction.

Animations shall never be the only way to communicate important information.

The portfolio shall remain usable when motion effects are disabled.

---

# 20. ANIMATION AND TRANSITION SPECIFICATIONS

## 20.1 Animation Principles

Animations shall be:

- Smooth.
- Purposeful.
- Consistent.
- Context-aware.
- Non-blocking.
- Performance-conscious.

## 20.2 Main Transitions

| Interaction | Animation |
|---|---|
| Landing to Galaxy | Cinematic camera transition |
| Planet Hover | Subtle glow and gaze |
| Planet Selection | Camera movement and selection glow |
| Window Opening | Scale and fade |
| Window Closing | Fade and shrink |
| Character Greeting | Wave |
| Character Travel | Curved flight path |
| Portal Entry | Portal effect |
| Mission Completion | Celebration |
| Returning to Galaxy | Reverse camera transition |

## 20.3 Animation Performance

The system shall avoid running unnecessary animation loops.

It shall support:

- Reduced-motion mode.
- Adaptive graphics quality.
- Optimized rendering.
- Mobile-specific animation settings.

---

# 21. DESIGN SYSTEM COMPONENTS

The frontend shall maintain a reusable component library.

## 21.1 Core Components

- Button.
- Icon button.
- Navigation dock.
- Floating window.
- Modal.
- Tooltip.
- Toast notification.
- Search input.
- Filter.
- Tabs.
- Card.
- Badge.
- Form field.
- Upload field.
- Confirmation dialog.
- Loading indicator.
- Empty state.
- Error state.

## 21.2 Galaxy Components

- Galaxy scene.
- Central star.
- Planet.
- Planet orbit.
- Star field.
- Nebula.
- Particle system.
- Camera controller.
- Portal.

## 21.3 Character Components

- Mini Likhitha model.
- Animation controller.
- Speech bubble.
- Dialogue controller.
- Character menu.
- Interaction trigger.

## 21.4 Admin Components

- Admin sidebar.
- Dashboard card.
- Data table.
- Project editor.
- Skill editor.
- Achievement editor.
- Education editor.
- Profile editor.
- Media uploader.
- Publish controls.
- Audit log table.

Components shall be reusable and should follow shared design tokens.

---

# 22. CONTENT AND DESIGN CONFIGURATION

## 22.1 Dynamic Content

Portfolio information shall be stored in PostgreSQL and retrieved through backend APIs.

The following content must not be hardcoded into the visual components:

- Projects.
- Skills.
- Achievements.
- Education.
- Experience.
- Profile details.
- Public links.
- Resume information.

## 22.2 Editable Character Dialogue

Character dialogue may initially be stored as configuration data.

It should be structured so that messages can later be managed through the Control Center if required.

## 22.3 Editable Planet Configuration

Planet properties such as:

- Name.
- Section.
- Display order.
- Position.
- Colour accents.
- Animation type.

should be configurable where practical.

The initial implementation may use code-level configuration for complex 3D geometry and animation, while portfolio content remains database-driven.

---

# 23. DESIGN STATES

Every important interface shall define its visual states.

## 23.1 Loading State

- Subtle loading animation.
- Clear loading message where appropriate.
- No unnecessary full-screen blocking.

## 23.2 Empty State

- Clear explanation.
- Optional action.
- No misleading placeholder data.

## 23.3 Error State

- Clear error description.
- Retry action where appropriate.
- Safe navigation.

## 23.4 Success State

- Confirmation message.
- Updated interface.
- No duplicate submissions.

## 23.5 Disabled State

- Clear visual distinction.
- No accidental activation.
- Appropriate explanation where necessary.

---

# 24. DESIGN SECURITY CONSIDERATIONS

The Control Center shall be visually and functionally separated from public content.

The design shall not:

- Display administrator email allowlists.
- Display environment variables.
- Expose credentials.
- Expose unpublished content through public routes.
- Show sensitive server errors.
- Store passwords in browser storage.

Administrative controls shall only be rendered after the backend confirms an authorized session.

Hiding an admin button or route in the frontend is not sufficient security.

---

# 25. DESIGN VALIDATION AND ACCEPTANCE CRITERIA

The design shall be considered successfully implemented when the following conditions are met.

## 25.1 Landing Page

- Professional photograph is visible.
- Introduction is readable.
- Enter Universe works.
- Resume access is available.
- Background effects do not obstruct content.

## 25.2 Galaxy

- Central star is visible.
- All six planets are identifiable.
- Planet selection works.
- Camera transitions are smooth.
- Galaxy navigation remains accessible.

## 25.3 Living Planets

- Planets have distinct appearances.
- Eyes move subtly.
- Natural blinking works.
- Hover interactions work.
- Selection interactions work.
- Visual design remains professional.

## 25.4 Mini Likhitha

- Character matches the approved reference.
- Character uses the selected astronaut design.
- Required animations work.
- Character movement is smooth.
- Character does not obstruct content.

## 25.5 Desktop Interface

- Dock opens applications.
- Windows can be moved.
- Windows can be minimized.
- Windows can be maximized.
- Windows can be restored.
- Windows can be closed.
- Active window ordering works.

## 25.6 Portfolio Modules

- Each module retrieves content from the backend.
- Project details display correctly.
- Skills and achievements display correctly.
- Resume links work.
- Contact links work.

## 25.7 Admin Control Center

- Public visitors can access the portfolio without login.
- Admin route initiates Google identity verification.
- Verified email is checked on the backend.
- Allowlisted emails can access the dashboard.
- Non-allowlisted emails are denied.
- Admin can add projects.
- Admin can edit projects.
- Admin can delete projects.
- Admin can save drafts.
- Admin can publish and unpublish projects.
- Changes persist in the database.
- Published changes appear publicly without a frontend rebuild.
- Unauthorized users cannot call admin APIs successfully.

## 25.8 Responsive Design

- Desktop layout works.
- Tablet layout works.
- Mobile layout works.
- Essential content remains accessible.
- Touch interactions work.

## 25.9 Accessibility

- Keyboard navigation works.
- Reduced motion works.
- Text remains readable.
- 3D failure does not prevent access to portfolio content.

---

# 26. DESIGN IMPLEMENTATION PRIORITIES

Implementation shall prioritize functional foundations before advanced visual effects.

| Priority | Module | Importance |
|---|---|---|
| P0 | Application foundation | Critical |
| P0 | Landing page | Critical |
| P0 | Portfolio content database | Critical |
| P0 | Public project display | Critical |
| P0 | Admin authentication | Critical |
| P0 | Admin project CRUD | Critical |
| P1 | Galaxy environment | High |
| P1 | Planet interactions | High |
| P1 | Desktop window manager | High |
| P1 | Portfolio modules | High |
| P1 | Character system | High |
| P2 | Advanced planet expressions | Medium |
| P2 | Contextual dialogue | Medium |
| P2 | LIKHI Bot | Medium |
| P2 | Recruiter Quest | Medium |
| P3 | Advanced visual effects | Optional |
| P3 | Additional admin modules | Optional |

The admin project management workflow and database-driven public portfolio are essential features, not optional enhancements.

---

# 27. FINAL DESIGN PRINCIPLES

The complete LIKHITHA.OS experience shall follow these principles:

1. **Immersive but professional:** The galaxy should create visual impact without sacrificing readability.
2. **Interactive but intuitive:** Every interaction should have a clear purpose.
3. **Character-driven but optional:** Mini Likhitha guides visitors but never blocks access.
4. **Distinct but consistent:** Every planet has an identity while following the same visual language.
5. **Dynamic content:** Portfolio updates must come from the database.
6. **Private administration:** Only allowlisted, verified identities can manage content.
7. **Recruiter-friendly:** Projects and resume must be easy to access.
8. **Responsive:** The experience must adapt to desktop, tablet and mobile.
9. **Accessible:** Essential information must not depend on animations.
10. **Maintainable:** Design components must be reusable and modular.

---

# 28. CONCLUSION

LIKHITHA.OS is designed as a personal digital universe that combines an interactive 3D galaxy, a desktop-style application environment, a personalized astronaut guide and a database-driven portfolio.

The public experience focuses on exploration, visual storytelling and professional presentation.

The private Control Center provides a secure way to maintain portfolio content. Authorized administrators can create, edit, publish and manage projects and other information without changing source code.

The design balances immersive interaction with practical usability. Recruiters can quickly access projects, skills, achievements, education, contact information and the resume without being forced to participate in the optional exploration experience.

This Project Design Report establishes the visual and interaction baseline for implementation.

**End of Project Design Report – Version 1.0**