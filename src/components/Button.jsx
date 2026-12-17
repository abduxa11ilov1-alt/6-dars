import { Link } from "react-router-dom";

function Button({ to, variant = "primary", children, ...props }) {
  const className = `btn btn-${variant}`;
  if (to) {
    return (
      <Link to={to} className={className} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}

export default Button;
