import { useEffect, useState } from "react";
import { apiFetch } from "../../core/api";

interface EventItem {
  _id: string;
  title: string;
  description?: string;
  startsAt: string;
  rsvps?: string[];
}

export function EventsPage({ currentUserId }: { currentUserId?: string }) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [title, setTitle] = useState("");
  const [startsAt, setStartsAt] = useState("");
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    apiFetch<EventItem[]>("/events")
      .then(setEvents)
      .catch((e: Error) => setError(e.message));
  };

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await apiFetch("/events", {
        method: "POST",
        body: JSON.stringify({ title, startsAt }),
      });
      setTitle("");
      setStartsAt("");
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleRsvp(id: string) {
    setError(null);
    try {
      await apiFetch(`/events/${id}/rsvp`, { method: "POST" });
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <section>
      <h1>Events</h1>
      {error && <p role="alert">{error}</p>}
      <form onSubmit={handleCreate}>
        <input
          placeholder="Event title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="datetime-local"
          value={startsAt}
          onChange={(e) => setStartsAt(e.target.value)}
          required
        />
        <button type="submit">Create Event</button>
      </form>
      <ul>
        {events.map((ev) => {
          const going = currentUserId ? ev.rsvps?.includes(currentUserId) : false;
          return (
            <li key={ev._id}>
              <strong>{ev.title}</strong> — {new Date(ev.startsAt).toLocaleString()}{" "}
              <button type="button" onClick={() => handleRsvp(ev._id)}>
                {going ? "Going ✓" : "RSVP"}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
