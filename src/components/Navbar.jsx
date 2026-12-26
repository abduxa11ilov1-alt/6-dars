import { NavLink, Link } from "react-router-dom";
import { useBlog } from "../context/BlogContext";
import { LogoMark } from "./Icons";
import Button from "./Button";

function Navbar() {
  const { user, logout } = useBlog();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          <LogoMark size={26} />
          <span>Inkly</span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/posts">Posts</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          {user ? (
            <div className="nav-user">
              <span className="nav-avatar" title={user.email}>
                {user.name.slice(0, 1).toUpperCase()}
              </span>
              <button type="button" className="btn btn-outline btn-sm" onClick={logout}>
                Sign out
              </button>
            </div>
          ) : (
            <Button to="/login" className="btn btn-primary btn-sm">Sign in</Button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
