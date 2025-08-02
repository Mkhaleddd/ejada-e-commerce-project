import React from "react";
import { useNavigate } from "react-router-dom";

type ErrorProps = {
  text?: string;
};

const Error: React.FC<ErrorProps> = ({ text = "An Error has occurred." }) => {
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-white text-black text-center px-3">
      <h1 className="display-4 mb-3">⚠️ Error</h1>
      <p className="lead mb-4">{text}</p>
      <button
        className="btn btn-dark px-4 py-2"
        onClick={() => navigate("/")}
      >
        Go Home
      </button>
    </div>
  );
};

export default Error;
