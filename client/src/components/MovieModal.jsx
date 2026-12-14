import { useEffect, useState } from "react";

export default function MovieModal({ movie, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!movie?.imdbID) return;

    const controller = new AbortController();

    async function fetchDetails() {
      setLoading(true);
      setError("");
      setDetails(null);

      try {
        const apiKey = process.env.REACT_APP_OMDB_API_KEY;

        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${apiKey}&i=${movie.imdbID}&plot=full`,
          { signal: controller.signal }
        );

        const data = await response.json();

        if (data.Response === "False") {
          throw new Error(data.Error);
        }

        setDetails(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Could not load movie details.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchDetails();

    return () => controller.abort();
  }, [movie]);

  if (!movie) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="movie-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        {loading && <p>Loading movie details...</p>}

        {error && <p>{error}</p>}

        {details && (
          <>
            {details.Poster !== "N/A" && (
              <img
                className="modal-image"
                src={details.Poster}
                alt={details.Title}
              />
            )}

            <div className="modal-content">
              <h2>{details.Title}</h2>

              <p className="muted">
                {details.Year} · {details.Runtime} · {details.Rated}
              </p>

              <p><strong>Genre:</strong> {details.Genre}</p>

              <p><strong>IMDb Rating:</strong> {details.imdbRating}/10</p>

              <p><strong>Director:</strong> {details.Director}</p>

              <p><strong>Actors:</strong> {details.Actors}</p>

              <p><strong>Plot:</strong> {details.Plot}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
