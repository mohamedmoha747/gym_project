import { useEffect, useMemo, useState } from "react";
import { fetchFees } from "../../services/feeService";
import Table from "../../components/Table";
import { useToast } from "../../context/ToastContext";

export default function Payments() {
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

  const payments = useMemo(() => {
    // Sort most recent first
    return [...fees].sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate));
  }, [fees]);

  const columns = [
    { header: "Date", accessor: "dueDate" },
    { header: "Amount", accessor: (r) => `₹${r.amount}` },
    {
      header: "Status",
      accessor: (r) => (
        <span className={`badge ${r.paid ? "bg-success" : "bg-warning text-dark"}`}>
          {r.paid ? "Paid" : "Pending"}
        </span>
      ),
    },
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">Payment History</h3>
        <p className="text-muted mb-0">Review your recent payments and due dates.</p>
      </div>

      {error ? <div className="alert alert-danger">{error}</div> : null}

      <Table
        columns={columns}
        data={loading ? [] : payments}
        emptyMessage={loading ? "Loading payments..." : "No payment records found."}
      />
    </div>
  );
}
