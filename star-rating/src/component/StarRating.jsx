import { useState } from "react";
import "./StarRating.css";

const StarRating = ({ maxrating = 5, readOnly = false }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const handleClick = (value) => {
    if (readOnly) return;
    setRating(value);
  };

  return (
    <div
      className="rating-container"
      onMouseLeave={() => setHoverRating(0)}
    >
      <div className="stars">
        {Array.from({ length: maxrating }, (_, index) => {
          const value = index + 1;

          return (
            <span
              key={value}
              className={`star ${
                value <= (hoverRating || rating) ? "active" : ""
              }`}
              onClick={() => handleClick(value)}
              onMouseEnter={() => {
                if (!readOnly) setHoverRating(value);
              }}
            >
              ★
            </span>
          );
        })}
      </div>

      <p>
        {rating === 0
          ? "Select your rating"
          : `${rating} out of ${maxrating} stars`}
      </p>
    </div>
  );
};

export default StarRating;