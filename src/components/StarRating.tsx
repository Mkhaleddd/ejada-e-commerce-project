import React from 'react'

type Props = {
  rating: number;
};

const StarRating = ({ rating }: Props) => {
 
  return (
    <div className="text-warning mb-2">
      {Array.from({ length: 5 }).map((_, i) => {
        const full = i + 1 <= Math.floor(rating);
        const half = i + 0.5 <= rating && i + 1 > rating;
        return (
          <i
            key={i}
            className={`bi ${
              full
                ? "bi-star-fill"
                : half
                ? "bi-star-half"
                : "bi-star"
            } me-1`}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
