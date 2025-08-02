import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from "react";
import { useProducts } from "../services/api";
import ProductCard from "./ProductCard/ProductCard";
const ProductView = ({ title, filterCondition }) => {
    const { data: products = [] } = useProducts();
    const [max, setMax] = useState(1000);
    const [sortOption, setSortOption] = useState("price-asc");
    const filteredAndSortedProducts = useMemo(() => {
        let result = products.filter((product) => {
            const matchesCustom = filterCondition ? filterCondition(product) : true;
            const inPriceRange = product.price <= max;
            return matchesCustom && inPriceRange;
        });
        switch (sortOption) {
            case "price-asc":
                result.sort((a, b) => a.price - b.price);
                break;
            case "price-desc":
                result.sort((a, b) => b.price - a.price);
                break;
            case "name-asc":
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case "name-desc":
                result.sort((a, b) => b.name.localeCompare(a.name));
                break;
        }
        return result;
    }, [products, sortOption, max, filterCondition]);
    return (_jsxs("div", { className: "container py-4", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center flex-wrap  mb-4", children: [_jsx("h2", { className: "fw-bold mb-2", children: title }), _jsxs("div", { className: "d-flex align-items-center flex-wrap gap-4 mb-3", children: [_jsxs("div", { className: "d-flex align-items-center", children: [_jsxs("label", { className: "form-label fw-semibold mb-0 me-2", children: ["Max Price: ", _jsxs("span", { className: "text-secondary", children: ["$", max] })] }), _jsx("input", { type: "range", min: "0", max: "1000", step: "10", value: max, onChange: (e) => setMax(Number(e.target.value)), className: "form-range", style: { width: "160px", marginBottom: "0" } })] }), _jsxs("select", { value: sortOption, onChange: (e) => setSortOption(e.target.value), className: "form-select", style: { width: "180px" }, children: [_jsx("option", { value: "price-asc", children: "Price: Low to High" }), _jsx("option", { value: "price-desc", children: "Price: High to Low" }), _jsx("option", { value: "name-asc", children: "Name: A-Z" }), _jsx("option", { value: "name-desc", children: "Name: Z-A" })] })] })] }), _jsx("div", { className: "row g-4", children: filteredAndSortedProducts.length > 0 ? (filteredAndSortedProducts.map((product) => (_jsx(ProductCard, { product: product }, product.id)))) : (_jsx("div", { className: "text-muted fs-5", children: "No products match your filters." })) })] }));
};
export default ProductView;
