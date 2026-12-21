import { useEffect, useState } from "react";
import { Link } from "react-router";
import { apiFetch } from "../../core/api";

interface EventItem {
  _id: string;
  title: string;
  venue: string;
  startsAt: string;
  capacity: number;
  rsvpCount: number;
}

export function EventsListPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<EventItem[]>("/events")
      .then(setEvents)
      .catch((e: Error) => setError(e.message));
  }, []);

  return (
    <div>
      <h1>Events</h1>
      <Link to="new">Create Event</Link>
      {error && <p>{error}</p>}
      <ul>
        {events.map((ev) => (
          <li key={ev._id}>
            <Link to={ev._id}>{ev.title}</Link> — {ev.venue} ({ev.rsvpCount}/{ev.capacity})
          </li>
        ))}
      </ul>
    </div>
  );
}
