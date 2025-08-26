"use client";

interface CustomerCardProps {
  id: string;
  name: string;
  email: string;
  status: string;
}

export default function CustomerCard({ name, email, status }: CustomerCardProps) {
  return (
    <div className="card mb-3 shadow-sm" style={{ minWidth: "200px" }}>
      {/* Profile Image Placeholder */}
      <div className="card-img-top d-flex align-items-center justify-content-center" style={{ height: "150px", backgroundColor: "#f8f9fa" }}>
        <i className="bi bi-person-circle" style={{ fontSize: "2rem", color: "#6c757d" }}></i>
      </div>

      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">{email}</p>
        <span className={`badge ${status === "Active" ? "bg-success" : "bg-secondary"}`}>
          {status}
        </span>
      </div>

      <div className="card-footer d-flex justify-content-between">
        <button className="btn btn-sm btn-outline-primary">View</button>
        <button className="btn btn-sm btn-outline-warning">Edit</button>
        <button className="btn btn-sm btn-outline-danger">Delete</button>
      </div>
    </div>
  );
}
