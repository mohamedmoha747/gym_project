import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function Login() {
  const navigate = useNavigate();
  const { login, isAuthenticated, role } = useAuth();
  const { addToast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("student");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const title = useMemo(() => {
    if (isAuthenticated && role === "admin") return "Redirecting to admin...";
    if (isAuthenticated && role === "student") return "Redirecting to student...";
    return "Welcome Back";
  }, [isAuthenticated, role]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(role === "admin" ? "/admin" : "/student", { replace: true });
    }
  }, [isAuthenticated, navigate, role]);

  const validate = () => {
    const obj = {};
    if (!email) obj.email = "Email is required.";
    if (!password) obj.password = "Password is required.";
    if (!selectedRole) obj.selectedRole = "Select a role.";
    setErrors(obj);
    return Object.keys(obj).length === 0;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await login({ email, password, selectedRole });
      addToast("Logged in successfully", "success");
    } catch (error) {
      addToast(error?.message ?? "Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-dark">
      <div className="card shadow-lg p-4" style={{ maxWidth: 420, width: "100%" }}>
        <h2 className="text-center mb-3">💪 A&B Gym</h2>
        <p className="text-center text-muted mb-4">Login to access your dashboard</p>

        <form onSubmit={onSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
            {errors.email ? <div className="invalid-feedback">{errors.email}</div> : null}
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
            />
            {errors.password ? <div className="invalid-feedback">{errors.password}</div> : null}
          </div>

          <div className="mb-3">
            <label className="form-label">Role</label>
            <select
              className={`form-select ${errors.selectedRole ? "is-invalid" : ""}`}
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
            {errors.selectedRole ? (
              <div className="invalid-feedback">{errors.selectedRole}</div>
            ) : null}
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="text-center text-muted mt-3">
          <small>Use any credentials — this is a UI demo.</small>
        </div>
      </div>
    </div>
  );
}
