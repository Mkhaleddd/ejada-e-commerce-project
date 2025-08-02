import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import React, { Suspense } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css'; // import CSS once
import publicRoutes from "./routes/publicRoutes";
const Spinner = React.lazy(() => import("./components/Spinner"));
const router = createBrowserRouter(publicRoutes);
function App() {
    return (_jsxs(_Fragment, { children: [_jsx(Suspense, { fallback: _jsx(Spinner, {}), children: _jsx(RouterProvider, { router: router }) }), _jsx(ToastContainer, { position: "top-right", autoClose: 3000, hideProgressBar: false, newestOnTop: false, closeOnClick: true, rtl: false, pauseOnFocusLoss: true, draggable: true, pauseOnHover: true, theme: "light" })] }));
}
export default App;
