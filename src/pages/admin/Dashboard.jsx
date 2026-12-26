import { useState } from "react";
import { Link } from "react-router-dom";
import { useBlog } from "../../context/BlogContext";
import {
  FileTextIcon,
  CheckCircleIcon,
  ClockIcon,
  EyeIcon,
  PenIcon,
  TrashIcon,
  SearchIcon,
} from "../../components/Icons";
import Button from "../../components/Button";

function Dashboard() {
  const { posts, deletePost, togglePostStatus } = useBlog();
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const total = posts.length;
  const published = posts.filter((p) => p.status === "Published").length;
  const drafts = total - published;
  const views = posts.reduce((sum, p) => sum + p.views, 0);

  const visiblePosts = posts.filter((p) => {
    const matchesStatus = filter === "All" || p.status === filter;
    const matchesQuery = p.title.toLowerCase().includes(query.trim().toLowerCase());
    return matchesStatus && matchesQuery;
  });

  const stats = [
    { label: "Total Posts", value: total, Icon: FileTextIcon, tone: "indigo" },
    { label: "Published", value: published, Icon: CheckCircleIcon, tone: "green" },
    { label: "Drafts", value: drafts, Icon: ClockIcon, tone: "amber" },
    { label: "Total Views", value: views.toLocaleString(), Icon: EyeIcon, tone: "violet" },
  ];

  return (
    <>
      <div className="section-head">
        <div>
          <h1 className="admin-title">Dashboard</h1>
          <p className="muted">Manage your articles, drafts, and reading performance.</p>
        </div>
        <Button to="/dashboard/create-post">New post</Button>
      </div>

      <div className="stats-4">
        {stats.map(({ label, value, Icon, tone }) => (
          <div className="stat" key={label}>
            <div className="stat-head">
              <span className="muted small">{label}</span>
              <span className={`stat-icon ${tone}`}>
                <Icon size={18} />
              </span>
            </div>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <div className="table-toolbar">
        <div className="filters-left">
          {["All", "Published", "Draft"].map((status) => (
            <button
              key={status}
              type="button"
              className={`chip chip-sm ${filter === status ? "active" : ""}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="search-wrap table-search">
          <SearchIcon size={16} className="search-icon" />
          <input
            type="search"
            className="input search-sm"
            placeholder="Filter posts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Article</th>
              <th>Category</th>
              <th>Status</th>
              <th>Views</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visiblePosts.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="table-post">
                    <img src={p.image} alt="" className="table-thumb" />
                    <div>
                      <Link to={`/posts/${p.id}`} className="table-title">
                        {p.title}
                      </Link>
                      <span className="muted small">{p.date}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="tag">{p.category}</span>
                </td>
                <td>
                  <button
                    type="button"
                    className={`status-btn status ${p.status === "Published" ? "ok" : "draft"}`}
                    onClick={() => togglePostStatus(p.id)}
                    title="Click to toggle status"
                  >
                    {p.status}
                  </button>
                </td>
                <td className="tabular">{p.views.toLocaleString()}</td>
                <td>
                  <div className="table-actions">
                    <Link
                      to={`/posts/${p.id}`}
                      className="icon-btn"
                      title="View post"
                      aria-label={`View ${p.title}`}
                    >
                      <EyeIcon size={16} />
                    </Link>
                    <Link
                      to={`/dashboard/edit-post/${p.id}`}
                      className="icon-btn"
                      title="Edit post"
                      aria-label={`Edit ${p.title}`}
                    >
                      <PenIcon size={16} />
                    </Link>
                    <button
                      type="button"
                      className="icon-btn danger"
                      title="Delete post"
                      aria-label={`Delete ${p.title}`}
                      onClick={() => deletePost(p.id)}
                    >
                      <TrashIcon size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visiblePosts.length === 0 && (
          <p className="center muted pad">
            No matching posts found. Try another filter or create a new post.
          </p>
        )}
      </div>
    </>
  );
}

export default Dashboard;
