import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import {
  LogoMark,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
} from "../../components/Icons";
import Button from "../../components/Button";

function Login() {
  const { isAuthenticated, login } = useAuth();
  const { success } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ login: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = location.state?.from?.pathname || "/dashboard";

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.login.trim()) {
      return setError("Please enter your login username.");
    }
    if (!form.password || form.password.length < 4) {
      return setError("Password must be at least 4 characters.");
    }

    setError("");
    setSubmitting(true);
    try {
      const account = await login(form.login, form.password);
      success(`Welcome back, ${account.name}!`);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || "Invalid login or password.");
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = () => {
    setForm({ login: "admin", password: "admin123" });
    setError("");
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <Link to="/" className="logo">
        <LogoMark size={28} />
        <span>Inkly</span>
      </Link>

      <div className="auth-heading">
        <h1>Welcome back</h1>
        <p className="muted">
          Sign in with your admin account to manage posts and analytics.
        </p>
      </div>

      {location.state?.from && (
        <div className="auth-notice" role="status">
          <LockIcon size={15} />
          <span>Please sign in to access the dashboard.</span>
        </div>
      )}

      <label>
        Login
        <input
          className="input"
          type="text"
          name="login"
          autoComplete="username"
          placeholder="admin"
          value={form.login}
          onChange={handleChange}
          disabled={submitting}
        />
      </label>

      <label>
        Password
        <div className="password-wrap">
          <input
            className="input"
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            disabled={submitting}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
          </button>
        </div>
      </label>

      {error && (
        <p className="error alert-error" role="alert">
          {error}
        </p>
      )}

      <Button type="submit" className="btn-full" disabled={submitting}>
        {submitting ? "Signing in…" : "Sign in"}
      </Button>

      <div className="demo-box">
        <div className="demo-info">
          <strong>Demo admin:</strong> <code>admin</code> / <code>admin123</code>
        </div>
        <button type="button" className="link-btn small" onClick={fillDemo}>
          Autofill
        </button>
      </div>

      <p className="muted small center">
        <Link to="/" className="link-btn">
          ← Back to home
        </Link>
      </p>
    </form>
  );
}

export default Login;
