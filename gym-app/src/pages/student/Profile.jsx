import { useAuth } from "../../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="row g-4">
      <div className="col-lg-4">
        <div className="card border-0 shadow-sm">
          <div className="card-body">
            <h4 className="card-title">My Profile</h4>
            <p className="text-muted">Personal details and membership info.</p>
            <dl className="row">
              <dt className="col-sm-4">Name</dt>
              <dd className="col-sm-8">{user?.name}</dd>

              <dt className="col-sm-4">Email</dt>
              <dd className="col-sm-8">{user?.email}</dd>

              <dt className="col-sm-4">Role</dt>
              <dd className="col-sm-8 text-capitalize">{user?.role}</dd>

              <dt className="col-sm-4">Membership</dt>
              <dd className="col-sm-8">Monthly</dd>

              <dt className="col-sm-4">Next Billing</dt>
              <dd className="col-sm-8">March 25, 2026</dd>
            </dl>
          </div>
        </div>
      </div>

      <div className="col-lg-8">
        <div className="card border-0 shadow-sm">
          <div className="card-body">
            <h4 className="card-title">Quick Actions</h4>
            <div className="d-flex flex-wrap gap-2">
              <button className="btn btn-outline-primary">View Payments</button>
              <button className="btn btn-outline-danger">Download Invoice</button>
              <button className="btn btn-outline-secondary">Update Profile</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
