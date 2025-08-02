import { jsx as _jsx } from "react/jsx-runtime";
// routes/dashboardRoutes.tsx
import React from "react";
const DashBoardLayout = React.lazy(() => import("../components/DashBoardLayout"));
const DashBoardTemplate = React.lazy(() => import("../pages/dashboard/DashBoardTemplate"));
const dashboardRoutes = {
    path: "dashboard",
    element: _jsx(DashBoardLayout, {}),
    errorElement: _jsx("div", { children: "Failed to load Dashboard" }),
    children: [
        {
            path: "new-arrivals",
            element: (_jsx(DashBoardTemplate, { title: "New Arrivals", filterCondition: (product) => product.isNewArrival })),
        },
        {
            path: "top-picks",
            element: (_jsx(DashBoardTemplate, { title: "Top Selling", filterCondition: (product) => product.isTopPick })),
        },
        {
            path: "all-products",
            element: _jsx(DashBoardTemplate, { title: "All Products" }),
        },
    ],
};
export default dashboardRoutes;
