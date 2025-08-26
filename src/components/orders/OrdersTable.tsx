"use client";

import { useState } from "react";

const orders = [
  { id: "#1001", customer: "John Doe", date: "2025-08-20", status: "Pending", amount: "$120" },
  { id: "#1002", customer: "Jane Smith", date: "2025-08-21", status: "Delivered", amount: "$250" },
  { id: "#1003", customer: "Michael Lee", date: "2025-08-22", status: "Cancelled", amount: "$80" },
];

export default function OrdersTable() {
  const [data, setData] = useState(orders);

  return (
    <div className="table-responsive">
      <table className="table table-striped align-middle">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Status</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.date}</td>
              <td>
                <span
                  className={`badge ${
                    order.status === "Delivered"
                      ? "bg-success"
                      : order.status === "Pending"
                      ? "bg-warning text-dark"
                      : "bg-danger"
                  }`}
                >
                  {order.status}
                </span>
              </td>
              <td>{order.amount}</td>
              <td>
                <button className="btn btn-sm btn-outline-primary me-2">View</button>
                <button className="btn btn-sm btn-outline-danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
