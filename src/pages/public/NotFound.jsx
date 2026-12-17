import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container section center">
      <h1>Page not found</h1>
      <p className="muted">The page you are looking for does not exist.</p>
      <Link to="/" className="read-more">Go to home</Link>
    </div>
  );
}

export default NotFound;
