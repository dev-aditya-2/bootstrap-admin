"use client";

import { reportCards } from "@/constants/reports";

export default function ReportCards() {
  return (
    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3 mb-4">
      {reportCards.map((card) => (
        <div key={card.title} className="col">
          <div className={`card text-white ${card.bgColor} shadow-sm`}>
            <div className="card-body d-flex align-items-center">
              <i className={`bi bi-${card.icon} me-3 iconLg`}></i>
              <div>
                <h5 className="card-title mb-0">{card.title}</h5>
                <p className="card-text mb-0">{card.value}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
