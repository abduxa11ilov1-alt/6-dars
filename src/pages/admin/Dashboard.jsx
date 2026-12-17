import { useState } from "react";
import Button from "../../components/Button";
import { posts as initialPosts } from "../../data/posts";

function Dashboard() {
  const [posts, setPosts] = useState(initialPosts);

  const published = posts.filter((p) => p.status === "Published").length;
  const drafts = posts.length - published;
  const views = posts.reduce((sum, p) => sum + p.views, 0);

  const remove = (id) => setPosts(posts.filter((p) => p.id !== id));

  return (
    <>
      <div className="section-head">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Your posts at a glance.</p>
        </div>
        <Button to="/dashboard/create-post">New post</Button>
      </div>

      <div className="stats">
        <div className="stat"><span className="muted">Published</span><strong>{published}</strong></div>
        <div className="stat"><span className="muted">Drafts</span><strong>{drafts}</strong></div>
        <div className="stat"><span className="muted">Total views</span><strong>{views}</strong></div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Views</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td>{p.category}</td>
                <td>
                  <span className={`status ${p.status === "Published" ? "ok" : "draft"}`}>
                    {p.status}
                  </span>
                </td>
                <td>{p.views}</td>
                <td>
                  <button className="link-btn danger" onClick={() => remove(p.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {posts.length === 0 && (
          <p className="center muted pad">No posts yet. Create your first one.</p>
        )}
      </div>
    </>
  );
}

export default Dashboard;
