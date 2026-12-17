# Expiry Tracker Monorepo

TypeScript-first Android application monorepo built with **Expo (React Native)**, **Express.js**, **Supabase**, and **pnpm workspaces**.

> **Note:** This repository contains only the initial technical foundation. Domain features, database schemas, and UI flows will be added incrementally.

---

## 1. Project Architecture

```text
expiry-tracker/
├── apps/
│   ├── mobile/          # Expo SDK 58 Android app + Jetpack Compose widgets
│   └── backend/         # Express 5 REST API + Vercel serverless entrypoint
├── packages/
│   └── shared/          # Shared TypeScript types and contracts
├── supabase/            # PostgreSQL migrations, seed script, and CLI config
└── docs/                # Architecture and API documentation
```

For detailed component responsibilities and communication flows, see [docs/architecture.md](./docs/architecture.md) and [docs/api.md](./docs/api.md).

---

## 2. Technology Stack

### Mobile Application (`apps/mobile`)
- **Framework:** React Native `0.88` + Expo SDK `58`
- **Routing:** Expo Router (`expo-router`)
- **Styling:** NativeWind v4 (`nativewind` + `tailwindcss` v3)
- **Server State:** TanStack Query (`@tanstack/react-query`)
- **Client State:** Zustand (`zustand`)
- **Secure Storage:** Expo SecureStore (`expo-secure-store`)
- **Home-Screen Widgets:** Expo Widgets (`expo-widgets`) + Jetpack Compose (`@expo/ui/jetpack-compose`)

### Backend (`apps/backend`)
- **Runtime & Framework:** Node.js + Express 5 + TypeScript
- **Validation:** Zod v4
- **Security & Middleware:** Helmet, CORS, centralized error handling
- **Logging:** Pino (`pino` + `pino-pretty` in development)
- **Database Client:** `@supabase/supabase-js` (lazy server-side initialization)

### Database (`supabase/`)
- Supabase PostgreSQL
- Supabase Auth
- Declarative SQL migrations + Row Level Security (RLS)

### Shared (`packages/shared`)
- TypeScript types and API contracts shared across mobile and backend (`@expiry-tracker/shared`)

---

## 3. Prerequisites

- **Node.js:** `>= 20.0.0` (tested with Node `v24.x`)
- **pnpm:** `>= 9.0.0` (tested with pnpm `v12.x`)
- **Android Studio / Android SDK:** Required for local Android emulator or `expo run:android` development builds
- **Expo CLI / EAS CLI (optional for cloud builds):** `npm install -g eas-cli`
- **Supabase CLI (optional for local DB):** `supabase` CLI or Docker Desktop

---

## 4. Installation Commands

Install all workspace dependencies from the repository root:

```bash
pnpm install
```

Build the shared package before running type checks or starting the backend directly:

```bash
pnpm build:shared
```

---

## 5. How to Run the Mobile Application

1. Copy the mobile environment template:

   ```bash
   cp apps/mobile/.env.example apps/mobile/.env
   ```

2. Start the Expo development server from the root:

   ```bash
   pnpm dev:mobile
   ```

> **Android Emulator / Physical Device Note:**
> - On an Android emulator, `http://localhost:3000` maps to the emulator itself; use `http://10.0.2.2:3000` in `apps/mobile/.env` to reach a backend running on your host machine, or run `adb reverse tcp:3000 tcp:3000`.
> - On a physical device over Wi-Fi, set `EXPO_PUBLIC_API_URL` to your machine's LAN IP (e.g., `http://192.168.1.50:3000`).

---

## 6. How to Run the Backend

1. Copy the backend environment template:

   ```bash
   cp apps/backend/.env.example apps/backend/.env
   ```

2. Start the backend in watch mode from the root:

   ```bash
   pnpm dev:backend
   ```

3. Verify the health endpoint:

   ```bash
   curl http://localhost:3000/api/v1/health
   ```

   Expected response:

   ```json
   {
     "status": "success",
     "message": "Backend is running"
   }
   ```

To compile and run the production build locally:

```bash
pnpm build:backend
pnpm --filter @expiry-tracker/backend start
```

---

## 7. Environment Variable Configuration

Never commit `.env` files. Only `.env.example` templates are tracked by Git.

### Backend (`apps/backend/.env`)

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No (default `3000`) | HTTP port for local Node server |
| `NODE_ENV` | No (default `development`) | `development`, `production`, or `test` |
| `SUPABASE_URL` | Later | Your Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Later | Server-only Supabase service role key (never expose to mobile) |
| `CORS_ORIGIN` | Optional | Comma-separated allowed origins (leave empty in local dev) |

### Mobile (`apps/mobile/.env`)

| Variable | Required | Description |
| --- | --- | --- |
| `EXPO_PUBLIC_API_URL` | Yes | Base URL of the Express backend (e.g., `http://localhost:3000`) |

---

## 8. Supabase Setup Instructions

1. Create a new project in [Supabase](https://supabase.com/) (or run locally with `supabase start`).
2. Copy your Project URL and Service Role Key into `apps/backend/.env`.
3. Add domain SQL migrations under `supabase/migrations/` and enable Row Level Security (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`) on all user-scoped tables.
4. Push migrations to your remote project:

   ```bash
   supabase link --project-ref <your-project-ref>
   supabase db push
   ```

5. Run `supabase/seed.sql` when local/staging seed data is added.

---

## 9. Future Vercel Deployment Instructions

`apps/backend` is configured for Vercel Serverless deployment using `apps/backend/api/index.ts` and `apps/backend/vercel.json`, without requiring a persistent Node server process.

1. Import the GitHub repository in the Vercel dashboard.
2. Set the **Root Directory** to `apps/backend` and enable **Include source files outside of the Root Directory** so `@expiry-tracker/shared` is accessible during builds.
3. Configure the environment variables in Vercel (`NODE_ENV=production`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `CORS_ORIGIN`).
4. Vercel will build `@expiry-tracker/shared` and `@expiry-tracker/backend` and route incoming traffic to `apps/backend/api/index.ts`.

---

## 10. Android Development Build Instructions

Because `expo-widgets` compiles native Android widget providers and Jetpack Compose layouts, **Expo Go does not support home-screen widgets**. Use a custom Android development build:

### Option A: Local Android Build
1. Ensure Android Studio, JDK 17, and Android SDK are installed.
2. Generate native Android files and build locally:

   ```bash
   pnpm --filter @expiry-tracker/mobile android
   ```

### Option B: Expo EAS Cloud Build
1. Log in to Expo and initialize EAS:

   ```bash
   eas login
   cd apps/mobile
   eas build:configure
   ```

2. Trigger an Android development APK build using `apps/mobile/eas.json`:

   ```bash
   eas build --platform android --profile development
   ```

3. Install the resulting APK on your Android emulator or physical device, then start Metro with `pnpm dev:mobile`.

---

## Useful Workspace Scripts

| Script | Description |
| --- | --- |
| `pnpm dev:mobile` | Start the Expo Metro bundler |
| `pnpm dev:backend` | Build `@expiry-tracker/shared` and start Express in watch mode |
| `pnpm build:shared` | Compile `@expiry-tracker/shared` |
| `pnpm build:backend` | Build shared package and compile Express backend to `dist/` |
| `pnpm typecheck` | Run TypeScript checks across all workspace packages |
| `pnpm lint` | Run ESLint across all workspace packages |
