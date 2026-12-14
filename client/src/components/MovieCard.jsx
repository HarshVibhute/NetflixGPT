
export default function MovieCard({ movie, onSelect }) {
  if (!movie.Poster || movie.Poster === "N/A") return null;

  return (
    <button
      className="movie-card"
      onClick={() => onSelect(movie)}
      aria-label={`View ${movie.Title}`}
    >
      <img
        src={movie.Poster}
        alt={movie.Title}
        loading="lazy"
      />

      <span>{movie.Title}</span>
      <small>{movie.Year}</small>
    </button>
  );
}

