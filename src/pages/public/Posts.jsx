import { useState } from "react";
import PostCard from "../../components/PostCard";
import { posts, categories } from "../../data/posts";

function Posts() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const visible = posts.filter(
    (p) =>
      p.status === "Published" &&
      (category === "All" || p.category === category) &&
      p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <section className="page-head">
        <div className="container center">
          <h1>Explore our posts</h1>
          <p className="muted">Search by title or pick a category.</p>
          <input
            className="input search"
            type="search"
            placeholder="Search posts"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="filters">
            {categories.map((c) => (
              <button
                key={c}
                className={`chip ${c === category ? "active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {visible.length === 0 ? (
            <p className="center muted">No posts match your search. Try another word or category.</p>
          ) : (
            <div className="grid-3">
              {visible.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Posts;
