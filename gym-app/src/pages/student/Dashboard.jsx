import { useEffect, useMemo, useState } from "react";
import { fetchFees } from "../../services/feeService";
import { useToast } from "../../context/ToastContext";

export default function StudentDashboard() {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToast } = useToast();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchFees();
        setFees(data);
      } catch (err) {
        setError(err.message);
        addToast(err.message, "error");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [addToast]);

  const myFee = useMemo(() => {
    if (!fees.length) return null;
    return fees[0];
  }, [fees]);

  const dueStatus = useMemo(() => {
    if (!myFee) return null;
    const dueDate = new Date(myFee.dueDate);
    const now = new Date();
    const diff = (dueDate - now) / (1000 * 60 * 60 * 24);
    if (myFee.paid) return { label: "Paid", variant: "success" };
    if (diff < 0) return { label: "Overdue", variant: "danger" };
    if (diff <= 7) return { label: "Due Soon", variant: "warning" };
    return { label: "Pending", variant: "secondary" };
  }, [myFee]);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Welcome to A&B Gym</h2>
          <p className="text-muted mb-0">Here's a quick view of your membership & payments.</p>
        </div>
      </div>

      {error ? <div className="alert alert-danger">{error}</div> : null}

      <div className="row g-3">
        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="text-uppercase text-muted">Membership</h6>
              <div className="d-flex align-items-center justify-content-between">
                <span className="fw-bold">Monthly</span>
                <span className="badge bg-dark">Active</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="text-uppercase text-muted">Fees Status</h6>
              <div className="d-flex align-items-center justify-content-between">
                <span className="fw-bold">{myFee ? `₹${myFee.amount}` : "-"}</span>
                <span className={`badge bg-${dueStatus?.variant ?? "secondary"}`}>
                  {dueStatus?.label ?? "Loading"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="text-uppercase text-muted">Next Due</h6>
              <div className="d-flex align-items-center justify-content-between">
                <span className="fw-bold">{myFee?.dueDate ?? "—"}</span>
                <span className="text-muted small">{myFee ? "Due Date" : ""}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {myFee && dueStatus?.label ? (
        <div className={`alert alert-${dueStatus.variant} mt-4`}>
          {dueStatus.label === "Overdue" ? (
            <>
              <strong>⚠ Overdue:</strong> Your payment was due on {myFee.dueDate}. Please pay as soon as possible.
            </>
          ) : dueStatus.label === "Due Soon" ? (
            <>
              <strong>Reminder:</strong> Your payment is due on {myFee.dueDate}. Make sure you pay on time.
            </>
          ) : (
            <>
              <strong>All good!</strong> Your last payment was recorded.
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}

