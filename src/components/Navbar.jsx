import { useState, useEffect } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { LogoMark, MenuIcon, CloseIcon, LogOutIcon } from "./Icons";
import Button from "./Button";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { info } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    info("Signed out successfully.");
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          <LogoMark size={26} />
          <span>Inkly</span>
        </Link>

        <nav className="nav-links desktop-nav" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/posts">Posts</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          {isAuthenticated ? (
            <div className="nav-user">
              <span className="nav-avatar" title={user?.name}>
                {(user?.name || "A").slice(0, 1).toUpperCase()}
              </span>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
                <LogOutIcon size={15} />
                <span>Sign out</span>
              </button>
            </div>
          ) : (
            <Button to="/login" className="btn-sm">Sign in</Button>
          )}
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-nav-backdrop" onClick={() => setMenuOpen(false)}>
          <nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/posts">Posts</NavLink>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <div className="mobile-nav-divider" />
            {isAuthenticated ? (
              <button type="button" className="btn btn-outline btn-full" onClick={handleLogout}>
                <LogOutIcon size={16} />
                <span>Sign out ({user?.name})</span>
              </button>
            ) : (
              <Button to="/login" className="btn-full">Sign in</Button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
