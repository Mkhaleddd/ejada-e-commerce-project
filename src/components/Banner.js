import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Img from "../assets/images/Image.jpg";
import Vector from "../assets/images/Vector.png";
import StatGroup from "./StatGroup";
import { Button } from "react-bootstrap";
const Banner = () => {
    return (_jsx("section", { className: "w-100 px-5", style: { backgroundColor: "#F2F0F1" }, "aria-label": "Promotional Banner", children: _jsxs("div", { className: "row mx-auto position-relative", children: [_jsx("div", { className: "col-md-6 d-flex flex-column justify-content-between z-1", children: _jsxs("div", { className: "d-flex flex-column h-100", children: [_jsx("h2", { className: "fw-bold display-5 py-4", style: { fontFamily: "Integral CF" }, id: "banner-heading", children: "FIND CLOTHES THAT MATCH YOUR STYLE" }), _jsx("p", { className: "mt-3 text-muted", style: {
                                    fontFamily: "Satoshi",
                                    fontSize: "16px",
                                    lineHeight: "22px",
                                }, children: "Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style." }), _jsx(Button, { variant: "dark", className: "mt-4 px-5 py-2 mb-2 rounded-pill align-self-start d-none d-md-block", "aria-label": "Shop now for clothing", children: "Shop Now" }), _jsx(StatGroup, {}), _jsx(Button, { variant: "dark", className: "mt-4 px-5 py-2 rounded-pill align-self-start d-md-none d-block w-100", "aria-label": "Shop now for clothing", children: "Shop Now" })] }) }), _jsx("div", { className: "col-md-6 d-flex align-items-center justify-content-center", children: _jsxs("div", { className: "position-relative", children: [_jsx("img", { src: Img, alt: "Fashion models showcasing clothing", style: { maxHeight: "32em", minWidth: "28em" } }), _jsx("img", { src: Vector, alt: "", "aria-hidden": "true", className: "position-absolute z-2 mx-md-2 mx-3", style: { width: "6em", top: "5%", right: "0%" } }), _jsx("img", { src: Vector, alt: "", "aria-hidden": "true", className: "position-absolute z-2 mx-md-3 mx-4", style: { width: "3.5em", top: "40%", left: "0%" } })] }) })] }) }));
};
export default Banner;
