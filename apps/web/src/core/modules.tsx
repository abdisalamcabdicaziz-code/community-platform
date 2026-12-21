import type { ReactNode } from "react";
import { EventsPage } from "../modules/events/EventsPage";
import { NotificationsPage } from "../modules/notifications/NotificationsPage";

export interface PlatformModule {
  id: string;
  label: string;
  path: string;
  element: ReactNode;
}

const allModules: PlatformModule[] = [
  { id: "events", label: "Events", path: "/events", element: <EventsPage /> },
  {
    id: "notifications",
    label: "Notifications",
    path: "/notifications",
    element: <NotificationsPage />,
  },
];

const flags = (import.meta.env.VITE_ENABLED_MODULES ?? "")
  .split(",")
  .map((s: string) => s.trim())
  .filter(Boolean);

export const enabledModules =
  flags.length > 0 ? allModules.filter((m) => flags.includes(m.id)) : allModules;
