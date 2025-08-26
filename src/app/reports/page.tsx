import ReportCards from "@/components/reports/ReportCards";
import SalesChart from "@/components/reports/SalesChart";
import OrdersChart from "@/components/reports/OrdersChart";

export default function ReportsPage() {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
        <h1 className="h2">Reports</h1>
        <div className="btn-group">
          <button className="btn btn-sm btn-outline-secondary">Export</button>
          <button className="btn btn-sm btn-outline-primary">Filter</button>
        </div>
      </div>

      {/* Summary Cards */}
      <ReportCards />

      {/* Charts */}
      <div className="row g-3">
        <div className="col-12 col-lg-6">
          <SalesChart />
        </div>
        <div className="col-12 col-lg-6">
          <OrdersChart />
        </div>
      </div>
    </div>
  );
}
