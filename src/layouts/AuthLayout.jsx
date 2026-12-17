import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="auth">
      <div className="auth-form-side">
        <Outlet />
      </div>
      <div className="auth-art-side">
        <div className="auth-art" aria-hidden="true" />
        <h2>Start your journey</h2>
        <p className="muted">Join writers who share ideas every day.</p>
      </div>
    </div>
  );
}

export default AuthLayout;
