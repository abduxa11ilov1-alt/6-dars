import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import {
  LogoMark,
  GridIcon,
  PlusCircleIcon,
  ExternalIcon,
  LogOutIcon,
  CloseIcon,
} from "./Icons";

function Sidebar({ open = false, onClose }) {
  const { user, logout } = useAuth();
  const { info } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    info("Signed out successfully.");
    navigate("/login");
  };

  return (
    <>
      {open && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar${open ? " open" : ""}`}>
        <div className="sidebar-top">
          <Link to="/" className="logo" onClick={onClose}>
            <LogoMark size={26} />
            <span>Inkly</span>
          </Link>
          <button
            type="button"
            className="icon-btn sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <nav aria-label="Dashboard navigation">
          <NavLink to="/dashboard" end onClick={onClose}>
            <GridIcon size={18} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/dashboard/create-post" onClick={onClose}>
            <PlusCircleIcon size={18} />
            <span>Create post</span>
          </NavLink>
          <NavLink to="/posts" onClick={onClose}>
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
              <strong>{user?.name || "Admin"}</strong>
              <span className="muted small">{user?.role || "Administrator"}</span>
            </div>
          </div>
          <button type="button" className="sidebar-logout" onClick={handleLogout}>
            <LogOutIcon size={16} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
