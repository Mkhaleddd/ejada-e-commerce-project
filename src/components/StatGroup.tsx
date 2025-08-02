import React from "react";

const stats = [
  { number: "200+", label: "International Brands" },
  { number: "2000+", label: "High Quality Products" },
  { number: "30000+", label: "Happy Customers" },
];

const VerticalDivider = () => (
  <div
    className="mx-3"
    style={{
      width: "2px",
      height: "40px",
      backgroundColor: "#0000001A",
    }}
  ></div>
);

const StatGroup = () => {
  return (
    <>
      <div className="d-none d-md-flex justify-content-between align-items-center py-4">
        {stats.map((stat, index) => (
          <React.Fragment key={index}>
            <div className="">
              <div className="fw-bold fs-3">{stat.number}</div>
              <small className="text-muted s">{stat.label}</small>
            </div>
            {index < stats.length - 1 && <VerticalDivider />}
          </React.Fragment>
        ))}
      </div>

      <div className="d-flex d-md-none flex-column align-items-center py-4">
 
        <div className="d-flex justify-content-center align-items-center mb-3">
          <div className="text-center px-2">
            <div className="fw-bold fs-5">{stats[0].number}</div>
            <div className="text-muted small">{stats[0].label}</div>
          </div>
          <VerticalDivider />
          <div className="text-center px-2">
            <div className="fw-bold fs-5">{stats[1].number}</div>
            <div className="text-muted small">{stats[1].label}</div>
          </div>
        </div>

        <div className="text-center px-2">
          <div className="fw-bold fs-5">{stats[2].number}</div>
          <div className="text-muted small">{stats[2].label}</div>
        </div>
      </div>
    </>
  );
};

export default StatGroup;
