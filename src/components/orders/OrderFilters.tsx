"use client";

export default function OrderFilters() {
  return (
    <div className="d-flex align-items-center mb-3">
      <input
        type="text"
        className="form-control me-2"
        placeholder="Search by Order ID / Customer"
        style={{ maxWidth: "300px" }}
      />
      <select className="form-select me-2" style={{ maxWidth: "200px" }}>
        <option value="">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Delivered">Delivered</option>
        <option value="Cancelled">Cancelled</option>
      </select>
      <button className="btn btn-outline-secondary">Filter</button>
    </div>
  );
}
