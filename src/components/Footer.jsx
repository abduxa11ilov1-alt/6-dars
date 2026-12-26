import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/posts";
import { LogoMark } from "./Icons";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="logo">
            <LogoMark size={24} />
            <span>Inkly</span>
          </Link>
          <p className="muted footer-desc">
            A calm, modern space for writers and curious readers to share ideas that matter.
          </p>
        </div>
        <div>
          <h4>Categories</h4>
          {CATEGORIES.map((category) => (
            <Link key={category} to={`/posts?category=${encodeURIComponent(category)}`}>
              {category}
            </Link>
          ))}
        </div>
        <div>
          <h4>Platform</h4>
          <Link to="/">Home</Link>
          <Link to="/posts">All posts</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Sign in</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <p className="muted small">© 2026 Inkly. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
