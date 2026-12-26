import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { posts as seedPosts, resolvePostImage } from "../data/posts";

const POSTS_STORAGE_KEY = "inkly_posts_v2";
const USER_STORAGE_KEY = "inkly_user_v1";

const BlogContext = createContext(null);

function loadInitialPosts() {
  try {
    const raw = localStorage.getItem(POSTS_STORAGE_KEY);
    if (!raw) return seedPosts;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return seedPosts;
    return parsed.map((p) => ({
      ...p,
      image: resolvePostImage(p),
    }));
  } catch {
    return seedPosts;
  }
}

function loadInitialUser() {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function serializePosts(posts) {
  return posts.map(({ image, ...rest }) => rest);
}

function formatToday() {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function BlogProvider({ children }) {
  const [posts, setPosts] = useState(loadInitialPosts);
  const [user, setUser] = useState(loadInitialUser);

  useEffect(() => {
    try {
      localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(serializePosts(posts)));
    } catch {
      // Ignore storage quota errors for large custom images
    }
  }, [posts]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  const addPost = useCallback(
    (data) => {
      const id = Date.now();
      const paragraphs = (data.content || "")
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean);

      const fallbackExcerpt =
        paragraphs[0]?.slice(0, 120) + (paragraphs[0]?.length > 120 ? "…" : "") || "";

      const newPost = {
        id,
        title: data.title.trim(),
        category: data.category || "Technology",
        author: data.author?.trim() || user?.name || "Inkly Author",
        date: formatToday(),
        excerpt: data.excerpt?.trim() || fallbackExcerpt,
        status: data.status || "Draft",
        views: 0,
        coverKey: data.coverKey || "tech",
        customImage: data.customImage || null,
        content: paragraphs,
      };
      newPost.image = resolvePostImage(newPost);

      setPosts((prev) => [newPost, ...prev]);
      return id;
    },
    [user]
  );

  const updatePost = useCallback((id, data) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== Number(id)) return post;
        const paragraphs =
          typeof data.content === "string"
            ? data.content
                .split(/\n+/)
                .map((p) => p.trim())
                .filter(Boolean)
            : post.content;
        const updated = {
          ...post,
          title: data.title?.trim() ?? post.title,
          category: data.category ?? post.category,
          author: data.author?.trim() || post.author,
          excerpt:
            data.excerpt?.trim() ||
            paragraphs[0]?.slice(0, 120) ||
            post.excerpt,
          status: data.status ?? post.status,
          coverKey: data.coverKey ?? post.coverKey,
          customImage:
            data.customImage !== undefined ? data.customImage : post.customImage,
          content: paragraphs,
        };
        updated.image = resolvePostImage(updated);
        return updated;
      })
    );
  }, []);

  const deletePost = useCallback((id) => {
    setPosts((prev) => prev.filter((post) => post.id !== Number(id)));
  }, []);

  const togglePostStatus = useCallback((id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === Number(id)
          ? {
              ...post,
              status: post.status === "Published" ? "Draft" : "Published",
            }
          : post
      )
    );
  }, []);

  const incrementViews = useCallback((id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === Number(id) ? { ...post, views: post.views + 1 } : post
      )
    );
  }, []);

  const login = useCallback((account) => {
    setUser({
      name: account.name?.trim() || account.email.split("@")[0],
      email: account.email.trim(),
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      posts,
      user,
      addPost,
      updatePost,
      deletePost,
      togglePostStatus,
      incrementViews,
      login,
      logout,
    }),
    [posts, user, addPost, updatePost, deletePost, togglePostStatus, incrementViews, login, logout]
  );

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
}

export function useBlog() {
  const ctx = useContext(BlogContext);
  if (!ctx) {
    throw new Error("useBlog must be used inside BlogProvider");
  }
  return ctx;
}
