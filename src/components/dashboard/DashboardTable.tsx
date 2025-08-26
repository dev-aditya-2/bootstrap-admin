"use client";

import React from "react";

interface TableRow {
  id: number;
  name: string;
  date: string;
  status: "Pending" | "Completed" | "Processing";
  amount: string;
}

const DashboardTable: React.FC = () => {
  const rows: TableRow[] = [
    { id: 1, name: "Order #1001", date: "2025-08-25", status: "Pending", amount: "$250" },
    { id: 2, name: "Order #1002", date: "2025-08-24", status: "Completed", amount: "$150" },
    { id: 3, name: "Order #1003", date: "2025-08-23", status: "Processing", amount: "$400" },
    { id: 4, name: "Order #1004", date: "2025-08-22", status: "Completed", amount: "$600" },
  ];

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th scope="col">#</th>
            <th scope="col">Order</th>
            <th scope="col">Date</th>
            <th scope="col">Status</th>
            <th scope="col">Amount</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <th scope="row">{row.id}</th>
              <td>{row.name}</td>
              <td>{row.date}</td>
              <td>
                <span
                  className={`badge ${
                    row.status === "Completed"
                      ? "bg-success"
                      : row.status === "Pending"
                      ? "bg-warning text-dark"
                      : "bg-info"
                  }`}
                >
                  {row.status}
                </span>
              </td>
              <td>{row.amount}</td>
              <td>
                <button className="btn btn-sm btn-primary me-2">
                  <i className="bi bi-eye"></i>
                </button>
                <button className="btn btn-sm btn-warning me-2">
                  <i className="bi bi-pencil"></i>
                </button>
                <button className="btn btn-sm btn-danger">
                  <i className="bi bi-trash"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DashboardTable;
