import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useBlog } from "../../context/BlogContext";
import { coverPresets } from "../../data/posts";
import { UploadIcon, ArrowLeftIcon } from "../../components/Icons";
import Button from "../../components/Button";

function CreatePost() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const { posts, user, addPost, updatePost } = useBlog();
  const navigate = useNavigate();

  const existing = isEditing ? posts.find((p) => p.id === Number(id)) : null;

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Technology");
  const [status, setStatus] = useState("Draft");
  const [author, setAuthor] = useState(user?.name || "Aziza Karimova");
  const [coverKey, setCoverKey] = useState("tech");
  const [customImage, setCustomImage] = useState(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (existing) {
      setTitle(existing.title);
      setExcerpt(existing.excerpt || "");
      setContent((existing.content || []).join("\n\n"));
      setCategory(existing.category);
      setStatus(existing.status);
      setAuthor(existing.author);
      setCoverKey(existing.coverKey || "tech");
      setCustomImage(existing.customImage || null);
    }
  }, [existing]);

  if (isEditing && !existing) {
    return (
      <div className="empty-state center">
        <h2>Post not found</h2>
        <p className="muted">This post may have been deleted.</p>
        <Button to="/dashboard">Back to dashboard</Button>
      </div>
    );
  }

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCustomImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 180));

  const previewSrc =
    customImage || coverPresets.find((c) => c.id === coverKey)?.src || coverPresets[0].src;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      return setError("Please enter a title for your post.");
    }
    if (!content.trim()) {
      return setError("Please write some content before saving.");
    }
    setError("");

    const payload = {
      title,
      excerpt,
      content,
      category,
      status,
      author,
      coverKey,
      customImage,
    };

    if (isEditing) {
      updatePost(id, payload);
    } else {
      addPost(payload);
    }

    setSaved(true);
    setTimeout(() => navigate("/dashboard"), 750);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Link to="/dashboard" className="back inline-link editor-back">
        <ArrowLeftIcon size={16} />
        <span>Back to dashboard</span>
      </Link>

      <div className="section-head">
        <div>
          <h1 className="admin-title">{isEditing ? "Edit post" : "Create new post"}</h1>
          <p className="muted">
            {isEditing
              ? "Update your article and save your changes."
              : "Write your story and choose how to publish it."}
          </p>
        </div>
        <div className="hero-actions">
          <Button to="/dashboard" variant="outline">
            Cancel
          </Button>
          <Button type="submit">
            {isEditing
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
      {saved && (
        <p className="success">
          {isEditing
            ? "Changes saved."
            : status === "Published"
              ? "Post published."
              : "Draft saved."}{" "}
          Redirecting to dashboard…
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
            />
          </label>
          <label>
            Short excerpt
            <input
              className="input"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="A brief summary shown on post cards (optional)"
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
              placeholder="Start writing your story… Separate paragraphs with a blank line."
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
            >
              <option>Technology</option>
              <option>Design</option>
              <option>Lifestyle</option>
            </select>
          </label>
          <label>
            Status
            <select
              className="input"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Draft</option>
              <option>Published</option>
            </select>
          </label>
          <label>
            Author
            <input
              className="input"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Author name"
            />
          </label>

          <div className="cover-picker">
            <span className="label-text">Featured image</span>
            <img className="preview" src={previewSrc} alt="Featured preview" />
            <div className="cover-thumbs">
              {coverPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`cover-thumb ${!customImage && coverKey === preset.id ? "active" : ""}`}
                  onClick={() => {
                    setCustomImage(null);
                    setCoverKey(preset.id);
                  }}
                  title={preset.label}
                >
                  <img src={preset.src} alt={preset.label} />
                </button>
              ))}
            </div>
            <label className="upload-box">
              <UploadIcon size={16} />
              <span>{customImage ? "Change uploaded image" : "Upload custom image"}</span>
              <input type="file" accept="image/*" onChange={handleImage} hidden />
            </label>
          </div>
        </aside>
      </div>
    </form>
  );
}

export default CreatePost;
