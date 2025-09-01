# Pflasterbau Tettnang - Company Website

## Overview

This is a modern, responsive website for Pflasterbau Tettnang, a German paving and stonework company established in 2007. The application serves as a business website showcasing their services, projects, and contact information, with an integrated quote request system. The site is built as a full-stack application with a React frontend and Express.js backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight, declarative client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **State Management**: TanStack Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API with JSON responses
- **Storage**: In-memory storage with interface-based design for future database integration
- **Development Setup**: Vite dev server integration for seamless full-stack development

### Data Storage Design
- **Current Implementation**: Memory-based storage using Map data structures
- **Database Ready**: Drizzle ORM configured with PostgreSQL schema definitions
- **Schema Management**: Shared TypeScript schemas between frontend and backend
- **Validation**: Zod schemas for runtime validation and type inference

### Component Architecture
- **Design System**: shadcn/ui components built on Radix UI primitives
- **Layout Structure**: Modular layout components (Header, Footer) with consistent navigation
- **Page Components**: Feature-specific pages with clear separation of concerns
- **Reusable Components**: Form components, UI primitives, and business logic components

### Development and Build Process
- **Development**: Hot module replacement with Vite dev server
- **Type Checking**: Comprehensive TypeScript configuration with strict mode
- **Build Pipeline**: Separate client and server builds with optimized output
- **Code Organization**: Monorepo structure with shared schemas and utilities

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form for modern React development
- **TanStack Query**: Server state management and data fetching with caching
- **Wouter**: Lightweight routing library for single-page application navigation

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Radix UI**: Headless component primitives for accessible UI components
- **shadcn/ui**: Pre-built component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography

### Database and Validation
- **Drizzle ORM**: Type-safe SQL database toolkit with PostgreSQL dialect
- **Neon Database**: Serverless PostgreSQL for production database hosting
- **Zod**: Schema validation library for runtime type checking

### Build and Development Tools
- **Vite**: Build tool and development server with React plugin
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for server-side code

### Utilities and Enhancement
- **date-fns**: Date manipulation and formatting library
- **clsx & class-variance-authority**: Conditional CSS class management
- **nanoid**: Unique ID generation for development utilities