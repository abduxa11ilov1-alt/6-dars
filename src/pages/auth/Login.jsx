import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";

function Login() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email.includes("@")) return setError("Enter a valid email address.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    setError("");
    navigate("/dashboard");
  };

  const isLogin = mode === "login";

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <span className="logo">Inkly</span>
      <h1>{isLogin ? "Welcome back" : "Create your account"}</h1>
      <p className="muted">
        {isLogin ? "Sign in to manage your posts." : "It takes less than a minute."}
      </p>

      {!isLogin && (
        <label>
          Name
          <input className="input" name="name" value={form.name} onChange={handleChange} />
        </label>
      )}
      <label>
        Email
        <input className="input" type="email" name="email" value={form.email} onChange={handleChange} />
      </label>
      <label>
        Password
        <input className="input" type="password" name="password" value={form.password} onChange={handleChange} />
      </label>

      {error && <p className="error">{error}</p>}

      <Button type="submit">{isLogin ? "Sign in" : "Create account"}</Button>

      <p className="muted small">
        {isLogin ? "New here? " : "Already have an account? "}
        <button type="button" className="link-btn" onClick={() => setMode(isLogin ? "signup" : "login")}>
          {isLogin ? "Create an account" : "Sign in"}
        </button>
      </p>
    </form>
  );
}

export default Login;
