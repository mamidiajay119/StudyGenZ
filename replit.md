# StudyGenZ - Educational Content Generator

## Overview

StudyGenZ is an AI-powered educational content generation platform that creates comprehensive study modules and practice questions for students in grades 7-10. The application supports multiple curricula (CBSE, ICSE, IGCSE, IB, US Common Core) and covers Science, Math, and Social Studies subjects. Users input their grade, subject, and topic to generate detailed learning materials including study content, key terms, practice questions, and MCQs.

## Recent Changes (November 12, 2025)

- **Practice Questions Restructuring**: Major update to question generation and display system
  - **Answers for All Questions**: Every question type now includes detailed answers
    * MCQs: Options, correct answer index (0-3), and explanation
    * Short-answer: 2-3 sentence answers
    * Long-answer: Multi-paragraph detailed answers with key points
    * Fill-in-blank: Correct word/phrase
    * Practical: Numbered steps or detailed solutions
  - **Show Answer Toggle**: All questions (MCQ and non-MCQ) now have "Show Answer" button
    * Answers hidden by default for active learning
    * Click to reveal detailed explanations and solutions
  - **Separate Assessment Section**: New dedicated "Assessment Quiz" section
    * 15-20 MCQs covering all concepts from the topic
    * Designed for graded self-assessment
    * Separate from practice questions (which are for study/reference)
  - **Backend**: Updated OpenAI prompts in `server/routes.ts` to generate comprehensive answers
  - **Frontend**: Updated `client/src/pages/Results.tsx` to display answers and Assessment section
  - Components: `QuestionCard.tsx`, `MCQQuestion.tsx`
- **Header Styling**: Updated header to always use black background
  - Header background is now always black, regardless of light/dark mode
  - Uses black StudyGenZ logo (`studygenz-logo-black.png`)
  - White text and buttons for contrast against black background
  - Component: `client/src/components/Header.tsx`
- **Authentication Flow**: Fixed form submission for unauthenticated users
  - Added authentication check before navigation to prevent "Not Found" errors
  - Form data saved to localStorage when user needs to sign in
  - Generation auto-resumes after successful authentication
  - Proper data flow ensures correct grade/subject/topic display throughout
- **Landing Page**: Reduced form card size for better visual hierarchy
  - Card max-width reduced from 672px to 576px
  - Tighter heading and text sizing
  - Reduced padding for more compact appearance
- **Loading Experience**: Improved UX with instant navigation and animated loader
  - Users are immediately redirected to Results page upon form submission
  - Results page header displays topic metadata (grade, subject, curriculum, topic) while content generates
  - MorphingSquare animated loader shows "Generating Content ...." message
  - Content generation happens on Results page (18-22 seconds)
  - URL updates from `/results/generating` to `/results/{id}` once complete
  - Form data temporarily stored in sessionStorage during generation
  - Component: `client/src/components/ui/morphing-square.tsx`

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Full-Stack Architecture
The application follows a monorepo structure with a **React + Vite frontend** and an **Express.js backend**, using TypeScript throughout. The architecture is designed as a traditional client-server application with server-side API endpoints that handle content generation requests.

**Rationale**: This separation allows for independent scaling of frontend and backend, clear API boundaries, and easy integration with external AI services.

### Frontend Architecture

**Framework**: React 18 with TypeScript, bundled using Vite
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for educational theming
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack Query (React Query) for server state
- **Form Handling**: React Hook Form with Zod validation

**Design Philosophy**: The frontend emphasizes clarity and readability for educational content, following design guidelines inspired by Khan Academy (clarity), Notion (organization), and Duolingo (engagement). Custom typography hierarchy and spacing systems ensure optimal reading experience for students.

**Key Design Decisions**:
- Component-based architecture with reusable UI elements (SectionCard, QuestionCard, MCQQuestion, KeyTermsTable)
- Responsive design with mobile-first approach
- Dark mode support via CSS variables and localStorage persistence
- Accessible components using Radix UI primitives

### Backend Architecture

**Framework**: Express.js with TypeScript
- **API Pattern**: RESTful endpoints
- **Module Storage**: Database-backed storage for generated content
- **Content Generation**: OpenAI API integration for AI-powered educational content

**Key Routes**:
- `POST /api/generate` - Generates study modules or practice questions based on user input
- `GET /api/module/:id` - Retrieves previously generated content

**Rationale**: Express provides a lightweight, flexible server framework suitable for API endpoints. The stateless API design allows for horizontal scaling if needed.

### Data Architecture

**ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Definition**: Type-safe schema definitions in `shared/schema.ts`
- **Database Provider**: Neon (serverless PostgreSQL)
- **Connection Pooling**: Neon's connection pooling for efficient database access

**Database Schema**:
1. **users table**: Stores user authentication and profile data
   - OAuth fields: id, email, firstName, lastName, profileImageUrl (from Replit Auth)
   - Profile fields: grade, defaultCurriculum, profileCompleted (mandatory post-login collection)
   - Timestamps: createdAt, updatedAt
2. **study_modules table**: Stores generated educational content with metadata (id, userId, grade, subject, topic, curriculum, generation_type, content as JSONB, created_at)

**Rationale**: Drizzle provides excellent TypeScript support and type safety. JSONB storage for content allows flexible schema for varied educational material structures. Neon serverless PostgreSQL reduces operational overhead.

### Shared Code Architecture

**Shared Types**: Common schemas and types in `shared/` directory
- **Zod Schemas**: Runtime validation and TypeScript type generation using drizzle-zod
- **Type Safety**: End-to-end type safety from database to frontend

**Path Aliases**:
- `@/` - Frontend source code
- `@shared/` - Shared schemas and types
- `@assets/` - Static assets

### Build and Development

**Development Mode**: Vite dev server with HMR and Express API server
**Production Build**: 
- Frontend: Vite builds optimized React bundle to `dist/public`
- Backend: esbuild bundles Express server to `dist/index.js`

**Rationale**: Vite provides fast development experience with instant HMR. esbuild offers rapid production builds for the Node.js server.

## External Dependencies

### AI Service Integration
- **OpenAI API**: Primary AI provider for generating educational content
  - System prompts tailored for educational content generation
  - Supports both study material and practice question generation
  - Curriculum-specific content generation (CBSE, ICSE, IGCSE, IB, US Common Core)

### Database
- **Neon**: Serverless PostgreSQL database
  - Managed via DATABASE_URL environment variable
  - WebSocket connections using `@neondatabase/serverless`
  - Connection pooling for efficiency

### UI Components
- **Radix UI**: Headless component primitives for accessibility
  - 20+ component primitives (Dialog, Select, Accordion, etc.)
  - Full keyboard navigation and ARIA compliance
- **shadcn/ui**: Pre-styled components using Radix UI and Tailwind CSS
  - Customizable design system via components.json
  - New York style variant with neutral color scheme

### Styling and Design
- **Tailwind CSS**: Utility-first CSS framework
  - Custom design tokens for educational theming
  - Dark mode support via class strategy
  - Custom spacing scale for educational content layout
- **Custom Fonts**: 
  - Inter/Manrope for body text
  - Sora/Space Grotesk for headings
  - JetBrains Mono for code/formulas

### Form Handling
- **React Hook Form**: Performant form state management
- **Zod**: Schema validation for runtime type checking
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Development Tools
- **Replit Plugins**: Development environment integration
  - Vite plugin for runtime error modal
  - Cartographer for code navigation
  - Dev banner for development builds

### Authentication & Authorization

**Replit Auth Integration** (OAuth with Google):
- Uses Replit Auth for secure, standards-compliant authentication
- No password storage or management required
- Better UX for students (Google sign-in)
- Safer for minors (no password reset flows)

**Post-Login Profile Completion Flow**:
1. User clicks Register/Sign In → Replit OAuth (Google login)
2. After successful OAuth, user created in database
3. Redirected back to app
4. If `profileCompleted === false`, non-dismissible ProfileDialog appears
5. User provides: Grade level (required), Preferred curriculum (optional)
6. Profile submitted to `/api/auth/complete-profile` endpoint
7. Backend validates with Zod schema and sets `profileCompleted = true`
8. User can now access protected features

**Security Enforcement** (Defense in Depth):
- **Frontend Gating**: Router blocks rendering of authenticated routes until profile complete
- **Backend Enforcement**: `requireProfileComplete` middleware on protected API endpoints
- **Protected Endpoints**: POST /api/generate, GET /api/module/:id
- **Response**: 403 with "Profile incomplete" message for incomplete profiles
- **No Bypasses**: Both UI and API enforce mandatory profile completion

**Components**:
- `ProfileDialog.tsx`: Collects grade + curriculum preferences (non-dismissible)
- `ProfileCompletionHandler.tsx`: Monitors auth state and shows dialog when needed
- `requireProfileComplete` middleware: Server-side enforcement on protected routes

**API Endpoints**:
- `GET /api/auth/user`: Returns user data including `profileCompleted` flag
- `POST /api/auth/complete-profile`: Updates profile with Zod validation
- `POST /api/auth/logout`: Destroys session

### Session Management
- **express-session**: Session management with secure cookies
- **connect-pg-simple**: PostgreSQL session store for Express sessions