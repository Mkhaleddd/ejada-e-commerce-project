import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useProducts } from "../../services/api";
import ProductTable from "../../components/ProductTable";
const columns = [
    { label: "#", key: "id" },
    { label: "Title", key: "name" },
    { label: "Image Preview", key: "imageSrc" },
    { label: "Rating", key: "rating" },
    { label: "Price", key: "price" },
    { label: "Category", key: "catogery" },
    { label: "Discount Amount", key: "discount" },
];
const DashBoardTemplate = ({ filterCondition, title }) => {
    const { data: products = [] } = useProducts();
    const filteredProducts = products.filter(filterCondition ?? (() => true));
    const formattedData = filteredProducts.map((item) => ({
        id: item.id,
        name: item.name ?? "",
        rating: item.rating ?? 0,
        imageSrc: item.imageSrc ?? "",
        price: item.price ?? 0,
        catogery: item.catogery ?? "Uncategorized",
        isNewArrival: item.isNewArrival ?? false,
        isTopPick: item.isTopPick ?? false,
        discount: item.discount ?? 0,
    }));
    return (_jsxs("section", { className: "p-4", "aria-label": "filtered product table", children: [_jsx("h3", { className: "mb-4", children: title }), _jsx(ProductTable, { columns: columns, data: formattedData })] }));
};
export default DashBoardTemplate;
