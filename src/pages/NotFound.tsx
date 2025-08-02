
import { useNavigate } from "react-router-dom";

const NotFound= () => {
  const navigate = useNavigate();

  return (
    <div className="bg-black text-white d-flex flex-column justify-content-center align-items-center vh-100 px-3">
      <h1 className="display-1 fw-bold">404</h1>
      <p className="fs-4 mb-4 text-secondary"> Page Not Found</p>
      <button
        className="btn btn-outline-light px-4 py-2 rounded-pill"
        onClick={() => navigate("/")}
      >
        Go Back Home
      </button>
    </div>
  );
};

export default NotFound;
