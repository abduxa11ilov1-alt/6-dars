import { useState, useEffect, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../../services/api";
import {
  sanitizeImageUrl,
  formatDate,
  estimateReadTime,
  parseContentBlocks,
} from "../../utils/security";
import fallbackImg from "../../images/image.jpg";
import {
  ArrowLeftIcon,
  ClockIcon,
  EyeIcon,
  RefreshIcon,
} from "../../components/Icons";
import PostCard from "../../components/PostCard";

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");

  const fetchPost = useCallback(
    (signal) => {
      setLoading(true);
      setError("");
      setNotFound(false);

      api
        .getPostById(id, signal)
        .then((data) => {
          const item = data?.post || data;
          if (!item || !item.id) {
            setNotFound(true);
            return;
          }
          setPost(item);
          setRelated(Array.isArray(data?.related) ? data.related : []);
        })
        .catch((err) => {
          if (err.name === "AbortError") return;
          if (err.status === 404) {
            setNotFound(true);
          } else {
            setError(err.message || "Failed to load article.");
          }
        })
        .finally(() => {
          if (!signal?.aborted) setLoading(false);
        });
    },
    [id]
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    const controller = new AbortController();
    fetchPost(controller.signal);
    return () => controller.abort();
  }, [fetchPost]);

  if (loading) {
    return (
      <div className="container article" aria-busy="true">
        <div className="skeleton skeleton-tag" />
        <div className="skeleton skeleton-heading" />
        <div className="skeleton skeleton-text short" />
        <div className="skeleton skeleton-cover-lg" />
        <div className="skeleton skeleton-text" />
        <div className="skeleton skeleton-text" />
        <div className="skeleton skeleton-text short" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="container section center empty-state">
        <span className="tag">404</span>
        <h2>Post not found</h2>
        <p className="muted">This article may have been removed or moved.</p>
        <Link to="/posts" className="btn btn-primary btn-sm">
          Back to all posts
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container section center empty-state">
        <h2>Could not load article</h2>
        <p className="error">{error}</p>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => fetchPost()}
        >
          <RefreshIcon size={15} />
          <span>Retry</span>
        </button>
      </div>
    );
  }

  const readTime = estimateReadTime(post.content);
  const blocks = parseContentBlocks(post.content);
  const imageSrc = sanitizeImageUrl(post.image, fallbackImg);
  const authorName = post.author || "Admin";

  return (
    <>
      <article className="container article">
        <Link to="/posts" className="back inline-link">
          <ArrowLeftIcon size={16} />
          <span>All posts</span>
        </Link>

        <div className="article-meta-top">
          <span className="tag">{post.category}</span>
          {post.status === "Draft" && <span className="status draft">Draft preview</span>}
        </div>

        <h1>{post.title}</h1>

        {post.excerpt && <p className="article-lead muted">{post.excerpt}</p>}

        <div className="article-author-bar">
          <span className="nav-avatar">{authorName.slice(0, 1).toUpperCase()}</span>
          <div>
            <strong>{authorName}</strong>
            <div className="article-stats muted small">
              <span>{formatDate(post.createdAt)}</span>
              <span>·</span>
              <span className="inline-meta">
                <ClockIcon size={14} /> {readTime} min read
              </span>
              <span>·</span>
              <span className="inline-meta">
                <EyeIcon size={14} /> {(post.views || 0).toLocaleString()} views
              </span>
            </div>
          </div>
        </div>

        <img
          src={imageSrc}
          alt={post.title}
          className="article-cover"
          onError={(e) => {
            if (e.currentTarget.src !== fallbackImg) {
              e.currentTarget.src = fallbackImg;
            }
          }}
        />

        <div className="article-body">
          {blocks.map((block, i) => {
            if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
            if (block.type === "h3") return <h3 key={i}>{block.text}</h3>;
            return <p key={i}>{block.text}</p>;
          })}
        </div>
      </article>

      {related.length > 0 && (
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <div>
                <h2>Related posts</h2>
                <p className="muted">More stories you might enjoy.</p>
              </div>
              <Link to="/posts" className="read-more">
                Explore all
              </Link>
            </div>
            <div className={related.length >= 3 ? "grid-3" : "grid-2"}>
              {related.slice(0, 3).map((item) => (
                <PostCard key={item.id} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default PostDetail;
