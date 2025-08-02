import React from "react";
import { useProducts } from "../../services/api";
import ProductTable from "../../components/ProductTable";

type Column<T> = {
  label: string;
  key: keyof T;
};

const columns: Column<Product>[] = [
  { label: "#", key: "id" },
  { label: "Title", key: "name" },
  { label: "Image Preview", key: "imageSrc" },
  { label: "Rating", key: "rating" },
  { label: "Price", key: "price" },
  { label: "Category", key: "catogery" },
  { label: "Discount Amount", key: "discount" },
];

type DashBoardTemplateProps = {
  title: string;
  filterCondition?: (product: Product) => boolean;
};

const DashBoardTemplate: React.FC<DashBoardTemplateProps> = ({ filterCondition, title }) => {
  const { data: products = [] } = useProducts();

const filteredProducts = products.filter(filterCondition ?? (() => true));


  const formattedData = filteredProducts.map((item: Product) => ({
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

  return (
    <section className="p-4" aria-label="filtered product table">
      <h3 className="mb-4">{title}</h3>
      <ProductTable columns={columns} data={formattedData} />
    </section>
  );
};

export default DashBoardTemplate;
