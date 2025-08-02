import { jsx as _jsx } from "react/jsx-runtime";
import { RiseLoader } from "react-spinners";
const Spinner = () => {
    return (_jsx("div", { className: "d-flex justify-content-center align-items-center bg-white", style: { minHeight: "100vh" }, children: _jsx(RiseLoader, { color: "#000", size: 20 }) }));
};
export default Spinner;
