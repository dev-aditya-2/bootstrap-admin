import ProductFilters from "@/components/products/ProductFilters";
import ProductGrid from "@/components/products/ProductGrid";

export default function ProductsPage() {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
        <h1 className="h2">Products</h1>
        <button className="btn btn-sm btn-primary">+ Add Product</button>
      </div>
      <ProductFilters />
      <ProductGrid />
    </div>
  );
}
