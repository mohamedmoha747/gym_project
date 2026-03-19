import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";

export default function StudentLayout() {
  return (
    <div className="min-vh-100 bg-light">
      <Navbar />
      <main className="container py-4">
        <Outlet />
      </main>
    </div>
  );
}
