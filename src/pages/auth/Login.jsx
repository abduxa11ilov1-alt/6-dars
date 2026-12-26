import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useBlog } from "../../context/BlogContext";
import { LogoMark } from "../../components/Icons";
import Button from "../../components/Button";

function Login() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useBlog();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLogin && !form.name.trim()) {
      return setError("Please enter your full name.");
    }
    if (!form.email.includes("@")) {
      return setError("Enter a valid email address.");
    }
    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters.");
    }
    setError("");
    login({ name: form.name, email: form.email });
    navigate("/dashboard");
  };

  const isLogin = mode === "login";

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <Link to="/" className="logo">
        <LogoMark size={28} />
        <span>Inkly</span>
      </Link>
      <div className="auth-heading">
        <h1>{isLogin ? "Welcome back" : "Create your account"}</h1>
        <p className="muted">
          {isLogin
            ? "Sign in to manage your posts and view analytics."
            : "Start writing and sharing your ideas in less than a minute."}
        </p>
      </div>

      {!isLogin && (
        <label>
          Full name
          <input
            className="input"
            name="name"
            placeholder="Aziza Karimova"
            value={form.name}
            onChange={handleChange}
          />
        </label>
      )}
      <label>
        Email address
        <input
          className="input"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
        />
      </label>
      <label>
        Password
        <input
          className="input"
          type="password"
          name="password"
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange}
        />
      </label>

      {error && <p className="error" role="alert">{error}</p>}

      <Button type="submit" className="btn-full">
        {isLogin ? "Sign in" : "Create account"}
      </Button>

      <p className="muted small center">
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <button
          type="button"
          className="link-btn"
          onClick={() => {
            setError("");
            setMode(isLogin ? "signup" : "login");
          }}
        >
          {isLogin ? "Sign up" : "Sign in"}
        </button>
      </p>
    </form>
  );
}

export default Login;
