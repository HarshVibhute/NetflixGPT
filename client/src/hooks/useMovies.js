import { useEffect, useState } from "react";

export default function useMovies(endpoint, searchTerm = "") {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const apiKey = process.env.REACT_APP_OMDB_API_KEY;

    if (!apiKey) {
      setError("Add your OMDb API key to client/.env");
      setLoading(false);
      return;
    }

    if (!searchTerm.trim()) {
      setMovies([]);
      setLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();

    async function loadMovies() {
      setLoading(true);
      setError("");

      try {
        const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm)}&type=movie`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        const data = await response.json();

        if (data.Response === "False") {
          throw new Error(data.Error || "No movies found.");
        }

        setMovies(data.Search || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadMovies();

    return () => controller.abort();
  }, [searchTerm]);

  return { movies, loading, error };
}
