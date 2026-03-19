import { useEffect, useMemo, useState } from "react";
import { MdPerson, MdAttachMoney, MdNotifications, MdCheckCircle } from "react-icons/md";
import { fetchStudents } from "../../services/studentService";
import { fetchFees } from "../../services/feeService";
import { fetchNotifications } from "../../services/notificationService";
import { useToast } from "../../context/ToastContext";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToast } = useToast();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const [studentsData, feesData, notificationsData] = await Promise.all([
          fetchStudents(),
          fetchFees(),
          fetchNotifications(),
        ]);
        setStudents(studentsData);
        setFees(feesData);
        setNotifications(notificationsData);
      } catch (err) {
        setError(err.message);
        addToast(err.message, "error");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [addToast]);

  const stats = useMemo(() => {
    const total = students.length;
    const active = students.filter((s) => s.plan).length;
    const pendingFees = fees.filter((f) => !f.paid).length;
    const collected = fees.filter((f) => f.paid).reduce((acc, f) => acc + f.amount, 0);

    return { total, active, pendingFees, collected };
  }, [students, fees]);

  const dueSoon = useMemo(() => {
    const today = new Date();
    const soon = fees.filter((fee) => {
      if (fee.paid) return false;
      const due = new Date(fee.dueDate);
      const diff = (due - today) / (1000 * 60 * 60 * 24);
      return diff >= 0 && diff <= 7;
    });
    return soon;
  }, [fees]);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Dashboard Overview</h2>
        <span className="text-muted">{new Date().toLocaleDateString()}</span>
      </div>

      {error ? (
        <div className="alert alert-danger">{error}</div>
      ) : null}

      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-lg-3">
          <div className="card shadow-sm border-0">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: 48, height: 48 }}>
                <MdPerson size={24} />
              </div>
              <div>
                <h6 className="text-uppercase text-muted mb-1">Total Students</h6>
                <h3 className="fw-bold">{loading ? "..." : stats.total}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-lg-3">
          <div className="card shadow-sm border-0">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="bg-success rounded-circle d-flex align-items-center justify-content-center" style={{ width: 48, height: 48 }}>
                <MdCheckCircle size={24} />
              </div>
              <div>
                <h6 className="text-uppercase text-muted mb-1">Active Members</h6>
                <h3 className="fw-bold">{loading ? "..." : stats.active}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-lg-3">
          <div className="card shadow-sm border-0">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="bg-warning rounded-circle d-flex align-items-center justify-content-center" style={{ width: 48, height: 48 }}>
                <MdAttachMoney size={24} />
              </div>
              <div>
                <h6 className="text-uppercase text-muted mb-1">Pending Fees</h6>
                <h3 className="fw-bold">{loading ? "..." : stats.pendingFees}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-lg-3">
          <div className="card shadow-sm border-0">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="bg-danger rounded-circle d-flex align-items-center justify-content-center" style={{ width: 48, height: 48 }}>
                <MdAttachMoney size={24} />
              </div>
              <div>
                <h6 className="text-uppercase text-muted mb-1">Fees Collected</h6>
                <h3 className="fw-bold">₹{loading ? "..." : stats.collected}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-black text-white">
              <h5 className="mb-0">Upcoming Due</h5>
            </div>
            <div className="card-body">
              {loading ? (
                <p className="text-muted">Loading...</p>
              ) : dueSoon.length === 0 ? (
                <p className="text-muted">No dues coming up within a week.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {dueSoon.slice(0, 5).map((fee) => (
                    <li key={fee.id} className="list-group-item d-flex justify-content-between align-items-center">
                      <div>
                        <strong>{fee.studentName}</strong>
                        <div className="text-muted small">Due {fee.dueDate}</div>
                      </div>
                      <span className="badge bg-warning text-dark">₹{fee.amount}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-black text-white">
              <h5 className="mb-0">Recent Notifications</h5>
            </div>
            <div className="card-body">
              {loading ? (
                <p className="text-muted">Loading...</p>
              ) : notifications.length === 0 ? (
                <p className="text-muted">No notifications yet.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {notifications.slice(0, 4).map((notification) => (
                    <li key={notification.id} className="list-group-item">
                      <div className="d-flex justify-content-between">
                        <strong>{notification.title}</strong>
                        <small className="text-muted">{notification.date}</small>
                      </div>
                      <div className="small text-muted">{notification.message}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

