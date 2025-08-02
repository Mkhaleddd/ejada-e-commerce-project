import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ProductSkeletonList from "@/components/ProductList/ProductSkeletonList";
import { Suspense } from "react";
import ProductList from "../components/ProductList/ProductList";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
const NewArrivals = () => {
    const navigate = useNavigate();
    return (_jsxs(Suspense, { fallback: _jsx(ProductSkeletonList, { title: "Top Picks" }), children: [_jsx(ProductList, { title: "New Arrivals", isNew: true }), _jsx("div", { className: "d-flex justify-content-center my-3", children: _jsx(Button, { variant: "btn btn-outline-secondary", onClick: () => navigate("/new-arrivals"), children: "View All" }) }), _jsx("hr", { className: "text-muted w-75 container" })] }));
};
export default NewArrivals;
