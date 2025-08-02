import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from "react";
import { useProducts } from "../../services/api";
import Error from "../../pages/Error";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductList.module.css";
const ProductList = ({ title, isNew, isTop }) => {
    const { data: products = [], isError } = useProducts();
    const filteredProducts = useMemo(() => {
        if (isNew)
            return products.filter((p) => p.isNewArrival);
        if (isTop)
            return products.filter((p) => p.isTopPick);
        return products;
    }, [products, isNew, isTop]);
    if (isError)
        return _jsx(Error, { text: "Failed to load products." });
    return (_jsxs("section", { className: "container my-4", children: [_jsx("h2", { className: "text-center fw-bold display-6 mb-3", children: title }), _jsx("div", { className: styles.wrapper, children: filteredProducts.slice(0, 4).map((product) => (_jsx("div", { className: styles.item, children: _jsx(ProductCard, { product: product }, product.id) }, product.id))) })] }));
};
export default ProductList;
