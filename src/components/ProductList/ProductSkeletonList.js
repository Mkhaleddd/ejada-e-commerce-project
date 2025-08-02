import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ProductCardSkeleton from "../ProductCard/ProductCardSkeleton";
import styles from "./ProductList.module.css";
const ProductSkeletonList = ({ title }) => {
    return (_jsxs("section", { className: "container my-4", children: [_jsx("h2", { className: "text-center", children: title }), _jsx("div", { className: styles.wrapper, children: Array.from({ length: 4 }).map((_, i) => (_jsx("div", { className: styles.item, children: _jsx(ProductCardSkeleton, {}) }, i))) })] }));
};
export default ProductSkeletonList;
