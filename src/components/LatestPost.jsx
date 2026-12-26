import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { ArrowRightIcon, RefreshIcon } from "./Icons";
import PostCard from "./PostCard";

function LatestPost() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchLatest = useCallback((signal) => {
    setLoading(true);
    setError("");
    api
      .getPosts({ page: 1, limit: 3 }, signal)
      .then((data) => {
        setPosts(Array.isArray(data?.posts) ? data.posts : []);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message || "Failed to load latest posts.");
      })
      .finally(() => {
        if (!signal?.aborted) setLoading(false);
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchLatest(controller.signal);
    return () => controller.abort();
  }, [fetchLatest]);

  return (
    <section className="section section-soft">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Latest posts</h2>
            <p className="muted">Fresh writing directly from our community.</p>
          </div>
          <Link to="/posts" className="read-more inline-link">
            <span>View all</span>
            <ArrowRightIcon size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="grid-3">
            {[1, 2, 3].map((n) => (
              <div className="skeleton-card" key={n} aria-hidden="true">
                <div className="skeleton skeleton-img" />
                <div className="skeleton-body">
                  <div className="skeleton skeleton-tag" />
                  <div className="skeleton skeleton-title" />
                  <div className="skeleton skeleton-text" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="error-box center">
            <p className="error">{error}</p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => fetchLatest()}
            >
              <RefreshIcon size={15} />
              <span>Retry</span>
            </button>
          </div>
        ) : posts.length === 0 ? (
          <p className="center muted pad">No published posts yet.</p>
        ) : (
          <div className="grid-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default LatestPost;
