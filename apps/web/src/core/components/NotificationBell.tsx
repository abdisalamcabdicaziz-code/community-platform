import { Link } from "react-router-dom";

export function NotificationBell({ unreadCount = 0 }: { unreadCount?: number }) {
  return (
    <Link to="/notifications" aria-label="Notifications">
      🔔 {unreadCount > 0 ? <span>({unreadCount})</span> : null}
    </Link>
  );
}
