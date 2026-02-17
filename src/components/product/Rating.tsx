import { useState } from "react";

interface Props {
  rating: number;        // average rating
  count?: number;        // total reviews
  onRate?: (value: number) => void; // optional (interactive mode)
}

export default function Rating({ rating, count, onRate }: Props) {
  const [hover, setHover] = useState(0);

  const displayValue = hover || rating;

  return (
    <div className="flex items-center gap-1">

      {/* Stars */}
      <div className="flex gap-1 cursor-pointer">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`text-lg transition ${
              star <= displayValue
                ? "text-yellow-400"
                : "text-gray-300"
            }`}
            onMouseEnter={() => onRate && setHover(star)}
            onMouseLeave={() => onRate && setHover(0)}
            onClick={() => onRate && onRate(star)}
          >
            ★
          </span>
        ))}
      </div>

      {/* Rating text */}
      {count !== undefined && (
        <span className="text-sm text-gray-500 ml-1">
          ({rating.toFixed(1)}) • {count}
        </span>
      )}
    </div>
  );
}
