import ProductSkeletonList from "@/components/ProductList/ProductSkeletonList";
import { Suspense } from "react";
import ProductList from "./ProductList/ProductList";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const TopPicks = () => {
  const navigate = useNavigate();

  return (
    <Suspense fallback={<ProductSkeletonList title="Top Picks" />}>
      <ProductList title="Top Selling"
        isTop={true}
      />
      <div className="d-flex justify-content-center my-3">
        <Button
          variant="btn btn-outline-secondary"
          onClick={() => navigate("/top-selling")}
        >
          View All
        </Button>
      </div>
    </Suspense>
  )
}

export default TopPicks