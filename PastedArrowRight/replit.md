# Virdix - Family Court Document Preparation Platform

## Overview

Virdix is a web-based legal document preparation service that helps families navigate family court proceedings without requiring an attorney. The platform guides users through an interview process using plain English questions and generates court-ready legal documents for California family law cases including custody, divorce, child support, visitation, restraining orders, property division, and modifications.

The application is built as a full-stack TypeScript monorepo with a React frontend, Express backend, and PostgreSQL database using Drizzle ORM. It follows a modern SaaS architecture with shadcn/ui component library for a professional, trust-focused user interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript using Vite as the build tool and development server
- Client-side routing implemented with Wouter for lightweight navigation
- Hot Module Replacement (HMR) enabled for development with Replit-specific plugins for error overlays and dev banners

**Component System**
- shadcn/ui component library (New York style variant) for consistent, accessible UI components
- Radix UI primitives for complex interactive components (dialogs, dropdowns, accordions, etc.)
- Component organization follows atomic design with reusable UI components in `/client/src/components/ui/` and feature-specific sections in `/client/src/components/`
- All major page sections (Hero, Features, FAQ, Testimonials, etc.) are extracted into standalone, reusable components
- Navigation component includes responsive mobile menu with hamburger toggle, auto-closing on link clicks

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management with custom query client configuration
- Custom API request wrapper with credentials support for session-based authentication
- Form state managed using React Hook Form with Zod schema validation for type safety

**Styling System**
- Tailwind CSS with custom design tokens defined in CSS variables for theming
- Design system follows legal tech aesthetics (inspired by LegalZoom, Rocket Lawyer) combined with modern SaaS design (Stripe, Linear)
- Custom spacing scale, typography hierarchy, and color palette optimized for trust and professionalism
- Responsive design with mobile-first breakpoints and grid-based layouts
- All pages use design tokens (bg-background, text-foreground, etc.) exclusively for full dark mode support
- Updated branding with new transparent logo featuring gavel and scales of justice
- Pricing comparison section ("Don't go alone. Don't overpay.") moved to dedicated Pricing page
- Homepage streamlined to focus on problem → solution → proof → CTA flow

**Type Safety**
- Shared types between frontend and backend via `/shared/` directory
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)
- Strict TypeScript configuration with ESNext modules

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript, ESM modules
- HTTP server creation for potential WebSocket support
- Middleware pipeline includes JSON parsing, URL encoding, request logging with response time tracking
- Custom middleware for capturing and logging API responses

**API Structure**
- RESTful API with `/api` prefix for all application routes
- Modular route registration system in `/server/routes.ts`
- Storage abstraction layer with interface-based design for CRUD operations
- Currently implements in-memory storage (`MemStorage`) with planned database integration

**Development vs Production**
- Vite integration for development mode with middleware passthrough
- Separate build process for production (client and server bundled separately)
- Server-side rendering setup via Vite's template system for HTML delivery
- Static file serving in production mode from built assets

### Data Storage Solutions

**Database Technology**
- PostgreSQL configured via Drizzle ORM
- Connection via Neon serverless driver (`@neondatabase/serverless`)
- Database URL injected via environment variables

**Schema Design**
- Schema definitions in `/shared/schema.ts` for cross-application type safety
- Current schema includes users table with UUID primary keys, username, and hashed passwords
- Zod validation schemas generated from Drizzle tables for runtime validation
- Migration files managed in `/migrations/` directory via Drizzle Kit

**Storage Pattern**
- Storage abstraction interface (`IStorage`) allows swapping implementations
- In-memory implementation (`MemStorage`) for development/testing
- Planned database implementation will follow same interface contract
- User operations include: getUser by ID, getUserByUsername, createUser

### Authentication & Authorization

**Current Implementation**
- User schema with username/password fields prepared
- UUID-based user identification
- Sign-in page (/sign-in) with email/password form using React Hook Form and Zod validation
- Sign-up page (/sign-up) with name, email, password, and confirm password fields (includes password matching validation)
- Account portal/dashboard (/portal) showing user's active cases, recent documents, and account information with:
  - Edit Questionnaire and Edit Declaration buttons on each case card
  - Quick Actions sidebar with Start Questionnaire and Declaration Re-Writer options
  - Progress tracking for each case with visual progress bars
- Session infrastructure prepared via `connect-pg-simple` for PostgreSQL-backed sessions
- Frontend authentication flows complete, ready for backend API integration

**Planned Security**
- Password hashing (infrastructure present but not yet implemented)
- Session-based authentication with secure cookies
- CSRF protection for state-changing operations
- Backend API routes for sign-up (/api/auth/sign-up) and sign-in (/api/auth/sign-in)

### External Dependencies

**UI Component Library**
- Radix UI ecosystem for accessible, unstyled primitives (accordion, alert-dialog, avatar, checkbox, collapsible, context-menu, dialog, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, slider, switch, tabs, toast, toggle, tooltip)
- Lucide React for consistent iconography throughout the application

**Form Management**
- React Hook Form for performant form state management
- @hookform/resolvers for Zod schema integration
- Zod for runtime type validation and schema definition

**Date & Time**
- date-fns library for date manipulation and formatting

**Data Visualization**
- Recharts integration prepared via chart UI component (unused in current implementation)

**Carousel/Slider**
- Embla Carousel React for touch-friendly image/content carousels

**Utility Libraries**
- clsx and tailwind-merge (via cn utility) for conditional className composition
- class-variance-authority for variant-based component styling
- cmdk for command palette/search interfaces

**Development Tools**
- Drizzle Kit for database migrations and schema management
- esbuild for server-side bundling in production
- tsx for TypeScript execution in development
- Replit-specific Vite plugins for enhanced developer experience

**Build & Deployment**
- Vite for frontend bundling with React plugin
- PostCSS with Tailwind CSS and Autoprefixer
- Environment variable management for database URLs and configuration

**Typography**
- Google Fonts integration (Inter font family) via CDN for professional typography
- Font weights: 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold), 900 (black)