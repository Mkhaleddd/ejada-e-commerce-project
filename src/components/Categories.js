import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Casual from "../assets/images/image 11.png";
import Gym from "../assets/images/image 14.png";
import Party from "../assets/images/image 12.png";
import Formal from "../assets/images/image 13.png";
const overlayStyle = {
    top: "0.75rem",
    left: "1.25rem",
};
const imageWrapperStyle = {
    overflow: "hidden",
    position: "relative",
    borderRadius: "0.5rem",
};
const imageStyle = {
    height: "250px",
    objectFit: "cover",
    width: "100%",
    display: "block",
    transition: "transform 0.4s ease-in-out",
};
const labelStyle = {
    ...overlayStyle,
    backgroundColor: "rgba(255,255,255,0.6)",
    padding: "0.25rem 0.5rem",
    borderRadius: "0.25rem",
};
const Categories = () => {
    return (_jsxs("section", { className: "bg-body-secondary rounded my-5 py-4 px-3 px-md-5 mx-md-auto w-75 container", "aria-labelledby": "category-heading", children: [_jsx("h2", { id: "category-heading", className: "text-center display-5 fw-bold text-uppercase mb-5", children: "Browse by Dress Style" }), _jsxs("div", { className: "row mb-4 gx-3", children: [_jsx("div", { className: "col-md-3 col-12 mb-3 mb-md-0", children: _jsxs("div", { style: imageWrapperStyle, className: "group", children: [_jsx("div", { className: "position-absolute text-dark fw-semibold fs-4 z-2", style: labelStyle, children: "Casual" }), _jsx("img", { src: Casual, alt: "Casual Clothes", className: "w-100", style: imageStyle, onMouseEnter: (e) => (e.currentTarget.style.transform = "scale(1.05)"), onMouseLeave: (e) => (e.currentTarget.style.transform = "scale(1)") })] }) }), _jsx("div", { className: "col-md-9 col-12", children: _jsxs("div", { style: imageWrapperStyle, children: [_jsx("div", { className: "position-absolute text-dark fw-semibold fs-4 z-2", style: labelStyle, children: "Formal" }), _jsx("img", { src: Formal, alt: "Formal Clothes", className: "w-100", style: imageStyle, onMouseEnter: (e) => (e.currentTarget.style.transform = "scale(1.1)"), onMouseLeave: (e) => (e.currentTarget.style.transform = "scale(1)") })] }) })] }), _jsxs("div", { className: "row gx-3", children: [_jsx("div", { className: "col-md-8 col-12 mb-3 mb-md-0", children: _jsxs("div", { style: imageWrapperStyle, children: [_jsx("div", { className: "position-absolute text-dark fw-semibold fs-4 z-2", style: labelStyle, children: "Party" }), _jsx("img", { src: Party, alt: "Party Clothes", className: "w-100", style: imageStyle, onMouseEnter: (e) => (e.currentTarget.style.transform = "scale(1.1)"), onMouseLeave: (e) => (e.currentTarget.style.transform = "scale(1)") })] }) }), _jsx("div", { className: "col-md-4 col-12", children: _jsxs("div", { style: imageWrapperStyle, children: [_jsx("div", { className: "position-absolute text-dark fw-semibold fs-4 z-2", style: labelStyle, children: "Gym" }), _jsx("img", { src: Gym, alt: "Gym Clothes", className: "w-100", style: imageStyle, onMouseEnter: (e) => (e.currentTarget.style.transform = "scale(1.05)"), onMouseLeave: (e) => (e.currentTarget.style.transform = "scale(1)") })] }) })] })] }));
};
export default Categories;
