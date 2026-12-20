
import React, { useState } from "react";

const MovieCard = ({ posterpath, title, overview, rating }) => {
  const [isHovered, setIsHovered] = useState(false);

  if (!posterpath || posterpath === "N/A") {
    return null;
  }

  return (
    <div
      className="relative w-28 md:w-72 border-2 border-gray-800 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={posterpath}
        alt={title || "Movie Poster"}
        className="w-full h-auto"
        onError={(e) => {
          e.currentTarget.parentElement.style.display = "none";
        }}
      />

      <div
        className={`absolute inset-0 flex flex-col items-center justify-center p-4 bg-black bg-opacity-80 transition-opacity ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      >
        <p className="text-white text-xs md:text-sm text-center mb-2">
          {overview && overview !== "N/A"
            ? overview
            : "No overview available"}
        </p>

        <h2 className="text-white text-base md:text-lg font-bold mb-2">
          {title}
        </h2>

        <p className="text-white text-sm">
          {rating && rating !== "N/A"
            ? `IMDb Rating: ${rating}/10`
            : "Rating unavailable"}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;

