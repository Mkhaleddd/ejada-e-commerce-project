import React from "react";
import ProductView from "../components/ProductView";

const NewArrivalsPage = () => {
  return <ProductView title="New Arrivals" filterCondition={p => p.isNewArrival} />;
};

export default NewArrivalsPage;
