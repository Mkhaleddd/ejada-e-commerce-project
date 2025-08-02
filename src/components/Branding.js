import { jsx as _jsx } from "react/jsx-runtime";
import Zara from "../assets/icons/zara.png";
import Gucci from "../assets/icons/gucci.png";
import Prada from "../assets/icons/prada.png";
import CK from "../assets/icons/ck.png";
import Versace from "../assets/icons/versace.png";
const brands = [
    { brand: "Versace", src: Versace },
    { brand: "Zara", src: Zara },
    { brand: "Gucci", src: Gucci },
    { brand: "Prada", src: Prada },
    { brand: "Calvin Klein", src: CK },
];
const Branding = () => {
    return (_jsx("div", { className: "d-flex flex-wrap justify-content-evenly align-items-center bg-dark pb-3", children: brands.map((b, id) => (_jsx("span", { className: "px-3 py-2", children: _jsx("img", { src: b.src, alt: b.brand, style: { maxHeight: "30px" } }) }, id))) }));
};
export default Branding;
