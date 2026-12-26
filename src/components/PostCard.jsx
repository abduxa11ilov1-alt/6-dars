import { Link } from "react-router-dom";
import { ArrowRightIcon } from "./Icons";

function PostCard({ post }) {
  return (
    <article className="post-card">
      <Link to={`/posts/${post.id}`} className="post-cover-wrap" aria-label={post.title}>
        <img
          src={post.image}
          alt={post.title}
          className="post-cover"
          loading="lazy"
        />
      </Link>
      <div className="post-body">
        <div className="post-top">
          <span className="tag">{post.category}</span>
          <span className="post-date">{post.date}</span>
        </div>
        <h3>
          <Link to={`/posts/${post.id}`} className="post-title-link">
            {post.title}
          </Link>
        </h3>
        <p className="muted">{post.excerpt}</p>
        <div className="post-meta">
          <span className="post-author">{post.author}</span>
          <Link to={`/posts/${post.id}`} className="read-more inline-link">
            <span>Read more</span>
            <ArrowRightIcon size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
