import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Table } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useDeleteProduct } from "../services/api";
import { useState } from "react";
import ProductModal from "./ProductModal";
const ProductTable = ({ columns, data }) => {
    const defaultValues = {
        id: "",
        name: "",
        price: 0,
        imageSrc: "",
        isNewArrival: false,
        isTopPick: false,
        rating: 0,
        catogery: "",
        discount: 0
    };
    const [selectedProduct, setSelectedProduct] = useState(defaultValues);
    const [show, setShowModal] = useState(false);
    const { mutate: deleteProduct } = useDeleteProduct();
    const handleDelete = (product) => {
        const confirmed = window.confirm("Are you sure you want to delete this item?");
        if (!confirmed)
            return;
        deleteProduct(product);
    };
    const handleEdit = (product) => {
        setSelectedProduct(product);
        setShowModal(true);
    };
    const handleAdd = () => {
        setSelectedProduct(defaultValues);
        setShowModal(true);
    };
    return (_jsxs("section", { className: "table-responsive mt-4", "aria-label": "product table", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-3", children: [_jsxs("span", { className: "fw-semibold fs-5 d-flex align-items-center gap-2", children: [_jsx("i", { className: "bi bi-box-seam" }), "Number of Products: ", data.length] }), _jsxs("button", { type: "button", onClick: handleAdd, className: "btn btn-dark d-flex align-items-center gap-2", children: [_jsx("i", { className: "bi bi-plus-circle" }), "Add New Product"] })] }), _jsxs(Table, { striped: true, bordered: true, hover: true, className: "shadow-sm rounded-3", children: [_jsx("thead", { className: "table-dark text-white", children: _jsxs("tr", { children: [columns.map((col) => (_jsx("th", { children: col.label }, col.key))), _jsx("th", { children: "Actions" })] }) }), _jsx("tbody", { className: "bg-white text-dark", children: data.map((row, rowIndex) => (_jsxs("tr", { children: [columns.map((col) => (_jsx("td", { children: col.key.toLowerCase().includes("image") && typeof row[col.key] === "string" ? (_jsx("img", { src: row[col.key], alt: `preview`, style: { width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px" } })) : (row[col.key]) }, col.key))), _jsxs("td", { children: [_jsx("i", { className: "bi bi-pencil-square text-dark me-3", role: "button", title: "Edit", onClick: () => handleEdit(row) }), _jsx("i", { className: "bi bi-trash text-dark", role: "button", title: "Delete", onClick: () => handleDelete(row.id) })] })] }, rowIndex))) })] }), _jsx(ProductModal, { show: show, onClose: () => setShowModal(false), product: selectedProduct, btnText: selectedProduct.id ? "Update" : "Add", title: selectedProduct.id ? "Update Product" : "Add New Product" })] }));
};
export default ProductTable;
