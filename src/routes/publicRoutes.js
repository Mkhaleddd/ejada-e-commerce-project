import { jsx as _jsx } from "react/jsx-runtime";
import React from "react";
const Layout = React.lazy(() => import("../components/Layout"));
const Home = React.lazy(() => import("../pages/Home"));
const NewArrivalsPage = React.lazy(() => import("../pages/NewArrivalsPage"));
const TopPicksPage = React.lazy(() => import("../pages/TopPicksPage"));
const NotFound = React.lazy(() => import("../pages/NotFound"));
const Error = React.lazy(() => import("../pages/Error"));
import dashboardRoutes from "../routes/dashboardRoutes";
const publicRoutes = [
    {
        path: "/",
        element: _jsx(Layout, {}),
        errorElement: _jsx(Error, { text: "Something went wrong!" }),
        children: [
            {
                index: true,
                element: _jsx(Home, {}),
                errorElement: _jsx(Error, { text: "Failed to load Home page" }),
            },
            {
                path: "new-arrivals",
                element: _jsx(NewArrivalsPage, {}),
                errorElement: _jsx(Error, { text: "Failed to load New Arrivals Page" }),
            }, {
                path: "top-selling",
                element: _jsx(TopPicksPage, {}),
                errorElement: _jsx(Error, { text: "Failed to load Top Selling Page" }),
            },
            dashboardRoutes,
            {
                path: "*",
                element: _jsx(NotFound, {}),
                errorElement: _jsx(Error, { text: "Page not found" }),
            },
        ],
    },
];
export default publicRoutes;
