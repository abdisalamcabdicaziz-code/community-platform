import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { ApiError, apiFetch } from "../../core/api";

interface EventDetail {
  _id: string;
  title: string;
  description: string;
  venue: string;
  startsAt: string;
  capacity: number;
  rsvpCount: number;
  status: string;
}

export function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<EventDetail | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    if (!id) return;
    apiFetch<EventDetail>(`/events/${id}`)
      .then(setEvent)
      .catch((err) => setMessage(err instanceof ApiError ? err.message : "Failed to load event"));
  }, [id]);

  if (!event) return <p>{message || "Loading..."}</p>;

  const seatsLeft = event.capacity - event.rsvpCount;

  async function rsvp() {
    if (!event) return;
    setState("sending");
    try {
      const r = await apiFetch<{ rsvpCount: number }>(`/events/${event._id}/rsvp`, {
        method: "POST",
      });
      setEvent({ ...event, rsvpCount: r.rsvpCount });
      setState("done");
      setMessage("RSVP confirmed.");
    } catch (err) {
      setState("error");
      setMessage(err instanceof ApiError ? err.message : "Something went wrong");
    }
  }

  return (
    <div>
      <h1>{event.title}</h1>
      <p>{event.description}</p>
      <p>Venue: {event.venue} | Seats left: {seatsLeft}</p>
      <button onClick={rsvp} disabled={state === "sending" || seatsLeft <= 0}>
        {state === "sending" ? "Saving..." : "RSVP"}
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}
