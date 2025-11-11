# StudyGen - Educational Content Generator

## Overview

StudyGen is an AI-powered educational content generation platform that creates comprehensive study modules and practice questions for students in grades 7-10. The application supports multiple curricula (CBSE, ICSE, IGCSE, IB, US Common Core) and covers Science, Math, and Social Studies subjects. Users input their grade, subject, and topic to generate detailed learning materials including study content, key terms, practice questions, and MCQs.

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
1. **users table**: Stores user authentication data (id, username, password)
2. **study_modules table**: Stores generated educational content with metadata (id, grade, subject, topic, curriculum, generation_type, content as JSONB, created_at)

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

### Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions (configured but authentication may not be fully implemented)