import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useBlog } from "../../context/BlogContext";
import { categories } from "../../data/posts";
import { SearchIcon } from "../../components/Icons";
import PostCard from "../../components/PostCard";

function Posts() {
  const { posts } = useBlog();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category");
  const validInitial = categories.includes(initialCategory) ? initialCategory : "All";

  const [category, setCategory] = useState(validInitial);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const param = searchParams.get("category");
    if (param && categories.includes(param)) {
      setCategory(param);
    } else if (!param) {
      setCategory("All");
    }
  }, [searchParams]);

  const handleCategoryChange = (next) => {
    setCategory(next);
    if (next === "All") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: next }, { replace: true });
    }
  };

  const normalizedQuery = query.trim().toLowerCase();
  const visible = posts.filter(
    (p) =>
      p.status === "Published" &&
      (category === "All" || p.category === category) &&
      (p.title.toLowerCase().includes(normalizedQuery) ||
        p.excerpt.toLowerCase().includes(normalizedQuery) ||
        p.author.toLowerCase().includes(normalizedQuery))
  );

  return (
    <>
      <section className="page-head">
        <div className="container center">
          <h1>Explore Our Posts</h1>
          <p className="muted">
            Discover stories on technology, design, and mindful living.
          </p>
          <div className="search-wrap">
            <SearchIcon size={18} className="search-icon" />
            <input
              className="input search"
              type="search"
              placeholder="Search articles by title, topic, or author..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="filters" role="tablist" aria-label="Filter posts by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={c === category}
                className={`chip ${c === category ? "active" : ""}`}
                onClick={() => handleCategoryChange(c)}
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
            <div className="empty-state center">
              <h3>No posts found</h3>
              <p className="muted">
                No articles match your search. Try another keyword or clear your filters.
              </p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setQuery("");
                  handleCategoryChange("All");
                }}
              >
                Reset filters
              </button>
            </div>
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
