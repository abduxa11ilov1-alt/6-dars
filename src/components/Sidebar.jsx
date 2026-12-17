import { NavLink, Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <Link to="/" className="logo">Inkly</Link>
      <nav>
        <NavLink to="/dashboard" end>Overview</NavLink>
        <NavLink to="/dashboard/create-post">New post</NavLink>
        <NavLink to="/posts">View site</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
