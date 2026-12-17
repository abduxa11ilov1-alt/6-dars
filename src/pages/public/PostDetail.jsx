import { Link, useParams } from "react-router-dom";
import PostCard from "../../components/PostCard";
import { posts } from "../../data/posts";

function PostDetail() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <div className="container section center">
        <h2>Post not found</h2>
        <p className="muted">It may have been removed.</p>
        <Link to="/posts" className="read-more">Back to all posts</Link>
      </div>
    );
  }

  const related = posts
    .filter((p) => p.id !== post.id && p.status === "Published")
    .slice(0, 2);

  return (
    <>
      <article className="container article">
        <Link to="/posts" className="back">‹ All posts</Link>
        <span className="tag">{post.category}</span>
        <h1>{post.title}</h1>
        <p className="muted">{post.author} · {post.date}</p>
        <div
          className="article-cover"
          style={{
            background: `linear-gradient(135deg, hsl(${post.hue} 80% 60%), hsl(${post.hue + 50} 85% 70%))`,
          }}
        />
        {post.content.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
      </article>
      <section className="section section-soft">
        <div className="container">
          <h2>Related posts</h2>
          <div className="grid-2">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default PostDetail;
