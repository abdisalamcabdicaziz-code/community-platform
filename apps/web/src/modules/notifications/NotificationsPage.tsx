import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../../core/api";

interface NotificationItem {
  _id: string;
  type: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: string;
}

export function NotificationsPage() {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [unreadOnly, setUnreadOnly] = useState(false);

  const load = () => {
    const q = unreadOnly ? "?unreadOnly=true" : "";
    apiFetch<NotificationItem[]>(`/notifications${q}`)
      .then(setItems)
      .catch(() => undefined);
  };

  useEffect(() => {
    load();
  }, [unreadOnly]);

  async function markRead(id: string) {
    await apiFetch(`/notifications/${id}/read`, { method: "PATCH" });
    load();
  }

  async function markAllRead() {
    await apiFetch("/notifications/read-all", { method: "PATCH" });
    load();
  }

  return (
    <section>
      <h1>Notifications</h1>
      <div>
        <button type="button" onClick={() => setUnreadOnly((v) => !v)}>
          {unreadOnly ? "Show All" : "Unread Only"}
        </button>
        <button type="button" onClick={markAllRead}>
          Mark All Read
        </button>
      </div>
      <ul>
        {items.map((n) => (
          <li key={n._id} style={{ fontWeight: n.read ? "normal" : "bold" }}>
            {n.link ? <Link to={n.link}>{n.message}</Link> : n.message}{" "}
            {!n.read && (
              <button type="button" onClick={() => markRead(n._id)}>
                Mark read
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
