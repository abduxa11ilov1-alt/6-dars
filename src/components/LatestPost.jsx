import { Link } from "react-router-dom";
import { useBlog } from "../context/BlogContext";
import { ArrowRightIcon } from "./Icons";
import PostCard from "./PostCard";

function LatestPost() {
  const { posts } = useBlog();
  const latest = posts.filter((p) => p.status === "Published").slice(0, 3);

  return (
    <section className="section section-soft">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Latest posts</h2>
            <p className="muted">Fresh writing from our community.</p>
          </div>
          <Link to="/posts" className="read-more inline-link">
            <span>View all</span>
            <ArrowRightIcon size={16} />
          </Link>
        </div>
        <div className="grid-3">
          {latest.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default LatestPost;
