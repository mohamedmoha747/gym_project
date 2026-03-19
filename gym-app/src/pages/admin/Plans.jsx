import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { useState } from "react";

export default function Plans() {
  const [plans] = useState([
    { name: "Monthly", price: 1000, duration: "30 Days" },
    { name: "Quarterly", price: 2500, duration: "90 Days" },
    { name: "Yearly", price: 9000, duration: "365 Days" }
  ]);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Navbar />

        <div className="container mt-4">
          <h3>Membership Plans</h3>

          <div className="row mt-3">
            {plans.map((plan, i) => (
              <div className="col-md-4" key={i}>
                <div className="card p-3 shadow-sm">
                  <h5>{plan.name}</h5>
                  <h6 className="text-primary">₹{plan.price}</h6>
                  <p>{plan.duration}</p>
                  <button className="btn btn-outline-primary">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}