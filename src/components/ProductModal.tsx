import { useAddProduct, useEditProduct } from "../services/api";
import React, { useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";

type ProductModalProps = {
  show: boolean;
  onClose: () => void;
  product?: Product; 
  title: string;
  btnText: string;
};

const ProductModal: React.FC<ProductModalProps> = ({
  show,
  onClose,
  product,
  title,
  btnText,
}) => {
  const {
    register,
    handleSubmit,
    reset,
     setValue,
    formState: { errors},
  } = useForm<Product>({
    defaultValues: {
      name: "",
      price: 0,
      imageSrc: "",
      isNewArrival: false,
      isTopPick: false,
      rating: 0,
      id:"", 
      discount:0, 
      catogery:""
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
    } else {
      reset(); 
    }
  }, [product, reset, setValue]);

const { mutate: addProduct } = useAddProduct();
const { mutate: editProduct } = useEditProduct();





const onSubmit = (data: Product) => {
  if (product?.id) {
    data.id=product.id
    editProduct({ ...product,...data });
  } else {
    addProduct(data);
  }
};


  return (
    <Modal show={show} onHide={onClose} centered>
      <Form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Modal.Header closeButton>
          <Modal.Title>{title}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              {...register("name", { required: "Name is required" })}
              isInvalid={!!errors.name}
            />
            <Form.Control.Feedback type="invalid">
              {errors.name?.message}
            </Form.Control.Feedback>
          </Form.Group>
           <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control
              {...register("catogery", { required: " Category is required" })}
              isInvalid={!!errors.catogery}
            />
            <Form.Control.Feedback type="invalid">
              {errors.name?.message}
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Price</Form.Label>
            <Form.Control
              type="number"
              {...register("price", { required: "Price is required", min: 0 })}
              isInvalid={!!errors.price}
            />
            <Form.Control.Feedback type="invalid">
              {errors.price?.message}
            </Form.Control.Feedback>
          </Form.Group>
              <Form.Group className="mb-3">
            <Form.Label>Discount</Form.Label>
            <Form.Control
              type="number"
              {...register("discount", { required: "Price is required", min: 0 })}
              isInvalid={!!errors.price}
            />
            <Form.Control.Feedback type="invalid">
              {errors.price?.message}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Rating (0–5)</Form.Label>
            <Form.Control
              type="number"
              {...register("rating", {
                required: "Rating is required",
                min: 0,
                max: 5,
              })}
              isInvalid={!!errors.rating}
            />
            <Form.Control.Feedback type="invalid">
              {errors.rating?.message}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Image URL</Form.Label>
            <Form.Control
              {...register("imageSrc", { required: "Image URL is required" })}
              isInvalid={!!errors.imageSrc}
            />
            <Form.Control.Feedback type="invalid">
              {errors.imageSrc?.message}
            </Form.Control.Feedback>
          </Form.Group>

          <div className="d-flex gap-3 mb-2">
            <Form.Check
              type="checkbox"
              label="New Arrival"
              
              {...register("isNewArrival")}
            />
            <Form.Check
              type="checkbox"
              label="Top Pick"
              {...register("isTopPick")}
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="dark" onClick={onClose}>
            {btnText}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default ProductModal;


