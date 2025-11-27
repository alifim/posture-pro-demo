# PosturePro - AI-Powered Fitness Form Analysis

## Overview

PosturePro is a React-based web application that provides AI-powered fitness form analysis. Users upload photos of themselves performing exercises, and the application uses Google's Gemini AI to analyze their posture, identify mistakes, and provide actionable corrections. The app features a cyberpunk fitness aesthetic with a dark mode interface, neon green accents, and data-driven visualizations.

## Recent Updates (Session: Pricing & Feedback)

- **Pricing Page**: Added Pro Tier pricing page with $20/month plan, featuring unlimited AI analysis, detailed biomechanics reports, history tracking, and priority support
- **Feedback Modal**: Implemented exit-intent feedback modal that collects user feedback when declining the Pro subscription with 4 selectable reasons
- **Confetti Effect**: Added celebratory confetti animation when users unlock Pro membership
- **Server-side API Key**: Removed client-side API key management; Gemini API key now provided via GEMINI_API_KEY secret environment variable
- **Simplified UX**: Users no longer need to provide their own API key - seamless analysis without configuration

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
- LocalStorage for persisting Pro membership status

**Pages & Routing**
- Home page: Hero section with demo/upload options, image upload, analysis results
- Pricing page: Pro Tier subscription card with features and CTA
- Feedback Modal: Exit-intent modal with four feedback options

**Key Design Decisions**
- Custom color system using CSS variables for theming (primary color: neon green)
- Responsive design with mobile-first approach
- Path aliases (@/, @shared, @assets) for clean imports
- Simplified navbar without API key settings (server-managed)

### Backend Architecture

**Server Framework**
- Express.js server handling both API routes and static file serving
- HTTP server using Node's built-in `http` module
- Development mode uses Vite middleware for hot module replacement
- Production mode serves pre-built static assets from dist/public
- Request body limit increased to 50MB to support large image uploads

**API Structure**
- RESTful API endpoint: POST /api/analyze
- Request validation using Zod schemas
- Error handling with standardized error codes and HTTP status mapping
- Server-side Gemini API key management (no user-provided keys)

**Build System**
- esbuild for server-side bundling (reduces cold start times)
- Selective dependency bundling (allowlist approach for performance)
- Separate build processes for client (Vite) and server (esbuild)

**Key Design Decisions**
- Stateless server design - no session management required
- API key managed via GEMINI_API_KEY environment variable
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
- Pro status stored in localStorage (client-side mock for demo purposes)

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
- API key stored securely in GEMINI_API_KEY environment variable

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
- API key stored server-side in environment variables for security
- Each API request creates a new Gemini client instance to avoid key caching issues
- Error handling maps Gemini API errors to user-friendly messages
- Support for demo mode with mock analysis results

**Error Code Mapping**
- INVALID_API_KEY → 401 Unauthorized
- MISSING_API_KEY → 400 Bad Request
- QUOTA_EXCEEDED → 429 Too Many Requests
- CONTENT_BLOCKED → 400 Bad Request
- VALIDATION_ERROR → 400 Bad Request
- SERVER_ERROR → 500 Internal Server Error
