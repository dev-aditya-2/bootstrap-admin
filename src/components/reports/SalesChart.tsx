"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import { salesChartData } from "@/constants/reports";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);


export default function SalesChart() {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body" style={{ height: "360px" }}>
        <h5 className="card-title">Sales Over Time</h5>
        <Line data={salesChartData} options={{ responsive: true, maintainAspectRatio: false }} />
      </div>
    </div>
  );
}
