"use client";


export default function CustomerFilters() {
  return (
    <div className="d-flex align-items-center mb-3 flex-wrap">
      {/* Search Input */}
      <input
        type="text"
        className="form-control me-2 mb-2"
        placeholder="Search by name or email"
        style={{ maxWidth: "250px" }}
      />

      {/* Status Filter */}
      <select
        className="form-select me-2 mb-2"
        style={{ maxWidth: "200px" }}
      >
        <option value="">All Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      <button className="btn btn-outline-secondary mb-2">
        Clear
      </button>
    </div>
  );
}
