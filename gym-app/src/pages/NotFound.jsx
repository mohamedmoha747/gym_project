import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="text-center">
        <h1 className="display-4">404</h1>
        <p className="lead">Page not found.</p>
        <Link to="/" className="btn btn-dark">
          Back to Login
        </Link>
      </div>
    </div>
  );
}
