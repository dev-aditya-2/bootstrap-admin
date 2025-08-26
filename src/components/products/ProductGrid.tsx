"use client";

import { productsData } from "@/constants/products";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  return (
    <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-3">
      {productsData.map((product) => (
        <div key={product.id} className="col">
          <ProductCard {...product} />
        </div>
      ))}
    </div>
  );
}
