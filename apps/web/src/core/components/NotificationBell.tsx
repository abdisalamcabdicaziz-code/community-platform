import { useEffect, useState } from "react";
import { Link } from "react-router";
import { apiFetch } from "../api";

export function NotificationBell() {
  const [count, setCount] = useState(0);
  const hasToken = Boolean(localStorage.getItem("token"));

  useEffect(() => {
    if (!hasToken) return;
    const load = () => {
      if (document.visibilityState !== "visible") return;
      apiFetch<{ count: number }>("/notifications/unread-count")
        .then((r) => setCount(r.count))
        .catch(() => undefined);
    };
    load();
    const timer = setInterval(load, 30_000);
    return () => clearInterval(timer);
  }, [hasToken]);

  if (!hasToken) return null;
  return (
    <Link to="/notifications" aria-label={`${count} unread notifications`}>
      🔔 {count || ""}
    </Link>
  );
}
