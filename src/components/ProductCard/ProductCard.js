import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import StarRating from "../StarRating";
import styles from "./ProductCard.module.css";
const ProductCard = ({ product }) => {
    const discountedPrice = product.price - product.price * (product?.discount / 100);
    return (_jsxs("div", { className: `card mb-2 border-0 ${styles.productCard}`, children: [_jsx("img", { src: product.imageSrc, alt: product.name, className: `img-fluid ${styles.productImage}` }), _jsx("div", { className: "col-12", children: _jsxs("div", { className: "card-body d-flex flex-column justify-content-between p-2", children: [_jsx("h6", { className: "card-title fw-bold text-truncate mb-1 fs-5", children: product.name }), _jsxs("span", { className: "d-flex align-items-center", children: [_jsx(StarRating, { rating: product.rating }), _jsxs("p", { className: "text-muted very small mx-1 mb-0", children: [product.rating, "/5"] })] }), _jsxs("div", { className: "d-flex align-items-center flex-wrap gap-1 mt-auto", children: [_jsxs("span", { className: "fw-bold fs-6", children: ["$", discountedPrice.toFixed(2)] }), _jsxs("small", { className: `text-muted text-decoration-line-through ${product?.discount === product.price || product?.discount <= 0
                                        ? "d-none"
                                        : ""}`, children: ["$", Number(product.price).toFixed(2)] }), product?.discount > 0 && (_jsxs("span", { className: "badge text-danger ms-auto rounded-pill", style: { backgroundColor: "rgba(255, 51, 51, 0.1)" }, children: ["-", product.discount, "%"] }))] })] }) })] }));
};
export default ProductCard;
