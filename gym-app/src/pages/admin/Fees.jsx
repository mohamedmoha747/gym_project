import { useEffect, useMemo, useState } from "react";
import { fetchFees, updateFeeStatus } from "../../services/feeService";
import Table from "../../components/Table";
import { useToast } from "../../context/ToastContext";

export default function Fees() {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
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

  const handleTogglePaid = async (fee) => {
    try {
      const updated = await updateFeeStatus(fee.id, !fee.paid);
      setFees((prev) => prev.map((f) => (f.id === fee.id ? updated : f)));
      addToast(
        `Marked ${fee.studentName}'s fee as ${updated.paid ? "paid" : "unpaid"}`,
        "success"
      );
    } catch (err) {
      addToast(err.message, "error");
    }
  };

  const filteredFees = useMemo(() => {
    if (statusFilter === "all") return fees;
    const paid = statusFilter === "paid";
    return fees.filter((fee) => fee.paid === paid);
  }, [fees, statusFilter]);

  const columns = [
    { header: "Student", accessor: "studentName" },
    { header: "Amount", accessor: (r) => `₹${r.amount}` },
    { header: "Due Date", accessor: "dueDate" },
    {
      header: "Status",
      accessor: (r) => (
        <span className={`badge ${r.paid ? "bg-success" : "bg-warning text-dark"}`}>
          {r.paid ? "Paid" : "Pending"}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: (r) => (
        <button className="btn btn-sm btn-outline-primary" onClick={() => handleTogglePaid(r)}>
          {r.paid ? "Mark Unpaid" : "Mark Paid"}
        </button>
      ),
    },
  ];

  return (
    <div>
      <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between mb-3">
        <div>
          <h3 className="mb-1">Fees Management</h3>
          <p className="text-muted mb-0">Track incoming payments and mark fees as paid.</p>
        </div>
        <div className="d-flex gap-2 mt-2 mt-md-0">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {error ? <div className="alert alert-danger">{error}</div> : null}
      <Table
        columns={columns}
        data={loading ? [] : filteredFees}
        emptyMessage={loading ? "Loading fees..." : "No fees found."}
      />
    </div>
  );
}
