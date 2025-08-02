const ProductCardSkeleton = () => {
  return (
    <div className="card h-100  shadow-sm overflow-hidden border-0" aria-hidden="true">
    
      <div className="placeholder-wave bg-secondary bg-opacity-25" style={{ height: "200px" }}>
        <div className="w-100 h-100 placeholder"></div>
      </div>

  
      <div className="card-body">
        <h5 className="card-title placeholder-wave">
          <span className="placeholder col-8 bg-secondary bg-opacity-50 rounded-2"></span>
        </h5>

        <p className="card-text placeholder-wave">
          <span className="placeholder col-4 bg-secondary bg-opacity-50 rounded-2"></span>
        </p>

     
        <div className="d-flex gap-2 placeholder-wave mt-2">
          <span className="placeholder col-3 bg-secondary bg-opacity-50 rounded-pill"></span>
          <span className="placeholder col-2 bg-secondary bg-opacity-50 rounded-pill"></span>
        </div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
