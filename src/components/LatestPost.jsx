import { Link } from "react-router-dom";
import PostCard from "./PostCard";
import { posts } from "../data/posts";

function LatestPost() {
  const latest = posts.filter((p) => p.status === "Published").slice(0, 3);
  return (
    <section className="section section-soft">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Latest posts</h2>
            <p className="muted">Fresh writing from our community.</p>
          </div>
          <Link to="/posts" className="read-more">View all</Link>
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
