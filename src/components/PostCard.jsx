import { Link } from "react-router-dom";

function PostCard({ post }) {
  return (
    <article className="post-card">
      <div
        className="post-cover"
        style={{
          background: `linear-gradient(135deg, hsl(${post.hue} 80% 60%), hsl(${post.hue + 50} 85% 70%))`,
        }}
      />
      <div className="post-body">
        <span className="tag">{post.category}</span>
        <h3>{post.title}</h3>
        <p className="muted">{post.excerpt}</p>
        <div className="post-meta">
          <span>{post.author}</span>
          <span>{post.date}</span>
        </div>
        <Link to={`/posts/${post.id}`} className="read-more">Read more</Link>
      </div>
    </article>
  );
}

export default PostCard;
