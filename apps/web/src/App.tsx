import { BrowserRouter, Route, Routes } from "react-router";
import { AppShell } from "./core/layout/AppShell";
import { enabledModules } from "./core/modules";
import { HomePage } from "./core/pages/HomePage";
import { CommunitiesPage } from "./core/pages/CommunitiesPage";
import { CommunityPage } from "./core/pages/CommunityPage";
import { NotFoundPage } from "./core/pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="communities" element={<CommunitiesPage />} />
          <Route path="communities/:id" element={<CommunityPage />} />
          {enabledModules.map((m) => (
            <Route key={m.id} path={`${m.path.slice(1)}/*`} element={m.element} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
