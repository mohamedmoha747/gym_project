import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const navLinkClass = ({ isActive }) =>
    `nav-link text-white ${isActive ? "fw-bold" : "text-opacity-75"}`;

  return (
    <aside className="bg-dark text-white p-3 vh-100" style={{ width: "250px" }}>
      <h4 className="mb-4">A&B Gym</h4>
      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <NavLink to="/admin" className={navLinkClass} end>
            Dashboard
          </NavLink>
        </li>
        <li className="nav-item mb-2">
          <NavLink to="/admin/students" className={navLinkClass}>
            Students
          </NavLink>
        </li>
        <li className="nav-item mb-2">
          <NavLink to="/admin/fees" className={navLinkClass}>
            Fees
          </NavLink>
        </li>
        <li className="nav-item mb-2">
          <NavLink to="/admin/notifications" className={navLinkClass}>
            Notifications
          </NavLink>
        </li>
      </ul>
    </aside>
  );
}