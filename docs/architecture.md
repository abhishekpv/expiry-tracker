# System Architecture

## Overview

`expiry-tracker` is structured as a TypeScript-first pnpm monorepo uniting an Expo Android client, an Express REST API backend, a shared contract package, and Supabase PostgreSQL/Auth infrastructure.

```mermaid
flowchart LR
    Widget["Android Home-Screen Widget\n(Expo Widgets + Jetpack Compose)"]
    Mobile["Mobile App (apps/mobile)\nExpo + Expo Router + NativeWind\nTanStack Query + Zustand + SecureStore"]
    Shared["Shared Package (packages/shared)\nTypeScript Types & Contracts"]
    Backend["Backend API (apps/backend)\nExpress + Zod + Helmet + Pino\n(Local Node / Vercel Serverless)"]
    Supabase["Supabase (supabase/)\nPostgreSQL + Auth + RLS"]

    Widget <-->|"Shared App State / Storage"| Mobile
    Mobile <-->|"HTTPS JSON (REST /api/v1)"| Backend
    Backend -->|"Service Role / Verified JWT"| Supabase
    Mobile -.->|"Future Auth Session"| Supabase
    Shared --> Mobile
    Shared --> Backend
```

## Component Responsibilities

### 1. Mobile Application (`apps/mobile`)
- **Framework & Navigation:** Expo (SDK 58) with React Native and file-based routing via `expo-router`.
- **Styling:** NativeWind (Tailwind CSS v3 preset) configured via Metro and Babel.
- **State Management:**
  - **TanStack Query (`@tanstack/react-query`):** Server-state fetching, caching, retries, and background synchronization against the Express API.
  - **Zustand:** Lightweight client-only UI and application state.
- **Secure Storage (`expo-secure-store`):** Encrypted on-device persistence for sensitive values such as authentication tokens or user credentials.
- **API Client (`src/services/api.ts`):** Typed HTTP client reading `EXPO_PUBLIC_API_URL` and consuming shared response contracts from `@expiry-tracker/shared`.

### 2. Android Home-Screen Widget (`apps/mobile/widgets`)
- **Technology:** `expo-widgets` paired with Jetpack Compose primitives via `@expo/ui/jetpack-compose`.
- **Execution Model:** Widget components run in an isolated JavaScript/Hermes widget runtime (`'widget'` directive) independent of the main React Native UI tree.
- **Data Flow:** Widgets receive serialized snapshots/props from the mobile app or trigger lightweight updates without importing heavy application state or business modules.
- **Build Requirement:** Because native Android widget receivers are compiled into the APK/AAB, widget testing requires an Expo development build (`npx expo run:android` or EAS Build) rather than Expo Go.

### 3. Express Backend (`apps/backend`)
- **Runtime & Routing:** Express 5 (`src/app.ts`) separated from server startup (`src/index.ts`) and the Vercel serverless entry point (`api/index.ts`).
- **Security & Observability:**
  - `helmet` for HTTP security headers.
  - `cors` driven by `CORS_ORIGIN` environment configuration.
  - `pino` structured JSON logging (with `pino-pretty` in development).
- **Validation & Error Handling:**
  - Zod v4 schemas validated via `validateRequest` middleware.
  - Centralized `AppError` and `errorHandler` returning consistent `ApiErrorResponse` payloads.
- **Modular Layout:** Routes delegate to controllers, which call services (`src/modules/<feature>/`), keeping HTTP transport separate from business logic.
- **Database Access:** Lazy `SupabaseClient` initialization (`src/config/supabase.ts`) using `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` exclusively on the server.

### 4. Shared Package (`packages/shared`)
- Provides canonical TypeScript interfaces and shared types (`HealthCheckResponse`, `ApiErrorResponse`, etc.) consumed by both `apps/mobile` and `apps/backend` via the `@expiry-tracker/shared` workspace package.

### 5. Supabase Database & Auth (`supabase/`)
- **PostgreSQL + Migrations:** Schema evolution managed declaratively via SQL migrations in `supabase/migrations/`.
- **Row Level Security (RLS):** All future user-owned tables will enable RLS policies scoped to authenticated user IDs (`auth.uid()`).
- **Security Boundary:** `SUPABASE_SERVICE_ROLE_KEY` is restricted strictly to `apps/backend` and must never be bundled into `apps/mobile`.

## Communication Flow

1. **Mobile -> Backend:** The mobile app sends REST requests over HTTPS to `EXPO_PUBLIC_API_URL` (e.g., `GET /api/v1/health`), validated at the boundary by Express middleware.
2. **Backend -> Supabase:** The backend uses the Supabase JavaScript client (`@supabase/supabase-js`) to query PostgreSQL or verify user sessions/tokens as needed.
3. **Mobile <-> Widget:** The mobile app pushes serializable state updates to `expo-widgets` when relevant local state or server data changes, keeping the home-screen widget synchronized.
