"use client";

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  stock: string;
  price: string;
}

export default function ProductCard({ id, name, category, stock, price }: ProductCardProps) {
  return (
    <div className="card mb-3 shadow-sm" style={{ minWidth: "200px" }}>
      {/* Placeholder image using Bootstrap icon */}
      <div className="card-img-top d-flex align-items-center justify-content-center" style={{ height: "150px", backgroundColor: "#f8f9fa" }}>
        <i className="bi bi-card-image" style={{ fontSize: "2rem", color: "#6c757d" }}></i>
      </div>

      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text mb-1">Category: {category}</p>
        <p className="card-text mb-1">Price: {price}</p>
        <span className={`badge ${stock === "In Stock" ? "bg-success" : "bg-danger"}`}>
          {stock}
        </span>
      </div>

      <div className="card-footer d-flex justify-content-between">
        <button className="btn btn-sm btn-outline-primary">View</button>
        <button className="btn btn-sm btn-outline-warning">Edit</button>
      </div>
    </div>
  );
}
