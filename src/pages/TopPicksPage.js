import { jsx as _jsx } from "react/jsx-runtime";
import ProductView from '../components/ProductView';
const TopPicksPage = () => {
    return _jsx(ProductView, { title: "Top Selling", filterCondition: p => p.isTopPick });
};
export default TopPicksPage;
