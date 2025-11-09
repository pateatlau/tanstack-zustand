# TanStack Query v5 + Zustand v5 + React 19 + Tailwind v4 Starter

Stack: Vite, React 19, @tanstack/react-query v5, Zustand v5, Axios, graphql-request, Zod, MSW, Tailwind CSS v4, ESLint/Prettier, Strict TS.

## Quick Start (npm)
```bash
npm install
npm run msw:init   # copies public/mockServiceWorker.js
npm run dev
```

Open http://localhost:5173

## Build and Run with Docker
```bash
docker build -t tanstack-zustand-app .
docker run -p 8080:80 tanstack-zustand-app
```

Build-time API endpoints (Vite reads VITE_* only at build time):
```bash
docker build   --build-arg VITE_API_URL=/api   --build-arg VITE_GRAPHQL_URL=/api/graphql   -t tanstack-zustand-app .
```

## Docker Compose
Default (frontend only):
```bash
docker compose up --build
```

Enable backend and Postgres (when you add ./backend):
```bash
docker compose --profile stack up --build
```

## Notes
- Tailwind v4 uses CSS-first config: see `src/style.css` and `@tailwindcss/vite` plugin.
- MSW runs automatically in dev (`src/setupMSW.ts`). It is disabled in production builds.
- API URLs: by default, frontend targets `/api` and `/api/graphql`. In Docker, Nginx proxies those paths to the `backend` service when the stack profile is enabled.
- Runtime environment variables do not affect a Vite-built SPA; use build-time `VITE_*` variables or the Nginx proxy.

## Type safety
- All incoming data validated with Zod before use.
- Queries and mutations are fully typed and propagate `AppError` in errors.
- Strict TS config with additional safety flags.
