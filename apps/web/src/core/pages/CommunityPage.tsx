import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ApiError, apiFetch } from "../api";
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

    apiFetch<Community>(`/communities/${id}`)
      .then((data) => {
        setCommunity(data);
      })
      .catch((err) => {
        if (err instanceof ApiError && err.status === 404) {
          setNotFound(true);
          return;
        }
        setError(err instanceof ApiError ? err.message : "Could not load community");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading community...</p>;
  if (notFound) {
    return (
      <section>
        <p>Community not found.</p>
        <Link to="/communities">Back to communities</Link>
      </section>
    );
  }
  if (error) return <p>{error}</p>;
  if (!community) return null;

  return (
    <section>
      <h1>{community.name}</h1>
      {community.description && <p>{community.description}</p>}
      <Link to="/communities">Back to communities</Link>
    </section>
  );
}
