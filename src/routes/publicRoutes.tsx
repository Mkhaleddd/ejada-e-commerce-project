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
    element: <Layout />,
    errorElement: <Error text="Something went wrong!" />,
    children: [
      {
        index: true,
        element: <Home />,
        errorElement: <Error text="Failed to load Home page" />,
      },
      {
        path: "new-arrivals",
        element: <NewArrivalsPage />,
        errorElement: <Error text="Failed to load New Arrivals Page" />,
      }, {
        path: "top-selling",
        element: <TopPicksPage />,
        errorElement: <Error text="Failed to load Top Selling Page" />,
      },
      dashboardRoutes,
      {
        path: "*",
        element: <NotFound />,
        errorElement: <Error text="Page not found" />,
      },
    ],
  },
];

export default publicRoutes;
