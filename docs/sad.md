# SYSTEM ARCHITECTURE DESIGN (SAD)

# LIKHITHA.OS
### An Interactive 3D Personal Portfolio and Private Content Management System

**Document Version:** 1.0  
**Document Status:** Initial Architecture Baseline  
**Project Type:** Full-Stack Web Application  
**Prepared For:** Sai Likhitha  
**Academic Program:** B.Tech – Artificial Intelligence and Data Science  
**Institution:** Vishnu Institute of Technology, Bhimavaram

---

# DOCUMENT CONTROL

| Field | Details |
|---|---|
| Project Name | LIKHITHA.OS |
| Document Name | System Architecture Design |
| Version | 1.0 |
| Reference Document | SRS Version 1.1 |
| Architecture Style | Modular Client-Server Architecture |
| Frontend | React + TypeScript |
| 3D Engine | Three.js with React Three Fiber |
| Backend | Node.js + Express + TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Admin Identity Provider | Google OAuth 2.0 / OpenID Connect |
| Primary Interface Theme | Cosmic Purple |

## Revision History

| Version | Description |
|---|---|
| 1.0 | Initial architecture design based on SRS Version 1.1 |

---

# 1. INTRODUCTION

## 1.1 Purpose

This System Architecture Design document describes the technical architecture, components, technologies, communication mechanisms, data structures and implementation approach for LIKHITHA.OS.

It translates the functional and non-functional requirements defined in the SRS into a practical software architecture.

The document establishes:

- Overall system architecture.
- Technology stack.
- Frontend architecture.
- Backend architecture.
- Database architecture.
- 3D rendering architecture.
- Character interaction architecture.
- Admin authentication and authorization.
- Content management architecture.
- API design.
- Security architecture.
- Deployment architecture.
- Project folder structure.
- Development and testing guidelines.

It shall serve as the primary technical reference during implementation.

## 1.2 Architectural Objectives

The architecture must achieve the following objectives:

1. Create an immersive and interactive 3D portfolio.
2. Maintain professional performance across devices.
3. Separate public and administrative functionality.
4. Allow authorized administrators to manage content without modifying source code.
5. Protect private credentials and administrative operations.
6. Maintain persistent portfolio information using a database.
7. Support future modules without requiring major architectural changes.
8. Maintain reusable and modular code.
9. Provide a responsive interface.
10. Keep essential portfolio information accessible even when 3D functionality is unavailable.

## 1.3 Architectural Principles

The system shall follow these principles:

- Separation of concerns.
- Modular development.
- Component reusability.
- Backend-controlled authorization.
- Database-driven content.
- Secure credential management.
- Responsive design.
- Progressive loading.
- Performance optimization.
- Maintainability.
- Accessibility.
- Graceful error handling.

---

# 2. SYSTEM ARCHITECTURE OVERVIEW

## 2.1 Selected Architecture

LIKHITHA.OS shall use a **modular client-server architecture**.

The system will contain three primary layers:

1. Presentation Layer.
2. Application Layer.
3. Data Layer.

Additional services will support 3D rendering, administrator identity verification, AI integration and media storage.

## 2.2 High-Level Architecture

```mermaid
flowchart TB
    U[Users]

    subgraph CLIENT[Presentation Layer]
        F[React Frontend]
        G[3D Galaxy Environment]
        W[Desktop Window Manager]
        P[Portfolio Modules]
        A[Admin Control Center]
    end

    subgraph SERVER[Application Layer]
        API[Express REST API]
        AUTH[Admin Authentication]
        ACL[Email Allowlist Authorization]
        CMS[Content Management Services]
        AI[AI Assistant Service]
    end

    subgraph DATA[Data Layer]
        DB[(PostgreSQL Database)]
        FS[Media Storage]
        ENV[Server Environment Secrets]
    end

    GOOGLE[Google Identity Provider]
    OPENAI[AI Provider]

    U --> F
    F --> G
    F --> W
    F --> P
    F --> A

    F --> API
    API --> AUTH
    AUTH --> GOOGLE
    AUTH --> ACL
    ACL --> ENV

    API --> CMS
    CMS --> DB
    CMS --> FS

    API --> AI
    AI --> OPENAI
```

## 2.3 Architecture Description

### Presentation Layer

Responsible for:

- Rendering the user interface.
- Displaying the galaxy.
- Handling user interactions.
- Managing planets and character animations.
- Displaying portfolio content.
- Managing floating windows.
- Rendering the Control Center.

### Application Layer

Responsible for:

- Processing API requests.
- Retrieving and updating portfolio data.
- Validating incoming information.
- Verifying administrator identity.
- Enforcing authorization.
- Managing sessions.
- Handling media uploads.
- Communicating with AI services.

### Data Layer

Responsible for:

- Storing project information.
- Storing skill information.
- Storing achievements.
- Storing education records.
- Storing profile information.
- Storing administrative activity logs.
- Managing uploaded media references.

---

# 3. TECHNOLOGY STACK

The following stack is recommended as the initial implementation baseline.

## 3.1 Frontend Technologies

| Technology | Purpose |
|---|---|
| React | Component-based frontend |
| TypeScript | Type safety |
| Vite | Development server and build tool |
| Three.js | 3D rendering engine |
| React Three Fiber | React integration for Three.js |
| Drei | Reusable 3D helpers |
| GSAP | Smooth animations and transitions |
| Tailwind CSS | Styling and responsive layouts |
| Zustand | Global application state |
| React Router | Client-side navigation |
| TanStack Query | Server data fetching and caching |
| React Hook Form | Form management |
| Zod | Input validation |
| Framer Motion | 2D interface animations |

### Technology Selection Rationale

**React:** Provides reusable components and supports modular application development.

**TypeScript:** Reduces common programming errors and improves maintainability.

**Vite:** Provides a fast development environment and optimized production builds.

**Three.js:** Provides the core WebGL-based 3D rendering capabilities.

**React Three Fiber:** Allows the galaxy and 3D objects to be represented using React components.

**Drei:** Provides helpers for camera controls, loading assets and common 3D operations.

**GSAP:** Handles cinematic camera transitions, character movement and coordinated animations.

**Tailwind CSS:** Supports consistent styling and responsive layouts.

**Zustand:** Manages shared application state without introducing unnecessary complexity.

**TanStack Query:** Manages API requests, loading states, caching and server-data synchronization.

## 3.2 Backend Technologies

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| TypeScript | Backend type safety |
| Prisma ORM | Database access |
| Zod | Request validation |
| Google OAuth / OpenID Connect | Administrator identity verification |
| Secure server-side sessions | Admin session management |
| Multer | File upload handling |
| Helmet | HTTP security headers |
| Express Rate Limit | Request rate limiting |

## 3.3 Database

**Selected Database: PostgreSQL**

PostgreSQL shall store structured portfolio information.

Reasons for selection:

- Reliable relational data storage.
- Structured relationships between entities.
- Transaction support.
- Strong data consistency.
- Suitable for content management.
- Supports future expansion.

**ORM: Prisma**

Prisma shall manage database models, queries and migrations.

## 3.4 Media Storage

Project screenshots, profile photographs, resume files and other media should be stored using an object storage service.

Recommended approach:

- Use an S3-compatible object storage service or equivalent.
- Store file metadata and storage references in PostgreSQL.
- Avoid storing large images directly in database records.
- Validate uploaded file formats and sizes.
- Restrict upload operations to authorized administrators.

## 3.5 AI Integration

LIKHI Bot shall communicate with an AI provider through the backend.

The frontend must never directly access a private AI API key.

The initial assistant should use structured portfolio data as its knowledge source.

Retrieval-Augmented Generation (RAG) may be introduced later if the portfolio's information becomes too large for straightforward structured context retrieval.

---

# 4. FRONTEND ARCHITECTURE

## 4.1 Frontend Structure

The frontend shall be organized into independent modules.

```text
Frontend
│
├── Application Core
│   ├── App
│   ├── Router
│   ├── Global Providers
│   └── Error Boundaries
│
├── Landing
│   ├── Landing Page
│   ├── Profile Section
│   └── Entry Transition
│
├── Galaxy
│   ├── Galaxy Scene
│   ├── Central Star
│   ├── Planet System
│   ├── Camera Controller
│   └── Particle Environment
│
├── Character
│   ├── Mini Likhitha
│   ├── Animation Controller
│   ├── Dialogue System
│   └── Character Interaction
│
├── Desktop
│   ├── Window Manager
│   ├── Dock
│   ├── Widgets
│   └── Application Windows
│
├── Portfolio Modules
│   ├── About
│   ├── Skills
│   ├── Projects
│   ├── Achievements
│   ├── Education
│   └── Contact
│
├── AI Assistant
│   ├── LIKHI Bot Interface
│   └── Conversation Components
│
├── Recruiter Quest
│   ├── Missions
│   ├── Progress
│   └── Rewards
│
├── Admin
│   ├── Admin Route
│   ├── Admin Dashboard
│   ├── Project Manager
│   ├── Skill Manager
│   ├── Achievement Manager
│   ├── Education Manager
│   ├── Profile Manager
│   └── Media Manager
│
└── Shared
    ├── Components
    ├── Hooks
    ├── Types
    ├── Utilities
    └── Styles
```

## 4.2 Component-Based Architecture

Every major feature shall be implemented as a reusable component or module.

For example:

- Planet component.
- Character component.
- Speech bubble component.
- Floating window component.
- Project card component.
- Admin form component.
- Navigation dock component.

Components shall not directly contain unrelated business logic.

## 4.3 Routing Architecture

Recommended routes:

| Route | Purpose | Access |
|---|---|---|
| `/` | Landing page | Public |
| `/universe` | Galaxy environment | Public |
| `/about` | About section | Public |
| `/projects` | Project showcase | Public |
| `/skills` | Skills section | Public |
| `/achievements` | Achievements | Public |
| `/education` | Education | Public |
| `/contact` | Contact section | Public |
| `/admin` | Control Center | Authorized administrators only |

The public website shall not display a login or signup screen.

The `/admin` route shall be a private entry point.

The actual access restriction shall be enforced by the backend rather than relying on frontend route protection alone.

## 4.4 State Management

Zustand shall manage shared client-side application state.

Recommended stores:

### Galaxy Store

Stores:

- Selected planet.
- Camera state.
- Current galaxy mode.
- Planet interaction state.

### Window Store

Stores:

- Open windows.
- Active window.
- Minimized windows.
- Maximized window.
- Window positions.

### Character Store

Stores:

- Current character animation.
- Dialogue state.
- Selected planet.
- Character position.
- Interaction context.

### UI Store

Stores:

- Theme preferences.
- Sound settings.
- Reduced-motion settings.
- Loading state.

### Admin Store

Stores only the necessary client-side administrative session state.

The backend remains the authority for actual permissions.

Sensitive credentials and OAuth client secrets must never be placed in client-side stores.

## 4.5 Server State Management

TanStack Query shall manage:

- Project retrieval.
- Skill retrieval.
- Achievement retrieval.
- Education retrieval.
- Profile retrieval.
- Admin content operations.
- Cache invalidation after successful updates.

When an administrator publishes a project, the project query cache shall be invalidated or refreshed so the updated content appears correctly.

---

# 5. 3D GALAXY ARCHITECTURE

## 5.1 Overview

The galaxy shall be implemented using Three.js through React Three Fiber.

The galaxy environment shall be an interactive 3D scene.

## 5.2 Galaxy Scene Components

The scene shall contain:

1. Central star.
2. Orbiting planets.
3. Star field.
4. Nebula background.
5. Particle effects.
6. Camera.
7. Lighting.
8. Character.
9. Portal transitions.

## 5.3 Planet Architecture

Each planet shall be implemented as a reusable component with configurable properties.

A planet configuration may contain:

```ts
interface PlanetConfig {
  id: string;
  name: string;
  category: string;
  position: [number, number, number];
  scale: number;
  rotationSpeed: number;
  orbitSpeed: number;
  surfaceTexture: string;
  accentColor: string;
  expressionType: string;
  animationType: string;
}
```

Each planet shall support:

- Idle rotation.
- Orbit movement.
- Eye movement.
- Blinking.
- Hover response.
- Selection response.
- Camera focus.
- Portal transition.

## 5.4 Professional Living Planet Design

The visual design shall follow the approved principle:

**Professional Living Planets – Subtle Expressions, Intelligent Interactions and Cinematic 3D Design.**

The planets must not look like childish cartoon characters.

Each planet shall have:

- Unique surface texture.
- Unique silhouette.
- Subtle eye design.
- Natural blinking.
- Subtle gaze movement.
- Individual animation behaviour.
- Consistent Cosmic Purple visual direction.

## 5.5 Planet Interaction Architecture

Expected interaction:

1. Visitor moves the cursor over a planet.
2. Planet detects the pointer interaction.
3. Eyes subtly follow the cursor.
4. Planet receives a visual highlight.
5. Visitor selects the planet.
6. Camera transitions toward it.
7. Character reacts to the selection.
8. Corresponding application window opens.

The camera transition and UI opening shall be coordinated using application state and animation timelines.

## 5.6 Performance Strategy

The galaxy shall use:

- Optimized geometry.
- Compressed textures.
- Efficient lighting.
- Reusable materials.
- Limited real-time effects.
- Lazy loading.
- Level-of-detail techniques where appropriate.
- Reduced graphics settings for mobile devices.

The system should avoid unnecessary rendering work when the 3D environment is not visible.

---

# 6. MINI LIKHITHA CHARACTER ARCHITECTURE

## 6.1 Overview

Mini Likhitha shall be a personalized low-poly astronaut character.

The character shall be visually based on a photograph provided by the portfolio owner.

The model should maintain a consistent appearance across all animations.

## 6.2 Character Assets

Required assets:

- Character 3D model.
- Astronaut suit.
- Materials and textures.
- Rigged skeleton.
- Animation clips.
- Character interaction points.
- Speech bubble anchor.

Recommended asset format: GLB or GLTF.

## 6.3 Animation System

The animation controller shall support:

| Animation | Trigger |
|---|---|
| Idle Floating | Default state |
| Waving | Greeting |
| Pointing | Showing a planet or feature |
| Thinking | Waiting or processing |
| Explaining | Presenting information |
| Flying | Travelling between locations |
| Portal Entry | Entering a selected section |
| Celebrating | Completing a milestone |
| Returning | Going back to galaxy view |

Animations shall be reusable and controlled through a centralized animation controller.

## 6.4 Character State Machine

```mermaid
stateDiagram-v2
    [*] --> IDLE
    IDLE --> PLANET_SELECTED
    PLANET_SELECTED --> TRAVELLING
    TRAVELLING --> INTRODUCTION
    INTRODUCTION --> EXPLORING
    EXPLORING --> MILESTONE_REACHED
    MILESTONE_REACHED --> RETURNING
    RETURNING --> IDLE

    EXPLORING --> THINKING
    THINKING --> EXPLORING

    EXPLORING --> EXPLAINING
    EXPLAINING --> EXPLORING

    MILESTONE_REACHED --> CELEBRATING
    CELEBRATING --> RETURNING

    INTRODUCTION --> SKIPPED
    SKIPPED --> EXPLORING
```

## 6.5 Dialogue Architecture

Dialogue shall be context-aware.

The system shall consider:

- Selected planet.
- Current application window.
- Current project.
- Visitor navigation state.
- Session exploration history.
- Current interaction.

The character shall not randomly display unrelated messages.

Dialogue shall be represented as data rather than being permanently embedded inside animation components.

Example:

```ts
interface DialogueMessage {
  id: string;
  context: string;
  trigger: string;
  message: string;
  animation: string;
}
```

## 6.6 Speech Bubble Architecture

Speech bubbles shall be implemented as 2D interface overlays.

They shall be anchored to the character's head position using projected 3D coordinates.

The dialogue sequence shall be:

1. Trigger a character interaction.
2. Display three animated loading dots.
3. Remove the loading dots.
4. Display the message with a subtle typing effect.
5. Hide the bubble when the interaction finishes or the visitor skips it.

Speech bubble rendering shall not be embedded as text inside the 3D model.

---

# 7. DESKTOP-STYLE INTERFACE ARCHITECTURE

## 7.1 Overview

The application shall provide a desktop-like environment inside the galaxy experience.

The system shall use a window manager to control multiple floating application windows.

## 7.2 Window Manager Responsibilities

- Create windows.
- Close windows.
- Minimize windows.
- Maximize windows.
- Restore windows.
- Manage active window.
- Manage stacking order.
- Support dragging.
- Support resizing where appropriate.
- Coordinate transitions.

## 7.3 Window Data Model

```ts
interface AppWindow {
  id: string;
  title: string;
  component: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: {
    x: number;
    y: number;
  };
}
```

## 7.4 Window Behaviour

When a visitor selects a planet:

1. The relevant planet becomes active.
2. The camera transitions toward the planet.
3. Character animation begins.
4. The application window opens.
5. The window receives focus.

When a window is closed, the system returns to the galaxy view where appropriate.

On mobile devices, floating windows may become full-screen panels.

---

# 8. BACKEND ARCHITECTURE

## 8.1 Overview

The backend shall use Node.js, Express and TypeScript.

It shall expose REST APIs to the frontend.

The backend shall manage:

- Public portfolio data.
- Administrator identity verification.
- Authorization.
- Session management.
- Content management.
- Media management.
- AI assistant requests.
- Audit logging.

## 8.2 Backend Module Structure

```text
Backend
│
├── Server
│   ├── Application
│   ├── Routes
│   └── Configuration
│
├── Modules
│   ├── Authentication
│   ├── Authorization
│   ├── Projects
│   ├── Skills
│   ├── Achievements
│   ├── Education
│   ├── Experience
│   ├── Profile
│   ├── Resume
│   ├── Media
│   ├── AI Assistant
│   └── Audit Logs
│
├── Middleware
│   ├── Authentication Middleware
│   ├── Authorization Middleware
│   ├── Validation Middleware
│   ├── Error Handler
│   └── Rate Limiter
│
├── Database
│   ├── Prisma Client
│   └── Database Utilities
│
├── Services
│   ├── Google Identity Service
│   ├── Session Service
│   ├── File Storage Service
│   └── AI Service
│
└── Shared
    ├── Types
    ├── Utilities
    └── Constants
```

## 8.3 Layered Backend Design

Each backend module shall follow a consistent structure.

### Route Layer

Receives HTTP requests and connects them to the appropriate controller.

### Controller Layer

Handles request and response processing.

### Service Layer

Contains business logic and application operations.

### Repository / Data Access Layer

Communicates with the database through Prisma.

### Validation Layer

Checks request data using Zod schemas.

This separation shall prevent database operations, authorization rules and business logic from becoming mixed inside route handlers.

---

# 9. DATABASE ARCHITECTURE

## 9.1 Database Selection

PostgreSQL shall be the primary relational database.

Prisma shall be used as the ORM.

## 9.2 Database Entities

The initial database shall contain the following entities:

1. Profile.
2. Project.
3. Project Technology.
4. Skill.
5. Achievement.
6. Education.
7. Experience.
8. Media Asset.
9. Resume.
10. Admin Audit Log.

Administrative email allowlist configuration shall initially be maintained through server-side environment variables.

## 9.3 Entity Relationship Diagram

```mermaid
erDiagram
    PROFILE ||--o{ PROJECT : owns
    PROFILE ||--o{ SKILL : has
    PROFILE ||--o{ ACHIEVEMENT : receives
    PROFILE ||--o{ EDUCATION : completes
    PROFILE ||--o{ EXPERIENCE : gains

    PROJECT ||--o{ PROJECT_TECHNOLOGY : uses
    PROJECT ||--o{ MEDIA_ASSET : contains

    PROFILE ||--o{ MEDIA_ASSET : owns
    PROFILE ||--o{ ADMIN_AUDIT_LOG : records

    PROFILE {
        string id
        string name
        string introduction
        string email
        string github
        string linkedin
    }

    PROJECT {
        string id
        string title
        string slug
        string shortDescription
        string fullDescription
        string status
        string publicationStatus
        datetime createdAt
        datetime updatedAt
    }

    PROJECT_TECHNOLOGY {
        string id
        string projectId
        string technology
    }

    SKILL {
        string id
        string name
        string category
        string description
    }

    ACHIEVEMENT {
        string id
        string title
        string organization
        string description
        datetime date
    }

    EDUCATION {
        string id
        string institution
        string degree
        string specialization
        string startYear
        string endYear
    }

    EXPERIENCE {
        string id
        string organization
        string role
        string description
        datetime startDate
        datetime endDate
    }

    MEDIA_ASSET {
        string id
        string fileName
        string storageKey
        string mimeType
        string url
    }

    ADMIN_AUDIT_LOG {
        string id
        string action
        string resourceType
        string resourceId
        string adminEmail
        datetime createdAt
    }
```

## 9.4 Project Data Model

The Project entity shall support:

- Unique identifier.
- Title.
- Slug.
- Short description.
- Detailed description.
- Project category.
- Problem statement.
- Objectives.
- Features.
- Technology stack.
- Development approach.
- GitHub URL.
- Live demo URL.
- Results.
- Challenges.
- Project status.
- Publication status.
- Display order.
- Creation timestamp.
- Update timestamp.

## 9.5 Project Status

Project status and publication status shall be separate fields.

### Project Status

- COMPLETED.
- IN_PROGRESS.
- PROTOTYPE.
- CONCEPT.
- RESEARCH.

### Publication Status

- DRAFT.
- PUBLISHED.
- UNPUBLISHED.

A project may be a prototype and still be published, or be completed but remain unpublished.

## 9.6 Database Constraints

The database shall enforce:

- Unique project identifiers.
- Unique project slugs.
- Required project titles.
- Valid relationships.
- Appropriate deletion behaviour.
- Consistent publication states.

Database migrations shall be managed through Prisma.

---

# 10. ADMINISTRATIVE AUTHENTICATION AND AUTHORIZATION ARCHITECTURE

## 10.1 Core Requirement

The application shall not introduce a conventional public login or signup system.

Public visitors shall directly access the portfolio.

Authentication shall exist exclusively for the private Control Center.

## 10.2 Authentication Mechanism

The system shall use Google OAuth 2.0 with OpenID Connect for administrator identity verification.

The application shall use a secure authorization flow with server-side callback handling and appropriate state and nonce validation.

The application shall not request or store a user's Google account password.

## 10.3 Environment Configuration

Example server-side configuration:

```env
NODE_ENV=development
PORT=5000

DATABASE_URL=your-postgresql-connection-string

GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/admin/auth/google/callback

ADMIN_EMAILS=admin1@gmail.com,admin2@gmail.com

SESSION_SECRET=your-long-random-session-secret

AI_API_KEY=your-private-ai-api-key

MEDIA_STORAGE_BUCKET=your-storage-bucket
```

Production configuration shall use HTTPS callback URLs and production-specific credentials.

The `.env` file shall:

- Exist only on the server.
- Be included in `.gitignore`.
- Never be uploaded to GitHub.
- Never be exposed through frontend environment variables.
- Be replaced with a secure secret manager or hosting-provider secrets in production where available.

An `.env.example` file may contain placeholder values, but must not contain real secrets.

## 10.4 Authentication Flow

```mermaid
sequenceDiagram
    actor Admin
    participant Browser
    participant Backend
    participant Google
    participant Allowlist

    Admin->>Browser: Open /admin
    Browser->>Backend: Request admin authentication
    Backend->>Browser: Redirect to Google
    Browser->>Google: Request identity verification
    Google->>Admin: Verify Google identity
    Admin->>Google: Complete verification
    Google->>Backend: Return authorization response
    Backend->>Google: Validate identity and tokens
    Google-->>Backend: Verified identity claims
    Backend->>Allowlist: Check verified email
    Allowlist-->>Backend: Authorized / Unauthorized

    alt Email authorized
        Backend->>Browser: Establish secure admin session
        Browser->>Admin: Display Control Center
    else Email unauthorized
        Backend->>Browser: Deny administrative access
        Browser->>Admin: Display access denied
    end
```

## 10.5 Authorization Logic

The backend shall implement the following logic:

```ts
function isAuthorizedAdmin(
  verifiedEmail: string,
  adminEmails: string[]
): boolean {
  const normalizedEmail = verifiedEmail.trim().toLowerCase();

  const allowedEmails = adminEmails.map(email =>
    email.trim().toLowerCase()
  );

  return allowedEmails.includes(normalizedEmail);
}
```

This function shall only receive email information obtained from a trusted, successfully verified identity response.

The frontend must never be allowed to decide whether an identity is an administrator.

## 10.6 Secure Session Architecture

After authorization:

1. Backend creates an administrator session.
2. Session identifier is stored in a secure cookie.
3. Session is associated with the verified administrator identity.
4. Each privileged request is checked against the active session.
5. Session expires according to security configuration.
6. Logout invalidates the session.

Recommended cookie settings:

- HttpOnly.
- Secure in production.
- SameSite=Lax or stricter where compatible.
- Appropriate expiration.
- Restricted cookie scope.

The backend shall use a persistent production session store rather than relying on Express's default in-memory session store.

## 10.7 Authorization Middleware

All administrative APIs shall use authentication and authorization middleware.

Example:

```ts
async function requireAdmin(req, res, next) {
  if (!req.session?.admin) {
    return res.status(401).json({
      message: "Administrator authentication required"
    });
  }

  const email = req.session.admin.email;

  if (!isAuthorizedAdmin(email, getAdminEmails())) {
    return res.status(403).json({
      message: "Administrative access denied"
    });
  }

  next();
}
```

The actual implementation shall additionally validate session integrity and handle asynchronous errors.

The allowlist should be checked during login and whenever appropriate for privileged access, so removing an email from the allowlist can revoke its administrative privileges without waiting for a long-lived session to expire.

## 10.8 Public and Admin Separation

| Feature | Public | Admin |
|---|---|---|
| View published projects | Yes | Yes |
| View skills | Yes | Yes |
| View achievements | Yes | Yes |
| View education | Yes | Yes |
| Download resume | Yes | Yes |
| Add project | No | Yes |
| Edit project | No | Yes |
| Delete project | No | Yes |
| Publish project | No | Yes |
| Manage skills | No | Yes |
| Manage achievements | No | Yes |
| Manage profile | No | Yes |
| Upload media | No | Yes |
| Manage admin settings | No | Authorized admin only |

---

# 11. CONTROL CENTER ARCHITECTURE

## 11.1 Overview

LIKHITHA.OS Control Center shall be implemented as a separate administrative interface within the same application.

It shall not depend on the 3D galaxy for its core functionality.

## 11.2 Dashboard Layout

The dashboard shall include:

- Sidebar navigation.
- Overview section.
- Project management.
- Skills management.
- Achievement management.
- Education management.
- Experience management.
- Profile management.
- Resume management.
- Media management.
- Administrative settings.
- Logout.

## 11.3 Project Management Architecture

The project management module shall contain:

### Project List

Displays:

- Project title.
- Category.
- Project status.
- Publication status.
- Last updated date.
- Edit action.
- Delete action.

### Add Project

Displays a form for entering project information.

### Edit Project

Loads existing database values into the form.

### Draft Management

Allows projects to be saved without public visibility.

### Publishing

Changes publication status to PUBLISHED after backend validation.

## 11.4 Project Management Flow

```mermaid
flowchart TD
    A[Open Control Center] --> B[Select Projects]
    B --> C[View Project List]
    C --> D{Choose Action}

    D -->|Add| E[Enter Project Details]
    D -->|Edit| F[Load Existing Project]
    D -->|Delete| G[Confirm Deletion]

    E --> H[Validate Form]
    F --> H

    H --> I{Valid?}
    I -->|No| J[Display Validation Errors]
    J --> H

    I -->|Yes| K{Save or Publish}
    K -->|Draft| L[Save as Draft]
    K -->|Publish| M[Publish Project]

    L --> N[Update Database]
    M --> N
    G --> O[Delete or Archive Project]

    N --> P[Refresh Admin Data]
    P --> Q[Public API Shows Published Data]
```

## 11.5 Content Publishing Rules

- Draft content shall never be returned by public APIs.
- Unpublished content shall not be publicly accessible.
- Only authorized administrators may change publication status.
- Published content shall be retrieved dynamically.
- Publishing shall not require rebuilding the frontend.

## 11.6 Content Management Architecture

The Control Center shall reuse shared form components where appropriate.

Different content types shall have dedicated validation schemas and service methods.

For example:

- Project form.
- Skill form.
- Achievement form.
- Education form.
- Profile form.

This avoids creating a single oversized component containing all administrative functionality.

---

# 12. API ARCHITECTURE

## 12.1 API Design

The backend shall expose REST APIs using JSON.

Base development URL:

`http://localhost:5000/api`

Production APIs shall use HTTPS.

## 12.2 Public APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/public/profile` | Retrieve profile |
| GET | `/api/public/projects` | Retrieve published projects |
| GET | `/api/public/projects/:slug` | Retrieve a published project |
| GET | `/api/public/skills` | Retrieve skills |
| GET | `/api/public/achievements` | Retrieve achievements |
| GET | `/api/public/education` | Retrieve education |
| GET | `/api/public/experience` | Retrieve experience |
| GET | `/api/public/resume` | Retrieve resume information |
| POST | `/api/assistant/chat` | Send a question to LIKHI Bot |

Public endpoints shall return only information intended for public viewing.

## 12.3 Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/auth/google` | Begin Google identity verification |
| GET | `/api/admin/auth/google/callback` | Handle identity provider callback |
| GET | `/api/admin/auth/session` | Check current admin session |
| POST | `/api/admin/auth/logout` | End admin session |

The OAuth callback shall be handled on the backend.

## 12.4 Administrative APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/dashboard` | Retrieve dashboard summary |
| GET | `/api/admin/projects` | Retrieve all projects |
| POST | `/api/admin/projects` | Create project |
| GET | `/api/admin/projects/:id` | Retrieve project for editing |
| PUT | `/api/admin/projects/:id` | Update project |
| DELETE | `/api/admin/projects/:id` | Delete project |
| PATCH | `/api/admin/projects/:id/publish` | Publish project |
| PATCH | `/api/admin/projects/:id/unpublish` | Unpublish project |
| GET | `/api/admin/skills` | Retrieve all skills |
| POST | `/api/admin/skills` | Create skill |
| PUT | `/api/admin/skills/:id` | Update skill |
| DELETE | `/api/admin/skills/:id` | Delete skill |
| POST | `/api/admin/achievements` | Create achievement |
| PUT | `/api/admin/achievements/:id` | Update achievement |
| DELETE | `/api/admin/achievements/:id` | Delete achievement |
| POST | `/api/admin/education` | Create education record |
| PUT | `/api/admin/education/:id` | Update education record |
| DELETE | `/api/admin/education/:id` | Delete education record |
| PUT | `/api/admin/profile` | Update profile |
| POST | `/api/admin/media/upload` | Upload media |
| GET | `/api/admin/audit-logs` | Retrieve administrative logs |

Every `/api/admin/*` endpoint shall require appropriate backend authentication and authorization.

## 12.5 API Response Format

Successful responses shall follow a consistent structure.

Example:

```json
{
  "success": true,
  "message": "Project created successfully",
  "data": {
    "id": "project-id",
    "title": "Example Project",
    "publicationStatus": "DRAFT"
  }
}
```

Error responses shall follow a consistent structure.

```json
{
  "success": false,
  "message": "Administrative access denied",
  "code": "ADMIN_ACCESS_DENIED"
}
```

The backend must not return private configuration or sensitive error details.

## 12.6 API Validation

All API requests shall be validated.

Validation shall include:

- Required fields.
- Data types.
- Maximum lengths.
- URL formats.
- Valid statuses.
- File types.
- File sizes.
- Authorization.

---

# 13. AI ASSISTANT ARCHITECTURE

## 13.1 Overview

LIKHI Bot shall be an AI-powered portfolio assistant.

It shall communicate with the AI provider through the backend.

## 13.2 Architecture

```mermaid
flowchart TD
    U[Visitor] --> UI[LIKHI Bot Interface]
    UI --> API[Assistant API]
    API --> DATA[Retrieve Portfolio Data]
    DATA --> CONTEXT[Build Verified Context]
    CONTEXT --> AI[AI Provider]
    AI --> RESPONSE[Validate and Format Response]
    RESPONSE --> UI
    UI --> U
```

## 13.3 Data Source

The assistant shall use verified portfolio information from the database.

It may retrieve:

- Profile details.
- Projects.
- Skills.
- Achievements.
- Education.
- Experience.
- Contact information.

## 13.4 Response Rules

The assistant must:

- Answer only using available portfolio information.
- Avoid inventing qualifications.
- Avoid claiming unfinished projects are complete.
- Provide clear responses.
- Acknowledge missing information.
- Never reveal administrative credentials.
- Never expose private drafts.
- Never disclose administrator allowlist configuration.

## 13.5 Future Expansion

RAG may be introduced later to support larger document collections.

It is not mandatory for the initial implementation.

---

# 14. MEDIA MANAGEMENT ARCHITECTURE

## 14.1 Media Types

The system shall support:

- Profile photographs.
- Project screenshots.
- Project thumbnails.
- Achievement images.
- Resume documents.
- 3D model assets.
- Other approved media.

## 14.2 Upload Workflow

1. Administrator opens the relevant content form.
2. Administrator selects a file.
3. Frontend validates file type and size.
4. File is submitted to the backend.
5. Backend verifies the administrator session.
6. Backend performs file validation.
7. Backend uploads the file to object storage.
8. Backend stores the media reference in PostgreSQL.
9. Frontend receives the media URL or reference.
10. Administrator saves the associated content.

## 14.3 Security

The system shall:

- Restrict upload endpoints to administrators.
- Validate actual file types.
- Limit upload sizes.
- Use generated storage filenames.
- Prevent executable file uploads.
- Avoid trusting user-provided filenames.
- Protect private media from unauthorized access.

Published portfolio media shall be publicly accessible only when intended.

---

# 15. APPLICATION STATE AND DATA FLOW

## 15.1 Public Data Flow

```mermaid
sequenceDiagram
    actor Visitor
    participant Frontend
    participant API
    participant Database

    Visitor->>Frontend: Open portfolio
    Frontend->>API: Request published content
    API->>Database: Retrieve published records
    Database-->>API: Return portfolio data
    API-->>Frontend: Return public response
    Frontend-->>Visitor: Display portfolio
```

## 15.2 Admin Data Flow

```mermaid
sequenceDiagram
    actor Admin
    participant ControlCenter
    participant Backend
    participant Database

    Admin->>ControlCenter: Open project manager
    ControlCenter->>Backend: Request admin projects
    Backend->>Backend: Validate session and permissions
    Backend->>Database: Retrieve all projects
    Database-->>Backend: Return records
    Backend-->>ControlCenter: Display project list

    Admin->>ControlCenter: Update project
    ControlCenter->>Backend: Submit updated data
    Backend->>Backend: Validate session and request
    Backend->>Database: Update project
    Database-->>Backend: Confirm update
    Backend-->>ControlCenter: Return success
```

## 15.3 State Separation

The application shall maintain a clear separation between:

- UI state.
- 3D scene state.
- Character state.
- Window state.
- Public server data.
- Administrative session state.

The frontend shall not treat UI state as proof of backend authorization.

---

# 16. SECURITY ARCHITECTURE

## 16.1 Security Principles

Security shall follow a defense-in-depth approach.

Multiple layers of protection shall be applied rather than relying on a single authentication check.

## 16.2 Authentication Security

- Use a trusted identity provider.
- Verify identity on the backend.
- Validate OAuth state and nonce.
- Check verified email claims.
- Apply the administrator email allowlist.
- Establish secure sessions.
- Invalidate sessions during logout.

## 16.3 Authorization Security

Every privileged endpoint shall validate:

1. Session existence.
2. Session validity.
3. Administrator identity.
4. Allowlist membership.
5. Required operation permissions.

## 16.4 Application Security

The backend shall implement:

- Helmet security headers.
- Rate limiting.
- Input validation.
- Output handling.
- Secure cookies.
- CSRF protection for cookie-authenticated state-changing requests.
- CORS restrictions.
- Secure error handling.
- Parameterized database access through Prisma.
- Safe file upload handling.

## 16.5 Credential Security

The following credentials shall never appear in frontend code or GitHub repositories:

- Database connection string.
- Google OAuth client secret.
- Session secret.
- AI API key.
- Storage credentials.

## 16.6 Administrative Audit Logs

The system should record:

- Successful administrator access.
- Denied administrator access.
- Project creation.
- Project modification.
- Project deletion.
- Publishing and unpublishing.
- Other important administrative changes.

Logs must not include passwords, access tokens or unnecessary personal information.

## 16.7 Security Testing

The following scenarios must be tested:

- Unauthorized direct API access.
- Forged administrator email.
- Invalid OAuth callback.
- Expired session.
- Removed allowlist email.
- Cross-site request forgery.
- Invalid file upload.
- Malformed input.
- Attempted draft retrieval through public APIs.

---

# 17. PERFORMANCE ARCHITECTURE

## 17.1 Frontend Performance

The frontend shall use:

- Code splitting.
- Lazy loading.
- Asset compression.
- Optimized image formats.
- Efficient component rendering.
- Reusable geometry and materials.
- Controlled animation updates.

## 17.2 3D Performance

The 3D environment shall:

- Avoid unnecessary scene complexity.
- Use optimized models.
- Limit expensive lighting.
- Use texture compression.
- Reduce particle counts on weaker devices.
- Adapt graphics quality.
- Support reduced-motion mode.

## 17.3 Backend Performance

The backend shall:

- Use database indexes where appropriate.
- Avoid unnecessary database queries.
- Use pagination for administrative lists.
- Cache suitable public responses.
- Validate uploads before storage.
- Avoid sending unnecessary fields.

## 17.4 Database Performance

The database shall use:

- Appropriate indexes.
- Efficient relationships.
- Pagination.
- Connection pooling where supported.
- Optimized queries.

---

# 18. ERROR HANDLING ARCHITECTURE

## 18.1 Frontend Errors

The frontend shall handle:

- Failed API requests.
- Missing assets.
- 3D rendering failures.
- Network disconnection.
- Failed media loading.
- Invalid forms.

## 18.2 Backend Errors

The backend shall use centralized error handling.

It shall distinguish between:

- Validation errors.
- Authentication errors.
- Authorization errors.
- Database errors.
- External service errors.
- Unexpected server errors.

## 18.3 User Feedback

The interface shall display clear messages.

Examples:

- Project saved successfully.
- Project published successfully.
- Invalid project information.
- Session expired.
- Access denied.
- File upload failed.
- Unable to retrieve portfolio information.

Sensitive internal error details shall be logged securely rather than displayed to users.

---

# 19. DEPLOYMENT ARCHITECTURE

## 19.1 Development Environment

Recommended local setup:

```text
Developer Machine
│
├── Frontend
│   └── http://localhost:5173
│
├── Backend
│   └── http://localhost:5000
│
├── PostgreSQL
│   └── Local Database
│
└── Environment Configuration
    ├── frontend .env
    └── backend .env
```

Frontend and backend shall run independently during development.

The frontend shall communicate with the backend through the configured API base URL.

## 19.2 Production Environment

Recommended deployment structure:

```mermaid
flowchart TD
    V[Visitors and Admins]
    DNS[Domain and HTTPS]
    FE[Frontend Hosting]
    BE[Backend Hosting]
    DB[(Managed PostgreSQL)]
    STORE[Object Storage]
    GOOGLE[Google Identity Provider]
    AI[AI Provider]

    V --> DNS
    DNS --> FE
    FE --> BE
    BE --> DB
    BE --> STORE
    BE --> GOOGLE
    BE --> AI
```

## 19.3 Deployment Requirements

Production deployment shall include:

- Frontend hosting.
- Backend hosting.
- Managed PostgreSQL database.
- Media storage.
- Domain configuration.
- HTTPS.
- Production environment variables.
- Google OAuth production callback URL.
- Database migrations.
- Backup configuration.
- Error monitoring.

## 19.4 Environment Separation

The application shall maintain separate configurations for:

- Development.
- Testing.
- Production.

Production credentials shall never be reused in public development examples.

---

# 20. PROJECT FOLDER STRUCTURE

The project shall use a modular monorepo-style structure.

```text
LIKHITHA-OS/
│
├── apps/
│   │
│   ├── frontend/
│   │   ├── public/
│   │   │   ├── models/
│   │   │   ├── textures/
│   │   │   ├── images/
│   │   │   └── fonts/
│   │   │
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── features/
│   │   │   │   ├── landing/
│   │   │   │   ├── galaxy/
│   │   │   │   ├── planets/
│   │   │   │   ├── character/
│   │   │   │   ├── desktop/
│   │   │   │   ├── about/
│   │   │   │   ├── skills/
│   │   │   │   ├── projects/
│   │   │   │   ├── achievements/
│   │   │   │   ├── education/
│   │   │   │   ├── contact/
│   │   │   │   ├── assistant/
│   │   │   │   ├── recruiter-quest/
│   │   │   │   └── admin/
│   │   │   │
│   │   │   ├── hooks/
│   │   │   ├── stores/
│   │   │   ├── services/
│   │   │   ├── routes/
│   │   │   ├── types/
│   │   │   ├── utils/
│   │   │   └── styles/
│   │   │
│   │   ├── .env.example
│   │   ├── package.json
│   │   └── vite.config.ts
│   │
│   └── backend/
│       ├── src/
│       │   ├── config/
│       │   ├── modules/
│       │   │   ├── auth/
│       │   │   ├── projects/
│       │   │   ├── skills/
│       │   │   ├── achievements/
│       │   │   ├── education/
│       │   │   ├── experience/
│       │   │   ├── profile/
│       │   │   ├── media/
│       │   │   ├── assistant/
│       │   │   └── audit/
│       │   │
│       │   ├── middleware/
│       │   ├── services/
│       │   ├── repositories/
│       │   ├── routes/
│       │   ├── controllers/
│       │   ├── validators/
│       │   ├── utils/
│       │   ├── types/
│       │   └── server.ts
│       │
│       ├── prisma/
│       │   ├── schema.prisma
│       │   └── migrations/
│       │
│       ├── .env.example
│       └── package.json
│
├── packages/
│   └── shared/
│       ├── types/
│       ├── schemas/
│       └── constants/
│
├── docs/
│   ├── SRS.md
│   ├── SAD.md
│   ├── PDR.md
│   └── PROJECT-PROPOSAL.md
│
├── .gitignore
├── package.json
└── README.md
```

The exact folder structure may be refined during initialization, but the separation of frontend, backend and shared types shall be maintained.

---

# 21. IMPLEMENTATION GUIDELINES

## 21.1 Development Approach

Development shall follow an incremental approach.

Each module shall be implemented, tested and integrated before proceeding to dependent modules.

## 21.2 Implementation Order

### Phase 1 – Project Foundation

- Initialize monorepo.
- Configure React and Vite.
- Configure Node.js and Express.
- Configure TypeScript.
- Configure PostgreSQL.
- Configure Prisma.
- Create shared types.
- Establish development scripts.

### Phase 2 – Core Frontend

- Create application shell.
- Implement routing.
- Build Cosmic Purple design system.
- Create landing page.
- Build responsive layouts.

### Phase 3 – Galaxy Environment

- Integrate Three.js.
- Configure React Three Fiber.
- Build galaxy scene.
- Create central star.
- Create planets.
- Implement camera transitions.

### Phase 4 – Character System

- Import astronaut model.
- Configure animations.
- Create animation controller.
- Implement contextual dialogue.
- Integrate speech bubbles.

### Phase 5 – Desktop Interface

- Build window manager.
- Implement dock.
- Add application windows.
- Integrate portfolio modules.

### Phase 6 – Database and Public APIs

- Create Prisma models.
- Run migrations.
- Implement public endpoints.
- Connect frontend to database.
- Implement dynamic content retrieval.

### Phase 7 – Control Center

- Configure Google OAuth.
- Implement verified identity handling.
- Configure admin email allowlist.
- Implement secure sessions.
- Create authorization middleware.
- Build admin dashboard.
- Implement CRUD operations.
- Add draft and publishing workflows.
- Implement media uploads.

### Phase 8 – AI Integration

- Create assistant service.
- Retrieve portfolio context.
- Integrate AI provider.
- Test response accuracy.
- Protect AI credentials.

### Phase 9 – Optimization

- Improve 3D performance.
- Implement lazy loading.
- Optimize media.
- Improve mobile layout.
- Implement accessibility.

### Phase 10 – Testing and Deployment

- Test public access.
- Test administrator access.
- Test authorization.
- Test CRUD operations.
- Test database persistence.
- Test security.
- Deploy frontend and backend.
- Configure production services.

---

# 22. TESTING ARCHITECTURE

## 22.1 Frontend Testing

Recommended tools:

- Vitest.
- React Testing Library.
- Playwright.

Tests shall cover:

- Component rendering.
- Navigation.
- Window interactions.
- Planet selection.
- Character state changes.
- Admin forms.
- Responsive behaviour.

## 22.2 Backend Testing

Recommended tools:

- Vitest or Jest.
- Supertest.

Tests shall cover:

- API endpoints.
- Request validation.
- Authentication.
- Authorization.
- Database operations.
- Project publishing.
- File upload validation.

## 22.3 Database Testing

Tests shall verify:

- Correct schema relationships.
- Database migrations.
- Data persistence.
- Unique constraints.
- Publication filtering.
- Deletion behaviour.

## 22.4 Security Testing

The following must be tested:

- Public requests cannot modify data.
- Unauthorized users cannot access admin APIs.
- Forged email addresses cannot grant admin access.
- Expired sessions are rejected.
- Removed administrator emails lose access.
- Draft content is not exposed.
- Private secrets are not included in frontend bundles.

---

# 23. ARCHITECTURAL DECISIONS

The following decisions establish the initial architecture baseline.

| Decision | Selected Approach |
|---|---|
| Application Architecture | Modular client-server |
| Frontend | React + TypeScript |
| Build Tool | Vite |
| 3D Engine | Three.js |
| React 3D Integration | React Three Fiber |
| 3D Helpers | Drei |
| Animation | GSAP |
| Styling | Tailwind CSS |
| Client State | Zustand |
| Server State | TanStack Query |
| Backend | Node.js + Express |
| Backend Language | TypeScript |
| API Style | REST |
| Database | PostgreSQL |
| ORM | Prisma |
| Validation | Zod |
| Admin Identity | Google OAuth / OpenID Connect |
| Admin Authorization | Server-side email allowlist |
| Session | Secure server-side session |
| Media | Object storage |
| AI Integration | Backend-mediated AI API |

These choices should remain consistent across development unless a technical limitation justifies a documented change.

---

# 24. RISKS AND MITIGATION

| Risk | Impact | Mitigation |
|---|---|---|
| Complex 3D rendering | Poor performance | Optimize assets and reduce effects |
| Large asset downloads | Slow initial loading | Lazy loading and compression |
| Character animation complexity | Development delays | Use reusable animation controller |
| OAuth configuration errors | Admin access failure | Test identity flow independently |
| Unauthorized API access | Security compromise | Backend authorization middleware |
| Database failure | Content unavailable | Backups and error handling |
| AI provider failure | Assistant unavailable | Graceful fallback |
| Mobile performance limitations | Poor mobile experience | Adaptive rendering |
| Content update errors | Incorrect portfolio data | Validation and confirmation |
| Accidental project deletion | Content loss | Confirmation and recovery strategy |

---

# 25. FUTURE ARCHITECTURAL EXTENSIONS

The architecture shall allow future expansion through modular components.

Possible extensions include:

- Multiple administrator roles.
- Fine-grained permissions.
- Content version history.
- Scheduled publishing.
- Advanced analytics.
- AI-powered content assistance.
- RAG-based portfolio knowledge.
- Advanced 3D environments.
- Additional character interactions.
- More detailed recruiter engagement features.

These are future enhancements and shall not complicate the initial implementation unnecessarily.

---

# 26. CONCLUSION

The LIKHITHA.OS architecture combines a modular web application with an interactive 3D environment, a database-driven portfolio and a private administrative content management system.

The frontend provides the immersive experience through React, Three.js and React Three Fiber. The backend manages business logic, APIs, identity verification, authorization, database operations and AI integration.

PostgreSQL provides persistent storage, while Prisma manages database access.

The Control Center follows a privacy-first access model. Public visitors can explore the portfolio without registration, login or email submission. Administrators must verify their identity through Google, after which the backend checks their verified email against the private allowlist before granting access.

The architecture ensures that published portfolio information can be updated without modifying frontend source code. It also provides a maintainable foundation for future enhancements.

This document establishes the technical baseline for implementing LIKHITHA.OS and serves as the architecture reference for the Project Design Report, development and deployment.

**End of System Architecture Design – Version 1.0**