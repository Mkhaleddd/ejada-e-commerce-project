import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from "react-router-dom";
const Error = ({ text = "An Error has occurred." }) => {
    const navigate = useNavigate();
    return (_jsxs("div", { className: "d-flex flex-column justify-content-center align-items-center vh-100 bg-white text-black text-center px-3", children: [_jsx("h1", { className: "display-4 mb-3", children: "\u26A0\uFE0F Error" }), _jsx("p", { className: "lead mb-4", children: text }), _jsx("button", { className: "btn btn-dark px-4 py-2", onClick: () => navigate("/"), children: "Go Home" })] }));
};
export default Error;
