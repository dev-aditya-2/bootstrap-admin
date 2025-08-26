import React from "react";
import DashboardTable from "./DashboardTable";

const DashboardCards: React.FC = () => {
  return (
    <>
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-primary">
            <div className="card-body">
              <h5 className="card-title">Total Users</h5>
              <p className="card-text display-6">1,234</p>
              <p className="card-text"><small>+12% from last month</small></p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-success">
            <div className="card-body">
              <h5 className="card-title">Revenue</h5>
              <p className="card-text display-6">$45,678</p>
              <p className="card-text"><small>+8% from last month</small></p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-warning">
            <div className="card-body">
              <h5 className="card-title">Orders</h5>
              <p className="card-text display-6">567</p>
              <p className="card-text"><small>+23% from last month</small></p>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Recent Activity</h5>
            </div>
            <div className="card-body">
              <p className="card-text">Welcome to your admin dashboard! This is where you can monitor your application&apos;s performance and manage your data.</p>
              <div className="alert alert-info">
                <i className="bi bi-info-circle me-2"></i>
                <strong>Learning Progress:</strong> Topbar ✅ | Layout ✅ | Dashboard Cards ✅ | Next: Sidebar? Tables? Forms?
              </div>
            </div>
          </div>
        </div>
      </div> */}
      <DashboardTable />
    </>
  );
};

export default DashboardCards;
