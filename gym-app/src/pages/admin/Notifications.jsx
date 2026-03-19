import { useEffect, useState } from "react";
import { fetchNotifications } from "../../services/notificationService";
import { useToast } from "../../context/ToastContext";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToast } = useToast();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchNotifications();
        setNotifications(data);
      } catch (err) {
        setError(err.message);
        addToast(err.message, "error");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [addToast]);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">Notifications</h3>
        <span className="badge bg-secondary">{notifications.length} items</span>
      </div>

      {error ? (
        <div className="alert alert-danger">{error}</div>
      ) : loading ? (
        <div className="d-flex gap-2">
          <div className="placeholder-glow w-100">
            <span className="placeholder col-12"></span>
          </div>
        </div>
      ) : (
        <div className="list-group">
          {notifications.map((note) => (
            <div
              key={note.id}
              className={`list-group-item list-group-item-action border-0 shadow-sm mb-2 ${
                note.type === "warning" ? "list-group-item-warning" : ""
              } ${note.type === "danger" ? "list-group-item-danger" : ""}`}
            >
              <div className="d-flex justify-content-between">
                <h6 className="mb-1">{note.title}</h6>
                <small className="text-muted">{note.date}</small>
              </div>
              <p className="mb-1">{note.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
