import ProductSkeletonList from "../components/ProductList/ProductSkeletonList";
import { Suspense } from "react";
import ProductList from "../components/ProductList/ProductList";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const NewArrivals = () => {
  const navigate = useNavigate();

  return (
    <Suspense fallback={<ProductSkeletonList title="Top Picks" />}>
      <ProductList title="New Arrivals" isNew={true} />
      
      <div className="d-flex justify-content-center my-3">
        <Button
          variant="btn btn-outline-secondary"
          onClick={() => navigate("/new-arrivals")}
        >
          View All
        </Button>
      </div>

      <hr className="text-muted w-75 container" />
    </Suspense>
  );
};

export default NewArrivals;
