import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useAddProduct, useEditProduct } from "../services/api";
import { useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
const ProductModal = ({ show, onClose, product, title, btnText, }) => {
    const { register, handleSubmit, reset, setValue, formState: { errors }, } = useForm({
        defaultValues: {
            name: "",
            price: 0,
            imageSrc: "",
            isNewArrival: false,
            isTopPick: false,
            rating: 0,
            id: "",
            discount: 0,
            catogery: ""
        },
    });
    useEffect(() => {
        if (product) {
            setValue("name", product.name);
            setValue("price", product.price);
            setValue("imageSrc", product.imageSrc);
            setValue("isNewArrival", product.isNewArrival);
            setValue("isTopPick", product.isTopPick);
            setValue("rating", product.rating);
            setValue("discount", product.discount);
            setValue("catogery", product.catogery);
        }
        else {
            reset();
        }
    }, [product, reset, setValue]);
    const { mutate: addProduct } = useAddProduct();
    const { mutate: editProduct } = useEditProduct();
    const onSubmit = (data) => {
        if (product?.id) {
            data.id = product.id;
            editProduct({ ...product, ...data });
        }
        else {
            addProduct(data);
        }
    };
    return (_jsx(Modal, { show: show, onHide: onClose, centered: true, children: _jsxs(Form, { onSubmit: handleSubmit(onSubmit), noValidate: true, children: [_jsx(Modal.Header, { closeButton: true, children: _jsx(Modal.Title, { children: title }) }), _jsxs(Modal.Body, { children: [_jsxs(Form.Group, { className: "mb-3", children: [_jsx(Form.Label, { children: "Name" }), _jsx(Form.Control, { ...register("name", { required: "Name is required" }), isInvalid: !!errors.name }), _jsx(Form.Control.Feedback, { type: "invalid", children: errors.name?.message })] }), _jsxs(Form.Group, { className: "mb-3", children: [_jsx(Form.Label, { children: "Category" }), _jsx(Form.Control, { ...register("catogery", { required: " Category is required" }), isInvalid: !!errors.catogery }), _jsx(Form.Control.Feedback, { type: "invalid", children: errors.name?.message })] }), _jsxs(Form.Group, { className: "mb-3", children: [_jsx(Form.Label, { children: "Price" }), _jsx(Form.Control, { type: "number", ...register("price", { required: "Price is required", min: 0 }), isInvalid: !!errors.price }), _jsx(Form.Control.Feedback, { type: "invalid", children: errors.price?.message })] }), _jsxs(Form.Group, { className: "mb-3", children: [_jsx(Form.Label, { children: "Discount" }), _jsx(Form.Control, { type: "number", ...register("discount", { required: "Price is required", min: 0 }), isInvalid: !!errors.price }), _jsx(Form.Control.Feedback, { type: "invalid", children: errors.price?.message })] }), _jsxs(Form.Group, { className: "mb-3", children: [_jsx(Form.Label, { children: "Rating (0\u20135)" }), _jsx(Form.Control, { type: "number", ...register("rating", {
                                        required: "Rating is required",
                                        min: 0,
                                        max: 5,
                                    }), isInvalid: !!errors.rating }), _jsx(Form.Control.Feedback, { type: "invalid", children: errors.rating?.message })] }), _jsxs(Form.Group, { className: "mb-3", children: [_jsx(Form.Label, { children: "Image URL" }), _jsx(Form.Control, { ...register("imageSrc", { required: "Image URL is required" }), isInvalid: !!errors.imageSrc }), _jsx(Form.Control.Feedback, { type: "invalid", children: errors.imageSrc?.message })] }), _jsxs("div", { className: "d-flex gap-3 mb-2", children: [_jsx(Form.Check, { type: "checkbox", label: "New Arrival", ...register("isNewArrival") }), _jsx(Form.Check, { type: "checkbox", label: "Top Pick", ...register("isTopPick") })] })] }), _jsxs(Modal.Footer, { children: [_jsx(Button, { variant: "secondary", onClick: onClose, children: "Cancel" }), _jsx(Button, { type: "submit", variant: "dark", onClick: onClose, children: btnText })] })] }) }));
};
export default ProductModal;
