import React from "react";
import StarRating from "../StarRating";
import styles from "./ProductCard.module.css";

type Props = {
  product: Product;
};

const ProductCard: React.FC<Props> = ({ product }) => {
  const discountedPrice =
    product.price - product.price * (product?.discount / 100);

  return (
    <div className={`card mb-2 border-0 ${styles.productCard}`}>
      <img
        src={product.imageSrc}
        alt={product.name}
        className={`img-fluid ${styles.productImage}`}
      />
      <div className="col-12">
        <div className="card-body d-flex flex-column justify-content-between p-2">
          <h6 className="card-title fw-bold text-truncate mb-1 fs-5">
            {product.name}
          </h6>
          <span className="d-flex align-items-center">
            <StarRating rating={product.rating} />
            <p className="text-muted very small mx-1 mb-0">
              {product.rating}/5
            </p>
          </span>
          <div className="d-flex align-items-center flex-wrap gap-1 mt-auto">
            <span className="fw-bold fs-6">${discountedPrice.toFixed(2)}</span>
            <small
              className={`text-muted text-decoration-line-through ${
                product?.discount === product.price || product?.discount <= 0
                  ? "d-none"
                  : ""
              }`}
            >
             ${Number(product.price).toFixed(2)}

            </small>
            {product?.discount > 0 && (
              <span
                className="badge text-danger ms-auto rounded-pill"
                style={{ backgroundColor: "rgba(255, 51, 51, 0.1)" }}
              >
                -{product.discount}%
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
