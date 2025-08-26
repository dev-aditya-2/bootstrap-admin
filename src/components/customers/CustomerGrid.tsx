"use client";

import { customersData } from "@/constants/customers";
import CustomerCard from "./CustomerCard";

export default function CustomerGrid() {
  return (
    <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-3">
      {customersData.map((customer) => (
        <div key={customer.id} className="col">
          <CustomerCard {...customer} />
        </div>
      ))}
    </div>
  );
}
