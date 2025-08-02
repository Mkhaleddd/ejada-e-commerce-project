import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React from "react";
const stats = [
    { number: "200+", label: "International Brands" },
    { number: "2000+", label: "High Quality Products" },
    { number: "30000+", label: "Happy Customers" },
];
const VerticalDivider = () => (_jsx("div", { className: "mx-3", style: {
        width: "2px",
        height: "40px",
        backgroundColor: "#0000001A",
    } }));
const StatGroup = () => {
    return (_jsxs(_Fragment, { children: [_jsx("div", { className: "d-none d-md-flex justify-content-between align-items-center py-4", children: stats.map((stat, index) => (_jsxs(React.Fragment, { children: [_jsxs("div", { className: "", children: [_jsx("div", { className: "fw-bold fs-3", children: stat.number }), _jsx("small", { className: "text-muted s", children: stat.label })] }), index < stats.length - 1 && _jsx(VerticalDivider, {})] }, index))) }), _jsxs("div", { className: "d-flex d-md-none flex-column align-items-center py-4", children: [_jsxs("div", { className: "d-flex justify-content-center align-items-center mb-3", children: [_jsxs("div", { className: "text-center px-2", children: [_jsx("div", { className: "fw-bold fs-5", children: stats[0].number }), _jsx("div", { className: "text-muted small", children: stats[0].label })] }), _jsx(VerticalDivider, {}), _jsxs("div", { className: "text-center px-2", children: [_jsx("div", { className: "fw-bold fs-5", children: stats[1].number }), _jsx("div", { className: "text-muted small", children: stats[1].label })] })] }), _jsxs("div", { className: "text-center px-2", children: [_jsx("div", { className: "fw-bold fs-5", children: stats[2].number }), _jsx("div", { className: "text-muted small", children: stats[2].label })] })] })] }));
};
export default StatGroup;
