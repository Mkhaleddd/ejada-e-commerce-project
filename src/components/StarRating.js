import { jsx as _jsx } from "react/jsx-runtime";
const StarRating = ({ rating }) => {
    return (_jsx("div", { className: "text-warning mb-2", children: Array.from({ length: 5 }).map((_, i) => {
            const full = i + 1 <= Math.floor(rating);
            const half = i + 0.5 <= rating && i + 1 > rating;
            return (_jsx("i", { className: `bi ${full
                    ? "bi-star-fill"
                    : half
                        ? "bi-star-half"
                        : "bi-star"} me-1` }, i));
        }) }));
};
export default StarRating;
