import { useMemo } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, role, logout } = useAuth();
  const location = useLocation();

  const title = useMemo(() => {
    if (location.pathname.startsWith("/admin")) return "Admin Dashboard";
    if (location.pathname.startsWith("/student")) return "Member Area";
    return "A&B Gym";
  }, [location.pathname]);

  const navItems = useMemo(() => {
    if (role === "admin") {
      return [
        { to: "/admin", label: "Overview" },
        { to: "/admin/students", label: "Students" },
        { to: "/admin/fees", label: "Fees" },
        { to: "/admin/notifications", label: "Notifications" },
      ];
    }
    if (role === "student") {
      return [
        { to: "/student", label: "Dashboard" },
        { to: "/student/profile", label: "Profile" },
        { to: "/student/payments", label: "Payments" },
      ];
    }
    return [];
  }, [role]);

  const linkClass = ({ isActive }) =>
    `nav-link text-white ${isActive ? "fw-bold" : "text-opacity-75"}`;

  return (
    <nav className="navbar navbar-expand navbar-dark bg-black shadow-sm px-3">
      <span className="navbar-brand mb-0 h1">{title}</span>

      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          {navItems.map((item) => (
            <li className="nav-item" key={item.to}>
              <NavLink to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="d-flex align-items-center gap-3">
        {user ? (
          <>
            <span className="text-white text-opacity-75">{user.name}</span>
            <button className="btn btn-sm btn-outline-light" onClick={logout}>
              Logout
            </button>
          </>
        ) : null}
      </div>
    </nav>
  );
}
