import OrderFilters from "@/components/orders/OrderFilters";
import OrdersTable from "@/components/orders/OrdersTable";

export default function OrdersPage() {
  return (
    <div>
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
        <h1 className="h2">Orders</h1>
        <div className="btn-group">
          <button className="btn btn-sm btn-outline-secondary me-2">Export</button>
          <button className="btn btn-sm btn-primary">+ New Order</button>
        </div>
      </div>

      {/* Filters */}
      <OrderFilters />

      {/* Orders Table */}
      <OrdersTable />
    </div>
  );
}
