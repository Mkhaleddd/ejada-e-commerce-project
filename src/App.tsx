import React, { Suspense } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import publicRoutes from "./routes/publicRoutes";

const Spinner =React.lazy(()=>import("./components/Spinner"));

const router = createBrowserRouter(publicRoutes);

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;
