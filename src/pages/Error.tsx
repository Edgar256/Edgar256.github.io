import { Link } from "react-router-dom";

export default function Error() {
  return (
    <main className="container section">
      <h1>Page not found</h1>
      <p className="muted">That address doesn't lead anywhere on this site.</p>
      <Link className="btn btn-primary" to="/">
        Back to home
      </Link>
    </main>
  );
}
