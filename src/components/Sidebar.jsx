import { NavLink, Link, useNavigate } from "react-router-dom";
import { useBlog } from "../context/BlogContext";
import { LogoMark, GridIcon, PlusCircleIcon, ExternalIcon, LogOutIcon } from "./Icons";

function Sidebar() {
  const { user, logout } = useBlog();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className="sidebar">
      <Link to="/" className="logo">
        <LogoMark size={26} />
        <span>Inkly</span>
      </Link>
      <nav aria-label="Dashboard navigation">
        <NavLink to="/dashboard" end>
          <GridIcon size={18} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/dashboard/create-post">
          <PlusCircleIcon size={18} />
          <span>Create post</span>
        </NavLink>
        <NavLink to="/posts">
          <ExternalIcon size={18} />
          <span>View site</span>
        </NavLink>
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <span className="nav-avatar">
            {(user?.name || "A").slice(0, 1).toUpperCase()}
          </span>
          <div className="sidebar-user-info">
            <strong>{user?.name || "Aziza Karimova"}</strong>
            <span className="muted small">{user?.email || "author@inkly.app"}</span>
          </div>
        </div>
        {user ? (
          <button type="button" className="sidebar-logout" onClick={handleLogout}>
            <LogOutIcon size={16} />
            <span>Sign out</span>
          </button>
        ) : (
          <Link to="/login" className="sidebar-logout">
            <span>Sign in</span>
          </Link>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
