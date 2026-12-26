import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api";
import { useToast } from "../../context/ToastContext";
import { CATEGORIES } from "../../data/posts";
import { sanitizeImageUrl, formatDate } from "../../utils/security";
import fallbackImg from "../../images/image.jpg";
import {
  FileTextIcon,
  CheckCircleIcon,
  ClockIcon,
  EyeIcon,
  PenIcon,
  TrashIcon,
  SearchIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  RefreshIcon,
} from "../../components/Icons";
import Button from "../../components/Button";
import ConfirmModal from "../../components/ConfirmModal";

const PAGE_LIMIT = 10;

function Dashboard() {
  const { success, error: toastError } = useToast();

  const [stats, setStats] = useState({
    totalPosts: 0,
    published: 0,
    drafts: 0,
    totalViews: 0,
  });
  const [posts, setPosts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);

  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const loadData = useCallback(
    (signal) => {
      setLoading(true);
      setError("");

      Promise.all([
        api.getStats(signal),
        api.getPosts(
          {
            status: statusFilter,
            category: categoryFilter === "All" ? "all" : categoryFilter,
            search: debouncedSearch,
            page,
            limit: PAGE_LIMIT,
          },
          signal
        ),
      ])
        .then(([statsData, postsData]) => {
          if (statsData) {
            setStats({
              totalPosts: statsData.totalPosts ?? 0,
              published: statsData.published ?? 0,
              drafts: statsData.drafts ?? 0,
              totalViews: statsData.totalViews ?? 0,
            });
          }
          setPosts(Array.isArray(postsData?.posts) ? postsData.posts : []);
          setTotal(Number(postsData?.total) || 0);
          setPages(Math.max(1, Number(postsData?.pages) || 1));
        })
        .catch((err) => {
          if (err.name === "AbortError") return;
          setError(err.message || "Failed to load dashboard data.");
        })
        .finally(() => {
          if (!signal?.aborted) setLoading(false);
        });
    },
    [statusFilter, categoryFilter, debouncedSearch, page]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadData(controller.signal);
    return () => controller.abort();
  }, [loadData]);

  const handleToggleStatus = async (post) => {
    const nextStatus = post.status === "Published" ? "Draft" : "Published";
    setBusyId(post.id);
    try {
      await api.updatePost(post.id, { status: nextStatus });
      success(
        nextStatus === "Published"
          ? `"${post.title}" published.`
          : `"${post.title}" moved to drafts.`
      );
      loadData();
    } catch (err) {
      toastError(err.message || "Failed to update status.");
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.deletePost(deleteTarget.id);
      success(`"${deleteTarget.title}" deleted.`);
      setDeleteTarget(null);
      if (posts.length === 1 && page > 1) {
        setPage((p) => p - 1);
      } else {
        loadData();
      }
    } catch (err) {
      toastError(err.message || "Failed to delete post.");
    } finally {
      setDeleting(false);
    }
  };

  const statCards = [
    { label: "Total Posts", value: stats.totalPosts, Icon: FileTextIcon, tone: "indigo" },
    { label: "Published", value: stats.published, Icon: CheckCircleIcon, tone: "green" },
    { label: "Drafts", value: stats.drafts, Icon: ClockIcon, tone: "amber" },
    {
      label: "Total Views",
      value: (stats.totalViews || 0).toLocaleString(),
      Icon: EyeIcon,
      tone: "violet",
    },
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
        {statCards.map(({ label, value, Icon, tone }) => (
          <div className="stat" key={label}>
            <div className="stat-head">
              <span className="muted small">{label}</span>
              <span className={`stat-icon ${tone}`}>
                <Icon size={18} />
              </span>
            </div>
            <strong>{loading ? "—" : value}</strong>
          </div>
        ))}
      </div>

      <div className="table-toolbar">
        <div className="filters-left">
          {["All", "Published", "Draft"].map((status) => (
            <button
              key={status}
              type="button"
              className={`chip chip-sm ${statusFilter === status ? "active" : ""}`}
              onClick={() => {
                setStatusFilter(status);
                setPage(1);
              }}
            >
              {status}
            </button>
          ))}
          <select
            className="input select-sm"
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="search-wrap table-search">
          <SearchIcon size={16} className="search-icon" />
          <input
            type="search"
            className="input search-sm"
            placeholder="Search posts..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setPage(1);
            }}
            aria-label="Search dashboard posts"
          />
        </div>
      </div>

      {error ? (
        <div className="table-wrap empty-state center">
          <p className="error">{error}</p>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => loadData()}
          >
            <RefreshIcon size={15} />
            <span>Retry</span>
          </button>
        </div>
      ) : (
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
              {loading ? (
                [1, 2, 3, 4, 5].map((n) => (
                  <tr key={n} aria-hidden="true">
                    <td>
                      <div className="skeleton skeleton-text" />
                    </td>
                    <td>
                      <div className="skeleton skeleton-tag" />
                    </td>
                    <td>
                      <div className="skeleton skeleton-tag" />
                    </td>
                    <td>
                      <div className="skeleton skeleton-tag" />
                    </td>
                    <td>
                      <div className="skeleton skeleton-tag" />
                    </td>
                  </tr>
                ))
              ) : (
                posts.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="table-post">
                        <img
                          src={sanitizeImageUrl(p.image, fallbackImg)}
                          alt=""
                          className="table-thumb"
                          onError={(e) => {
                            if (e.currentTarget.src !== fallbackImg) {
                              e.currentTarget.src = fallbackImg;
                            }
                          }}
                        />
                        <div className="table-post-meta">
                          <Link to={`/posts/${p.id}`} className="table-title">
                            {p.title}
                          </Link>
                          <span className="muted small">
                            {formatDate(p.createdAt)}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="tag">{p.category}</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        disabled={busyId === p.id}
                        className={`status-btn status ${p.status === "Published" ? "ok" : "draft"}`}
                        onClick={() => handleToggleStatus(p)}
                        title="Click to toggle Published / Draft"
                      >
                        {busyId === p.id ? "Saving…" : p.status}
                      </button>
                    </td>
                    <td className="tabular">{(p.views || 0).toLocaleString()}</td>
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
                          onClick={() => setDeleteTarget(p)}
                        >
                          <TrashIcon size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {!loading && posts.length === 0 && (
            <div className="center pad">
              <p className="muted">
                No matching posts found. Try another filter or create a new post.
              </p>
            </div>
          )}
        </div>
      )}

      {!loading && !error && pages > 1 && (
        <nav className="pagination admin-pagination" aria-label="Dashboard pagination">
          <span className="muted small">
            Page {page} of {pages} ({total} posts)
          </span>
          <div className="pagination-controls">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              <ChevronLeftIcon size={16} />
              <span>Prev</span>
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={page >= pages}
              onClick={() => setPage((p) => p + 1)}
            >
              <span>Next</span>
              <ChevronRightIcon size={16} />
            </button>
          </div>
        </nav>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete article?"
        message={
          deleteTarget
            ? `Are you sure you want to permanently delete "${deleteTarget.title}"? This action cannot be undone.`
            : ""
        }
        confirmText="Delete post"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (!deleting) setDeleteTarget(null);
        }}
      />
    </>
  );
}

export default Dashboard;
