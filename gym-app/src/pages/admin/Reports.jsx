import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function Reports() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Navbar />

        <div className="container mt-4">
          <h3>Reports</h3>

          <div className="row mt-3">
            <div className="col-md-4">
              <div className="card p-3">
                <h6>Total Revenue</h6>
                <h4>₹50,000</h4>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-3">
                <h6>New Members (This Month)</h6>
                <h4>20</h4>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-3">
                <h6>Pending Payments</h6>
                <h4>25</h4>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <h5>Summary</h5>
            <ul className="list-group">
              <li className="list-group-item">Most Popular Plan: Monthly</li>
              <li className="list-group-item">Highest Revenue Day: Monday</li>
              <li className="list-group-item">Active Members: 95</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
