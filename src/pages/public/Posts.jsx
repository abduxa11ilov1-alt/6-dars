import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../../services/api";
import { CATEGORIES } from "../../data/posts";
import {
  SearchIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  RefreshIcon,
} from "../../components/Icons";
import PostCard from "../../components/PostCard";

const PAGE_LIMIT = 9;

function Posts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get("category") || "All";
  const urlSearch = searchParams.get("search") || "";
  const urlPage = Math.max(1, Number(searchParams.get("page")) || 1);

  const [category, setCategory] = useState(
    CATEGORIES.includes(urlCategory) ? urlCategory : "All"
  );
  const [searchInput, setSearchInput] = useState(urlSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(urlSearch);
  const [page, setPage] = useState(urlPage);

  const [categoryList, setCategoryList] = useState(
    CATEGORIES.map((name) => ({ name, count: null }))
  );
  const [posts, setPosts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadTick, setReloadTick] = useState(0);

  // Sync URL query param changes (e.g. clicking footer category links)
  useEffect(() => {
    const paramCat = searchParams.get("category") || "All";
    setCategory(CATEGORIES.includes(paramCat) ? paramCat : "All");
    const paramPage = Math.max(1, Number(searchParams.get("page")) || 1);
    setPage(paramPage);
  }, [searchParams]);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Fetch category counts
  useEffect(() => {
    const controller = new AbortController();
    api
      .getCategories(controller.signal)
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setCategoryList(data);
        }
      })
      .catch(() => {
        // Keep static category names as graceful fallback
      });
    return () => controller.abort();
  }, [reloadTick]);

  // Fetch posts from API
  const updateUrl = useCallback(
    (nextCat, nextSearch, nextPage) => {
      const next = new URLSearchParams();
      if (nextCat && nextCat !== "All") next.set("category", nextCat);
      if (nextSearch) next.set("search", nextSearch);
      if (nextPage > 1) next.set("page", String(nextPage));
      setSearchParams(next, { replace: true });
    },
    [setSearchParams]
  );

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    api
      .getPosts(
        {
          category: category === "All" ? "all" : category,
          search: debouncedSearch,
          page,
          limit: PAGE_LIMIT,
        },
        controller.signal
      )
      .then((data) => {
        setPosts(Array.isArray(data?.posts) ? data.posts : []);
        setTotal(Number(data?.total) || 0);
        setPages(Math.max(1, Number(data?.pages) || 1));
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message || "Failed to load posts.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [category, debouncedSearch, page, reloadTick]);

  const handleCategoryChange = (next) => {
    setCategory(next);
    setPage(1);
    updateUrl(next, debouncedSearch, 1);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    setPage(1);
    updateUrl(category, value.trim(), 1);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    updateUrl(category, debouncedSearch, nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalCount = categoryList.reduce(
    (sum, item) => sum + (typeof item.count === "number" ? item.count : 0),
    0
  );

  return (
    <>
      <section className="page-head">
        <div className="container center">
          <h1>Explore Our Posts</h1>
          <p className="muted">
            Discover stories on technology, productivity, and design.
          </p>
          <div className="search-wrap">
            <SearchIcon size={18} className="search-icon" />
            <input
              className="input search"
              type="search"
              placeholder="Search articles by title..."
              value={searchInput}
              onChange={handleSearchChange}
              aria-label="Search articles"
            />
          </div>
          <div className="filters" role="tablist" aria-label="Filter posts by category">
            <button
              type="button"
              role="tab"
              aria-selected={category === "All"}
              className={`chip ${category === "All" ? "active" : ""}`}
              onClick={() => handleCategoryChange("All")}
            >
              All{totalCount > 0 ? ` (${totalCount})` : ""}
            </button>
            {categoryList.map((item) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={category === item.name}
                className={`chip ${category === item.name ? "active" : ""}`}
                onClick={() => handleCategoryChange(item.name)}
              >
                {item.name}
                {typeof item.count === "number" ? ` (${item.count})` : ""}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {!loading && !error && total > 0 && (
            <p className="results-count muted small">
              Showing {posts.length} of {total} articles
            </p>
          )}

          {loading ? (
            <div className="grid-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div className="skeleton-card" key={n} aria-hidden="true">
                  <div className="skeleton skeleton-img" />
                  <div className="skeleton-body">
                    <div className="skeleton skeleton-tag" />
                    <div className="skeleton skeleton-title" />
                    <div className="skeleton skeleton-text" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="empty-state center">
              <h3>Could not load posts</h3>
              <p className="error">{error}</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setReloadTick((t) => t + 1)}
              >
                <RefreshIcon size={15} />
                <span>Try again</span>
              </button>
            </div>
          ) : posts.length === 0 ? (
            <div className="empty-state center">
              <h3>No posts found</h3>
              <p className="muted">
                No articles match your search. Try another keyword or clear your filters.
              </p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setSearchInput("");
                  setDebouncedSearch("");
                  handleCategoryChange("All");
                }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid-3">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>

              {pages > 1 && (
                <nav className="pagination" aria-label="Pagination">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    disabled={page <= 1}
                    onClick={() => handlePageChange(page - 1)}
                  >
                    <ChevronLeftIcon size={16} />
                    <span>Prev</span>
                  </button>
                  <div className="page-numbers">
                    {Array.from({ length: pages }, (_, i) => i + 1).map((num) => (
                      <button
                        key={num}
                        type="button"
                        className={`page-btn ${num === page ? "active" : ""}`}
                        aria-current={num === page ? "page" : undefined}
                        onClick={() => handlePageChange(num)}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    disabled={page >= pages}
                    onClick={() => handlePageChange(page + 1)}
                  >
                    <span>Next</span>
                    <ChevronRightIcon size={16} />
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}

export default Posts;
