import React from 'react';
import Casual from "../assets/images/image 11.png";
import Gym from "../assets/images/image 14.png";
import Party from "../assets/images/image 12.png";
import Formal from "../assets/images/image 13.png";

const overlayStyle = {
  top: "0.75rem",
  left: "1.25rem",
};

const imageWrapperStyle: React.CSSProperties = {
  overflow: "hidden",
  position: "relative",
  borderRadius: "0.5rem",
};

const imageStyle: React.CSSProperties = {
  height: "250px",
  objectFit: "cover",
  width: "100%",
  display: "block",
  transition: "transform 0.4s ease-in-out",
};

const labelStyle: React.CSSProperties = {
  ...overlayStyle,
  backgroundColor: "rgba(255,255,255,0.6)",
  padding: "0.25rem 0.5rem",
  borderRadius: "0.25rem",
};

const Categories = () => {
  return (
    <section
      className="bg-body-secondary rounded my-5 py-4 px-3 px-md-5 mx-md-auto w-75 container"
      aria-labelledby="category-heading"
    >
      <h2
        id="category-heading"
        className="text-center display-5 fw-bold text-uppercase mb-5"
      >
        Browse by Dress Style
      </h2>

      <div className="row mb-4 gx-3">
        <div className="col-md-3 col-12 mb-3 mb-md-0">
          <div style={imageWrapperStyle} className="group">
            <div
              className="position-absolute text-dark fw-semibold fs-4 z-2"
              style={labelStyle}
            >
              Casual
            </div>
            <img
              src={Casual}
              alt="Casual Clothes"
              className="w-100"
              style={imageStyle}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
        </div>

        <div className="col-md-9 col-12">
          <div style={imageWrapperStyle}>
            <div
              className="position-absolute text-dark fw-semibold fs-4 z-2"
              style={labelStyle}
            >
              Formal
            </div>
            <img
              src={Formal}
              alt="Formal Clothes"
              className="w-100"
              style={imageStyle}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
        </div>
      </div>

      <div className="row gx-3">
        <div className="col-md-8 col-12 mb-3 mb-md-0">
          <div style={imageWrapperStyle}>
            <div
              className="position-absolute text-dark fw-semibold fs-4 z-2"
              style={labelStyle}
            >
              Party
            </div>
            <img
              src={Party}
              alt="Party Clothes"
              className="w-100"
              style={imageStyle}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
        </div>

        <div className="col-md-4 col-12">
          <div style={imageWrapperStyle}>
            <div
              className="position-absolute text-dark fw-semibold fs-4 z-2"
              style={labelStyle}
            >
              Gym
            </div>
            <img
              src={Gym}
              alt="Gym Clothes"
              className="w-100"
              style={imageStyle}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;
