export default function Notifications() {
  return (
    <div className="container mt-4">
      <h3>Notifications</h3>

      <div className="alert alert-warning mt-3">
        ⚠ Your membership fee is due in 3 days
      </div>

      <div className="alert alert-danger">
        ❌ Your last payment is overdue
      </div>

      <div className="alert alert-success">
        ✅ Payment received successfully
      </div>
    </div>
  );
}
