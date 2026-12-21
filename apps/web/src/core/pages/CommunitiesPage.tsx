import { useEffect, useState } from "react";
import { ApiError, apiFetch } from "../api";
import { CommunityCard, type Community } from "../components/CommunityCard";

export function CommunitiesPage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const path = query ? `/communities?search=${encodeURIComponent(query)}` : "/communities";
    apiFetch<Community[]>(path)
      .then(setCommunities)
      .catch((err) => {
        const msg = err instanceof ApiError ? err.message : "Could not load communities";
        setError(msg);
      })
      .finally(() => setLoading(false));
  }, [query]);

  return (
    <section>
      <h1>Communities</h1>
      <form onSubmit={(e) => { e.preventDefault(); setQuery(input.trim()); }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search by name"
          aria-label="Search communities"
        />
        <button type="submit">Search</button>
      </form>
      {loading && <p>Loading communities...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <ul>
          {communities.map((c) => (
            <li key={c._id ?? c.id ?? c.name}>
              <CommunityCard community={c} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
