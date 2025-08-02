import { jsx as _jsx } from "react/jsx-runtime";
import ProductView from "../components/ProductView";
const NewArrivalsPage = () => {
    return _jsx(ProductView, { title: "New Arrivals", filterCondition: p => p.isNewArrival });
};
export default NewArrivalsPage;
