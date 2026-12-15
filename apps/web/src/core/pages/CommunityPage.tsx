import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Community } from "../components/CommunityCard";

export function CommunityPage() {
  const { id } = useParams();
  const [community, setCommunity] = useState<Community | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setNotFound(false);

    fetch(`/api/communities/${id}`)
      .then((res) => {
        if (res.status === 404) {
          setNotFound(true);
          return null;
        }
        if (!res.ok) throw new Error(`Could not load community (${res.status})`);
        return res.json();
      })
      .then((data) => {
        if (data) setCommunity(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading community...</p>;
  if (notFound) {
    return (
      <section>
        <p>This community doesn't exist</p>
        <Link to="/communities">Back to communities</Link>
      </section>
    );
  }
  if (error) return <p className="error">{error}</p>;
  if (!community) return null;

  return (
    <article>
      <h1>{community.name}</h1>
      <span className="tag">{community.type}</span>
      <p>{community.description || "No description yet."}</p>
      <Link to="/communities">Back to communities</Link>
    </article>
  );
}
