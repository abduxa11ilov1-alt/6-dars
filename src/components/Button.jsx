import { Link } from "react-router-dom";

function Button({ to, variant = "primary", className = "", children, ...props }) {
  const combined = `btn btn-${variant}${className ? ` ${className}` : ""}`;
  if (to) {
    return (
      <Link to={to} className={combined} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={combined} {...props}>
      {children}
    </button>
  );
}

export default Button;
