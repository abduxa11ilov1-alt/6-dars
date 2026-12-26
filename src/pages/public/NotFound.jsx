import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container section center empty-state">
      <span className="tag">404</span>
      <h1>Page not found</h1>
      <p className="muted">The page you are looking for does not exist or has been moved.</p>
      <Link to="/" className="btn btn-primary btn-sm">
        Go to home
      </Link>
    </div>
  );
}

export default NotFound;
