# Community Platform

Full-stack monorepo with React, TypeScript, and React Router (`apps/web`) and NestJS/Mongoose (`apps/api`), configured with npm workspaces.

## Project Structure

- `package.json` — Root workspace configuration (`apps/api`, `apps/web`).
- `apps/api/src/core/notifications/` — Notifications schema, service, controller, module, and `membership.joined` listener.
- `apps/api/src/modules/events/` — Events module with manifest, schemas, DTOs, service, controller, and conditional registration.
- `apps/web/src/core/api.ts` — Shared `apiFetch` client with `ApiError`, token storage, and refresh retry.
- `apps/web/src/core/auth/RequireAuth.tsx` — Route guard for authenticated pages.
- `apps/web/src/core/components/NotificationBell.tsx` — Header notification bell with 30s visibility-aware polling.
- `apps/web/src/core/layout/AppShell.tsx` — Main application layout and navigation shell.
- `apps/web/src/core/modules.tsx` — Module registry and feature-flag filtering (`VITE_ENABLED_MODULES`).
- `apps/web/src/modules/events/` — Events list, detail/RSVP, create form, and routes.
- `apps/web/src/core/pages/` — Core pages (`CommunitiesPage.tsx`, `CommunityPage.tsx`, `NotFoundPage.tsx`).

## Commands

- Run workspace tests: `npm test -w apps/api`
