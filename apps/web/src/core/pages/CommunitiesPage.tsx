import { useEffect, useState } from "react";
import { CommunityCard, type Community } from "../components/CommunityCard";

export function CommunitiesPage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [input, setInput] = useState("");     // what's typed
  const [query, setQuery] = useState("");     // what was searched
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const url = query ? `/api/communities?search=${encodeURIComponent(query)}` : "/api/communities";
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Could not load communities (${res.status})`);
        return res.json();
      })
      .then(setCommunities)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [query]);                                   // run again whenever query changes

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
      {error && <p className="error">{error}</p>}
      {!loading && !error && communities.length === 0 && (
        <p>No communities found. Try another search.</p>
      )}
      <div className="grid">
        {communities.map((c) => <CommunityCard key={c._id} community={c} />)}
      </div>
    </section>
  );
}
