import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ProductSkeletonList from "./ProductList/ProductSkeletonList";
import { Suspense } from "react";
import ProductList from "./ProductList/ProductList";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
const TopPicks = () => {
    const navigate = useNavigate();
    return (_jsxs(Suspense, { fallback: _jsx(ProductSkeletonList, { title: "Top Picks" }), children: [_jsx(ProductList, { title: "Top Selling", isTop: true }), _jsx("div", { className: "d-flex justify-content-center my-3", children: _jsx(Button, { variant: "btn btn-outline-secondary", onClick: () => navigate("/top-selling"), children: "View All" }) })] }));
};
export default TopPicks;
