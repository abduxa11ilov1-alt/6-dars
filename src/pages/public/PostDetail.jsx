import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { useBlog } from "../../context/BlogContext";
import { ArrowLeftIcon, ClockIcon, EyeIcon } from "../../components/Icons";
import PostCard from "../../components/PostCard";

function estimateReadTime(content = []) {
  const words = content.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

function PostDetail() {
  const { id } = useParams();
  const { posts, incrementViews } = useBlog();
  const viewedIdRef = useRef(null);

  const post = posts.find((p) => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
    if (post && viewedIdRef.current !== post.id) {
      viewedIdRef.current = post.id;
      incrementViews(post.id);
    }
  }, [post?.id, incrementViews]);

  if (!post) {
    return (
      <div className="container section center empty-state">
        <h2>Post not found</h2>
        <p className="muted">It may have been removed or moved.</p>
        <Link to="/posts" className="btn btn-primary btn-sm">
          Back to all posts
        </Link>
      </div>
    );
  }

  const related = posts
    .filter((p) => p.id !== post.id && p.status === "Published")
    .slice(0, 2);

  const readTime = estimateReadTime(post.content);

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
        <div className="article-author-bar">
          <span className="nav-avatar">{post.author.slice(0, 1).toUpperCase()}</span>
          <div>
            <strong>{post.author}</strong>
            <div className="article-stats muted small">
              <span>{post.date}</span>
              <span>·</span>
              <span className="inline-meta">
                <ClockIcon size={14} /> {readTime} min read
              </span>
              <span>·</span>
              <span className="inline-meta">
                <EyeIcon size={14} /> {post.views.toLocaleString()} views
              </span>
            </div>
          </div>
        </div>
        <img src={post.image} alt={post.title} className="article-cover" />
        <div className="article-body">
          {post.content.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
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
            <div className="grid-2">
              {related.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default PostDetail;
