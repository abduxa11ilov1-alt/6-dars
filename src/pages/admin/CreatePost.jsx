import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { api } from "../../services/api";
import { useToast } from "../../context/ToastContext";
import { CATEGORIES, COVER_PRESETS, DEFAULT_POST_IMAGE } from "../../data/posts";
import {
  sanitizeImageUrl,
  isValidImageInput,
  estimateReadTime,
} from "../../utils/security";
import fallbackImg from "../../images/image.jpg";
import { ArrowLeftIcon, UploadIcon } from "../../components/Icons";
import Button from "../../components/Button";

function CreatePost() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { success, error: toastError } = useToast();

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [status, setStatus] = useState("Draft");
  const [imageUrl, setImageUrl] = useState(DEFAULT_POST_IMAGE);

  const [loadingPost, setLoadingPost] = useState(isEditing);
  const [notFound, setNotFound] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEditing) return;
    const controller = new AbortController();
    setLoadingPost(true);
    setNotFound(false);
    setError("");

    api
      .getPostById(id, controller.signal)
      .then((data) => {
        const item = data?.post || data;
        if (!item || !item.id) {
          setNotFound(true);
          return;
        }
        setTitle(item.title || "");
        setExcerpt(item.excerpt || "");
        setContent(item.content || "");
        setCategory(
          CATEGORIES.includes(item.category) ? item.category : CATEGORIES[0]
        );
        setStatus(item.status === "Published" ? "Published" : "Draft");
        setImageUrl(item.image || DEFAULT_POST_IMAGE);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        if (err.status === 404) {
          setNotFound(true);
        } else {
          setError(err.message || "Failed to load post.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingPost(false);
      });

    return () => controller.abort();
  }, [id, isEditing]);

  if (loadingPost) {
    return (
      <div className="editor-loading" aria-busy="true">
        <div className="skeleton skeleton-heading" />
        <div className="editor">
          <div className="editor-card">
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-cover-lg" />
          </div>
          <div className="editor-side">
            <div className="skeleton skeleton-text" />
            <div className="skeleton skeleton-text" />
            <div className="skeleton skeleton-img" />
          </div>
        </div>
      </div>
    );
  }

  if (isEditing && notFound) {
    return (
      <div className="empty-state center">
        <span className="tag">404</span>
        <h2>Post not found</h2>
        <p className="muted">This post may have been deleted.</p>
        <Button to="/dashboard">Back to dashboard</Button>
      </div>
    );
  }

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toastError("Please select a valid image file.");
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      toastError("Image is too large (max 1.5 MB). Use an image URL instead.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const readTime = estimateReadTime(content);
  const previewSrc = sanitizeImageUrl(imageUrl, fallbackImg);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    const cleanExcerpt =
      excerpt.trim() || cleanContent.slice(0, 140).replace(/\n+/g, " ");

    if (cleanTitle.length < 3) {
      return setError("Title must be at least 3 characters long.");
    }
    if (cleanContent.length < 10) {
      return setError("Content must be at least 10 characters long.");
    }
    if (!isValidImageInput(imageUrl)) {
      return setError("Please enter a valid http:// or https:// image URL.");
    }

    setError("");
    setSubmitting(true);

    const payload = {
      title: cleanTitle,
      excerpt: cleanExcerpt,
      content: cleanContent,
      category,
      status,
      image: imageUrl.trim() || DEFAULT_POST_IMAGE,
    };

    try {
      if (isEditing) {
        await api.updatePost(id, payload);
        success("Post updated successfully.");
      } else {
        await api.createPost(payload);
        success(
          status === "Published"
            ? "Post published successfully!"
            : "Draft saved successfully!"
        );
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Failed to save post.");
      toastError(err.message || "Failed to save post.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Link to="/dashboard" className="back inline-link editor-back">
        <ArrowLeftIcon size={16} />
        <span>Back to dashboard</span>
      </Link>

      <div className="section-head">
        <div>
          <h1 className="admin-title">
            {isEditing ? "Edit post" : "Create new post"}
          </h1>
          <p className="muted">
            {isEditing
              ? "Update your article and save changes to the server."
              : "Write your story and publish it live."}
          </p>
        </div>
        <div className="hero-actions">
          <Button to="/dashboard" variant="outline" disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting
              ? "Saving…"
              : isEditing
                ? "Save changes"
                : status === "Published"
                  ? "Publish post"
                  : "Save draft"}
          </Button>
        </div>
      </div>

      {error && (
        <p className="error alert-error" role="alert">
          {error}
        </p>
      )}

      <div className="editor">
        <div className="editor-card editor-main">
          <label>
            Title
            <input
              className="input input-lg"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter an engaging post title..."
              maxLength={160}
              disabled={submitting}
            />
          </label>
          <label>
            Short excerpt
            <input
              className="input"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="A brief summary shown on post cards (optional)"
              maxLength={280}
              disabled={submitting}
            />
          </label>
          <label>
            <div className="label-row">
              <span>Content</span>
              <span className="muted small">
                {wordCount} words · {readTime} min read
              </span>
            </div>
            <textarea
              className="input"
              rows="14"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={"Start writing your story…\n\n## Section Heading\nUse ## for subheadings."}
              disabled={submitting}
            />
          </label>
        </div>

        <aside className="editor-side">
          <h3>Post settings</h3>

          <label>
            Category
            <select
              className="input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              disabled={submitting}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <label>
            Status
            <select
              className="input"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={submitting}
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </select>
          </label>

          <div className="cover-picker">
            <span className="label-text">Featured image</span>
            <img
              className="preview"
              src={previewSrc}
              alt="Featured preview"
              onError={(e) => {
                if (e.currentTarget.src !== fallbackImg) {
                  e.currentTarget.src = fallbackImg;
                }
              }}
            />

            <input
              className="input input-sm"
              type="url"
              value={imageUrl.startsWith("data:") ? "" : imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://picsum.photos/seed/.../1200/700"
              aria-label="Image URL"
              disabled={submitting}
            />

            <div className="cover-thumbs">
              {COVER_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`cover-thumb ${imageUrl === preset.url ? "active" : ""}`}
                  onClick={() => setImageUrl(preset.url)}
                  title={preset.label}
                  disabled={submitting}
                >
                  <img src={preset.url} alt={preset.label} />
                </button>
              ))}
            </div>

            <label className="upload-box">
              <UploadIcon size={16} />
              <span>Upload image (max 1.5 MB)</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleFileUpload}
                disabled={submitting}
                hidden
              />
            </label>
          </div>
        </aside>
      </div>
    </form>
  );
}

export default CreatePost;
