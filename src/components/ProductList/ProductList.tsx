import React, { useMemo } from "react";
import { useProducts } from "../../services/api";
import Error from "../../pages/Error";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductList.module.css";

type ProductListProps = {
  title: string;
  isNew?: boolean;
  isTop?: boolean;
};

const ProductList = ({ title, isNew, isTop }: ProductListProps) => {
  const { data: products = [], isError } = useProducts();

  const filteredProducts = useMemo(() => {
    if (isNew) return products.filter((p: { isNewArrival: boolean }) => p.isNewArrival);
    if (isTop) return products.filter((p: { isTopPick: boolean }) => p.isTopPick);
    return products;
  }, [products, isNew, isTop]);

  

  if (isError) return <Error text="Failed to load products." />;

  return (
    <section className="container my-4">
      <h2 className="text-center fw-bold display-6 mb-3">{title}</h2>
      <div className={styles.wrapper}>
        {filteredProducts.slice(0,4).map((product: Product) => (
          <div key={product.id} className={styles.item}>
            <ProductCard product={product} key={product.id}/>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductList;
