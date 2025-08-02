import React, { useMemo, useState } from "react";
import { useProducts } from "../services/api";
import ProductCard from "./ProductCard/ProductCard";

type ProductViewProps = {
  title: string;
  filterCondition?: (product: Product) => boolean;
};

type SortOption = "price-asc" | "price-desc" | "name-asc" | "name-desc";

const ProductView: React.FC<ProductViewProps> = ({ title, filterCondition }) => {
  const { data: products = [] } = useProducts();
  const [max, setMax] = useState(1000);
  const [sortOption, setSortOption] = useState<SortOption>("price-asc");

  const filteredAndSortedProducts = useMemo(() => {
    let result = products.filter((product: Product) => {
      const matchesCustom = filterCondition ? filterCondition(product) : true;
      const inPriceRange = product.price <= max;
      return matchesCustom && inPriceRange;
    });

    switch (sortOption) {
      case "price-asc":
        result.sort((a: { price: number; }, b: { price: number; }) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a: { price: number; }, b: { price: number; }) => b.price - a.price);
        break;
      case "name-asc":
        result.sort((a: { name: string; }, b: { name: string; }) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        result.sort((a: { name: string; }, b: { name: string; }) => b.name.localeCompare(a.name));
        break;
    }

    return result;
  }, [products, sortOption, max, filterCondition]);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center flex-wrap  mb-4">
        <h2 className="fw-bold mb-2">{title}</h2>

        <div className="d-flex align-items-center flex-wrap gap-4 mb-3">
          <div className="d-flex align-items-center">
            <label className="form-label fw-semibold mb-0 me-2">
              Max Price: <span className="text-secondary">${max}</span>
            </label>
            <input
              type="range"
              min="0"
              max="1000"
              step="10"
              value={max}
              onChange={(e) => setMax(Number(e.target.value))}
              className="form-range"
              style={{ width: "160px", marginBottom: "0" }}
            />
          </div>

          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as SortOption)}
            className="form-select"
            style={{ width: "180px" }}
          >
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A-Z</option>
            <option value="name-desc">Name: Z-A</option>
          </select>
        </div>

      </div>

      <div className="row g-4">
        {filteredAndSortedProducts.length > 0 ? (
          filteredAndSortedProducts.map((product: Product) => (
            <ProductCard product={product} key={product.id} />
          ))
        ) : (
          <div className="text-muted fs-5">No products match your filters.</div>
        )}
      </div>
    </div>
  );
};

export default ProductView;
