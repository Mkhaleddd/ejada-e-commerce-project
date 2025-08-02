import ProductCardSkeleton from "../ProductCard/ProductCardSkeleton";
import styles from "./ProductList.module.css";

type ProductSkeletonListProps = {
  title: string;
};

const ProductSkeletonList = ({ title }: ProductSkeletonListProps) => {
  return (
    <section className="container my-4">
      <h2 className="text-center">{title}</h2>
      <div className={styles.wrapper}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className={styles.item}>
            <ProductCardSkeleton />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductSkeletonList;
