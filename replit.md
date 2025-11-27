# PosturePro - AI-Powered Fitness Form Analysis

## Overview

PosturePro is a React-based web application that provides AI-powered fitness form analysis. Users upload photos of themselves performing exercises, and the application uses Google's Gemini AI to analyze their posture, identify mistakes, and provide actionable corrections. The app features a cyberpunk fitness aesthetic with a dark mode interface, neon green accents, and data-driven visualizations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with Vite as the build tool and development server
- TypeScript for type safety across the entire frontend codebase
- Wouter for lightweight client-side routing (single-page application)

**UI Component System**
- Shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with a custom design system
- Component architecture follows the "New York" shadcn style variant
- Dark mode as the default theme with cyberpunk fitness aesthetic

**State Management**
- TanStack Query (React Query) for server state management and API caching
- Local state via React hooks (useState, useEffect, useCallback)
- LocalStorage for persisting user API keys client-side

**Key Design Decisions**
- Custom color system using CSS variables for theming (primary color: neon green)
- Responsive design with mobile-first approach
- Path aliases (@/, @shared, @assets) for clean imports
- Component examples directory for development and testing

### Backend Architecture

**Server Framework**
- Express.js server handling both API routes and static file serving
- HTTP server using Node's built-in `http` module
- Development mode uses Vite middleware for hot module replacement
- Production mode serves pre-built static assets from dist/public

**API Structure**
- RESTful API endpoint: POST /api/analyze
- Request validation using Zod schemas
- Error handling with standardized error codes and HTTP status mapping
- Support for user-provided API keys via request body

**Build System**
- esbuild for server-side bundling (reduces cold start times)
- Selective dependency bundling (allowlist approach for performance)
- Separate build processes for client (Vite) and server (esbuild)

**Key Design Decisions**
- Stateless server design - no session management required
- API key passed per-request rather than server-side storage
- In-memory storage interface (IStorage) prepared but not currently used
- Modular route registration pattern for scalability

### Data Storage Solutions

**Database Configuration**
- Drizzle ORM configured for PostgreSQL
- Neon Database serverless driver (@neondatabase/serverless)
- Schema defined in shared/schema.ts (users table with UUID primary keys)
- Migration system configured via drizzle-kit

**Current Implementation**
- Database schema exists but is not actively used in the application
- In-memory storage implementation (MemStorage) available for future user management
- Storage abstraction layer (IStorage interface) allows for easy database integration

**Key Design Decisions**
- Database prepared for future authentication/user features
- Shared schema location enables both client and server type safety
- UUID generation using PostgreSQL's gen_random_uuid()

### External Dependencies

**AI Service Integration**
- Google Gemini AI (gemini-2.5-flash model) for image analysis
- @google/genai SDK for API communication
- Base64 image encoding for API requests
- Structured JSON response format enforced via prompts

**Development Tools**
- Replit-specific plugins for development environment (cartographer, dev banner, runtime error overlay)
- TypeScript for static type checking across the entire stack
- PostCSS with Tailwind CSS for styling pipeline

**UI Libraries**
- Radix UI primitives for accessible, headless components
- Lucide React for icon system
- class-variance-authority (CVA) for component variant management
- Embla Carousel for carousel functionality (if needed)

**Key Integration Decisions**
- API keys are user-provided and stored in browser localStorage (no server-side key management)
- Each API request creates a new Gemini client instance to avoid key caching issues
- Support for both environment variable and user-provided API keys
- Error handling maps Gemini API errors to user-friendly messages

**Error Code Mapping**
- INVALID_API_KEY → 401 Unauthorized
- QUOTA_EXCEEDED → 429 Too Many Requests
- CONTENT_BLOCKED → 400 Bad Request
- Generic errors → 500 Internal Server Error