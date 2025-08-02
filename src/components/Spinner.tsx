import React from "react";
import { RiseLoader } from "react-spinners";

const Spinner = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center bg-white"
      style={{ minHeight: "100vh" }}
    >
      <RiseLoader color="#000" size={20} />
    </div>
  );
};

export default Spinner;
