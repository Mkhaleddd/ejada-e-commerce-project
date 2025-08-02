import { Table } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useDeleteProduct } from "../services/api";
import { useState } from "react";
import ProductModal from "./ProductModal";

type Column = {
    label: string;
    key: keyof Product;
};

type TableProps = {
    columns: Column[];
    data: Product[];
};

const ProductTable: React.FC<TableProps> = ({ columns, data }) => {
    const defaultValues={  
            id: "",
            name: "",
            price: 0,
            imageSrc: "",
            isNewArrival: false,
            isTopPick: false,
            rating: 0,
            catogery:"" ,
            discount:0
        
        }

    const [selectedProduct, setSelectedProduct] =  useState<Product>(defaultValues);
    const [show, setShowModal] = useState(false);

    const { mutate: deleteProduct } = useDeleteProduct();
    
    const handleDelete = (product: string) => {
        const confirmed = window.confirm("Are you sure you want to delete this item?");
        if (!confirmed) return;
        deleteProduct(product);
    };
   

    const handleEdit = (product:Product) => {
        setSelectedProduct(product);
        setShowModal(true);
    }

    const handleAdd = () => {
        setSelectedProduct(defaultValues);
        setShowModal(true);
    };
    return (
        <section className="table-responsive mt-4" aria-label="product table">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-semibold fs-5 d-flex align-items-center gap-2">
                    <i className="bi bi-box-seam"></i>
                    Number of Products: {data.length}
                </span>

                <button
                    type="button"
                    onClick={handleAdd}
                    className="btn btn-dark d-flex align-items-center gap-2"
                >
                    <i className="bi bi-plus-circle"></i>
                    Add New Product
                </button>
            </div>
            <Table striped bordered hover className="shadow-sm rounded-3">
                <thead className="table-dark text-white">
                    <tr>
                        {columns.map((col) => (
                            <th key={col.key}>{col.label}</th>
                        ))}
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-white text-dark">
                    {data.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            {columns.map((col) => (
                                <td key={col.key}>
                                    {col.key.toLowerCase().includes("image") && typeof row[col.key] === "string" ? (
                                        <img
                                            src={row[col.key as keyof Product] as string}
                                            alt={`preview`}
                                            style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px" }}
                                        />
                                    ) : (
                                        row[col.key]
                                    )}
                                </td>
                            ))}
                            <td>
                                <i
                                    className="bi bi-pencil-square text-dark me-3"
                                    role="button"
                                    title="Edit"
                                    onClick={() => handleEdit(row)}
                                ></i>
                                <i
                                    className="bi bi-trash text-dark"
                                    role="button"
                                    title="Delete"
                                    onClick={() => handleDelete(row.id)}
                                ></i>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
            <ProductModal
                show={show}
                onClose={() => setShowModal(false)}
                product={selectedProduct}
                btnText={selectedProduct.id? "Update" : "Add"}
                title={selectedProduct.id? "Update Product" : "Add New Product"}
            />

        </section>
    );
};

export default ProductTable;
