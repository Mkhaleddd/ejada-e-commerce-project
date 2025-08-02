import React, { useState, useEffect } from "react";
import StarRating from "../StarRating";
import styles from "./Testimonial.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    comment: "Fast shipping and quality products! Will buy again.",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Mohamed Elmasry",
    comment: "Customer service was responsive and helpful.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Chen",
    comment: "Love the eco-friendly packaging. Great job!",
    rating: 4,
  },
  {
    id: 4,
    name: "Liam Patel",
    comment: "The product quality exceeded my expectations.",
    rating: 5,
  },
  {
    id: 5,
    name: "Ahmed Kareem",
    comment: "Affordable and high quality. Definitely recommended.",
    rating: 4.2,
  },
  {
    id: 6,
    name: "Isabella Gomez",
    comment: "Very easy to use website and fast checkout.",
    rating: 4.3,
  },
  {
    id: 7,
    name: "Hassan Mostafa",
    comment: "Product arrived exactly as described. Great service.",
    rating: 4.7,
  },
  {
    id: 8,
    name: "Rachel Adams",
    comment: "Packaging was neat and secure. Will shop again!",
    rating: 4.8,
  },
];

const Testimonials = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);

  useEffect(() => {
    const updateCardsToShow = () => {
      setCardsToShow(window.innerWidth < 768 ? 1 : 3);
    };
    updateCardsToShow();
    window.addEventListener("resize", updateCardsToShow);
    return () => window.removeEventListener("resize", updateCardsToShow);
  }, []);

  const prevSlide = () => {
    setStartIndex((prev) => Math.max(0, prev - cardsToShow));
  };

  const nextSlide = () => {
    setStartIndex((prev) =>
      Math.min(testimonials.length - cardsToShow, prev + cardsToShow)
    );
  };

  const isAtStart = startIndex === 0;
  const isAtEnd = startIndex + cardsToShow >= testimonials.length;

  const visibleTestimonials = testimonials.slice(
    startIndex,
    startIndex + cardsToShow
  );

  return (
    <section className={`container py-4 w-100 px-2 mb-5 mx-md-auto`}>
      <div className="d-flex justify-content-between align-items-center mb-4 mx-md-4 px-5 mx-1">
        <h2 className={`fw-bold display-6 m-0 `}>
          OUR HAPPY CUSTOMERS
        </h2>
        <div className="d-flex gap-2">
          <i
            role="button"
            className={`bi bi-arrow-left  p-2 ${styles.arrow} ${
              isAtStart ? styles.disabled : ""
            }`}
           
            onClick={!isAtStart ? prevSlide : undefined}
          />
          <i
            role="button"
            className={`bi bi-arrow-right p-2   ${styles.arrow} ${
              isAtEnd ? styles.disabled : ""
            }`}
  
            onClick={!isAtEnd ? nextSlide : undefined}
          />
        </div>
      </div>

      <div className="d-flex gap-3  justify-content-center">
        {visibleTestimonials.map((t) => (
          <div
            key={t.id}
            className={`card p-3 flex-fill shadow-sm ${styles.card}`}
          >
              <StarRating rating={t.rating} />
            <div className="d-flex align-items-center mb-2">
              <h5 className="fw-bold text-dark fs-5 mb-0">{t.name}</h5>
              <i className="bi bi-check-circle-fill text-success ms-2 fs-4" />
            </div>
            <p className="text-secondary mb-0 fs-6">{t.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
