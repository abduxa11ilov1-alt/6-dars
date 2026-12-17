import { NavLink, Link } from "react-router-dom";
import Button from "./Button";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          Inkly
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/posts">Posts</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <Button to="/login">Sign in</Button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
