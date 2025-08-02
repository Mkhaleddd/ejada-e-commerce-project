// routes/dashboardRoutes.tsx
import React from "react";

const DashBoardLayout = React.lazy(() => import("../components/DashBoardLayout"));
const DashBoardTemplate = React.lazy(() => import("../pages/dashboard/DashBoardTemplate"));

const dashboardRoutes = {
  path: "dashboard",
  element: <DashBoardLayout />,
  errorElement: <div>Failed to load Dashboard</div>,
  children: [
    {
      path: "new-arrivals",
      element: (
        <DashBoardTemplate
          title="New Arrivals"
          filterCondition={(product) => product.isNewArrival}
        />
      ),
    },
    {
      path: "top-picks",
      element: (
        <DashBoardTemplate
          title="Top Selling"
          filterCondition={(product) => product.isTopPick}
        />
      ),
    },
    {
      path: "all-products",
      element: <DashBoardTemplate title="All Products" />,
    },
  ],
};

export default dashboardRoutes;
