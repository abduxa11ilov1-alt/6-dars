import { Link } from "react-router-dom";
import { sanitizeImageUrl, formatDate } from "../utils/security";
import fallbackImg from "../images/image.jpg";
import { ArrowRightIcon, EyeIcon } from "./Icons";

function PostCard({ post }) {
  const imageSrc = sanitizeImageUrl(post.image, fallbackImg);
  const displayDate = post.createdAt ? formatDate(post.createdAt) : post.date || "";

  return (
    <article className="post-card">
      <Link to={`/posts/${post.id}`} className="post-cover-wrap" aria-label={post.title}>
        <img
          src={imageSrc}
          alt={post.title}
          className="post-cover"
          loading="lazy"
          onError={(e) => {
            if (e.currentTarget.src !== fallbackImg) {
              e.currentTarget.src = fallbackImg;
            }
          }}
        />
      </Link>
      <div className="post-body">
        <div className="post-top">
          <span className="tag">{post.category}</span>
          <span className="post-date">{displayDate}</span>
        </div>
        <h3>
          <Link to={`/posts/${post.id}`} className="post-title-link">
            {post.title}
          </Link>
        </h3>
        <p className="muted">{post.excerpt || "Read this article to discover more."}</p>
        <div className="post-meta">
          <div className="post-author-meta">
            <span className="post-author">{post.author || "Admin"}</span>
            {typeof post.views === "number" && (
              <span className="post-views">
                <EyeIcon size={13} /> {post.views.toLocaleString()}
              </span>
            )}
          </div>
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
