import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from "react-router-dom";
const NotFound = () => {
    const navigate = useNavigate();
    return (_jsxs("div", { className: "bg-black text-white d-flex flex-column justify-content-center align-items-center vh-100 px-3", children: [_jsx("h1", { className: "display-1 fw-bold", children: "404" }), _jsx("p", { className: "fs-4 mb-4 text-secondary", children: " Page Not Found" }), _jsx("button", { className: "btn btn-outline-light px-4 py-2 rounded-pill", onClick: () => navigate("/"), children: "Go Back Home" })] }));
};
export default NotFound;
