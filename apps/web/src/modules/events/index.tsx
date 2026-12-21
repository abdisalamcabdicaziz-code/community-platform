import { Route, Routes } from "react-router";
import type { PlatformModule } from "../../core/modules";
import { RequireAuth } from "../../core/auth/RequireAuth";
import { EventsListPage } from "./EventsListPage";
import { EventDetailPage } from "./EventDetailPage";
import { CreateEventPage } from "./CreateEventPage";

function EventsRoutes() {
  return (
    <Routes>
      <Route index element={<EventsListPage />} />
      <Route path="new" element={<RequireAuth><CreateEventPage /></RequireAuth>} />
      <Route path=":id" element={<EventDetailPage />} />
    </Routes>
  );
}

export const eventsModule: PlatformModule = {
  id: "events",
  label: "Events",
  path: "/events",
  element: <EventsRoutes />,
};
