import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { ApiError, apiFetch } from "../../core/api";

export function CreateEventPage() {
  const navigate = useNavigate();
  const [community, setCommunity] = useState("");
  const [title, setTitle] = useState("");
  const [venue, setVenue] = useState("");
  const [startsAt, setStartsAt] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const [capacity, setCapacity] = useState(50);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const created = await apiFetch<{ _id: string }>("/events", {
        method: "POST",
        body: JSON.stringify({ community, title, venue, startsAt, endsAt, capacity }),
      });
      navigate(`/events/${created._id}`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to create event");
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <h1>Create Event</h1>
      <input placeholder="Community ID" value={community} onChange={(e) => setCommunity(e.target.value)} required />
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <input placeholder="Venue" value={venue} onChange={(e) => setVenue(e.target.value)} required />
      <input type="datetime-local" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} required />
      <input type="datetime-local" value={endsAt} onChange={(e) => setEndsAt(e.target.value)} required />
      <input type="number" min={1} max={5000} value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} required />
      <button type="submit">Create</button>
      {error && <p>{error}</p>}
    </form>
  );
}
