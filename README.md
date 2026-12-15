# Community Platform

App Shell and Communities Directory built with React, TypeScript, and React Router.

## Project Structure

- `apps/web/src/core/layout/AppShell.tsx` — Main application layout with header, navigation (including enabled modules), and `<Outlet />`.
- `apps/web/src/core/modules.tsx` — `PlatformModule` interface and feature-flag filter (`getEnabledModules`).
- `apps/web/src/core/components/CommunityCard.tsx` — Card component displaying community details.
- `apps/web/src/core/pages/CommunitiesPage.tsx` — Searchable directory of communities.
- `apps/web/src/core/pages/CommunityPage.tsx` — Single community detail view reading `:id`.
- `apps/web/src/core/pages/NotFoundPage.tsx` — 404 fallback page.
- `apps/web/src/modules/` — Reserved directory for future feature modules.
- `apps/web/src/App.tsx` — Application route configuration.
