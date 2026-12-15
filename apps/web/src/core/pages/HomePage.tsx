import { Link } from "react-router";

export function HomePage() {
  return (
    <section>
      <h1>Welcome to Community Platform</h1>
      <p>Explore and join communities across the platform.</p>
      <Link to="/communities">Browse Communities</Link>
    </section>
  );
}
