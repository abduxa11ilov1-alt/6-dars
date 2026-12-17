import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="logo">Inkly</Link>
          <p className="muted">A place to write, read and get inspired.</p>
        </div>
        <div>
          <h4>Categories</h4>
          <Link to="/posts">Technology</Link>
          <Link to="/posts">Design</Link>
          <Link to="/posts">Lifestyle</Link>
        </div>
        <div>
          <h4>Account</h4>
          <Link to="/login">Sign in</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </div>
      <p className="copyright muted">© 2026 Inkly. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
