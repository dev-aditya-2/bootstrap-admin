"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { ordersChartData } from "@/constants/reports";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function OrdersChart() {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body" style={{ height: "360px" }}>
      <h5 className="card-title">Orders per Category</h5>
        <Bar data={ordersChartData} options={{ responsive: true, maintainAspectRatio: false }} />
      </div>
    </div>
  );
}
