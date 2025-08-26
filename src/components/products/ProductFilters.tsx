"use client";

export default function ProductFilters() {
  return (
    <div className="d-flex align-items-center mb-3 flex-wrap">
      <input
        type="text"
        className="form-control me-2 mb-2"
        placeholder="Search by name or SKU"
        style={{ maxWidth: "250px" }}
      />
      <select className="form-select me-2 mb-2" style={{ maxWidth: "200px" }}>
        <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Apparel">Apparel</option>
      </select>
      <select className="form-select me-2 mb-2" style={{ maxWidth: "200px" }}>
        <option value="">All Stock Status</option>
        <option value="In Stock">In Stock</option>
        <option value="Out of Stock">Out of Stock</option>
      </select>
      <button className="btn btn-outline-secondary mb-2">Filter</button>
    </div>
  );
}
