import type { ReactNode } from "react";
import { Navigate } from "react-router";

export function RequireAuth({ children }: { children: ReactNode }) {
  const hasToken = Boolean(localStorage.getItem("token"));
  if (!hasToken) return <Navigate to="/" replace />;
  return <>{children}</>;
}
