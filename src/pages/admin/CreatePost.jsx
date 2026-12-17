import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Technology");
  const [status, setStatus] = useState("Draft");
  const [image, setImage] = useState(null);
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSaved(true);
    setTimeout(() => navigate("/dashboard"), 900);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="section-head">
        <div>
          <h1>Create new post</h1>
          <p className="muted">Write your story and choose how to publish it.</p>
        </div>
        <Button type="submit">{status === "Published" ? "Publish" : "Save draft"}</Button>
      </div>

      {saved && <p className="success">{status === "Published" ? "Published" : "Draft saved"}. Redirecting…</p>}

      <div className="editor">
        <div className="editor-main">
          <label>
            Title
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post title" />
          </label>
          <label>
            Content
            <textarea className="input" rows="14" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Start writing…" />
          </label>
        </div>

        <aside className="editor-side">
          <h3>Post settings</h3>
          <label>
            Category
            <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Technology</option>
              <option>Design</option>
              <option>Lifestyle</option>
            </select>
          </label>
          <label>
            Status
            <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>Draft</option>
              <option>Published</option>
            </select>
          </label>
          <label>
            Featured image
            <input type="file" accept="image/*" onChange={handleImage} />
          </label>
          {image && <img className="preview" src={image} alt="Featured preview" />}
        </aside>
      </div>
    </form>
  );
}

export default CreatePost;
