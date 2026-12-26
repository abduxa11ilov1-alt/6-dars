import { Outlet } from "react-router-dom";
import authArt from "../images/auth-art.jpg";

function AuthLayout() {
  return (
    <div className="auth">
      <div className="auth-form-side">
        <Outlet />
      </div>
      <div className="auth-art-side">
        <div className="auth-art-card">
          <img src={authArt} alt="" className="auth-art-img" />
          <div className="auth-art-overlay">
            <span className="auth-badge">Inkly Studio</span>
            <h2>Start your writing journey</h2>
            <p>
              Join creators who publish thoughtful articles and grow their audience every day.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
