

import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import { OMDB_API_URL, OMDB_API_KEY } from "../utils/constants";

const MovieList = ({ title, movies }) => {
  const [movieDetails, setMovieDetails] = useState([]);

  useEffect(() => {
    const getMovieDetails = async () => {
      if (!movies || movies.length === 0) {
        setMovieDetails([]);
        return;
      }

      const results = await Promise.all(
        movies.map(async (movie) => {
          try {
            const response = await fetch(
              `${OMDB_API_URL}?apikey=${OMDB_API_KEY}&i=${movie.imdbID}&plot=full`
            );

            const data = await response.json();

            if (data.Response === "True") {
              return data;
            }

            return movie;
          } catch (error) {
            console.error("Movie details error:", error);
            return movie;
          }
        })
      );

      setMovieDetails(results);
    };

    getMovieDetails();
  }, [movies]);

  return (
    <div className="p-2">
      <h1 className="text-lg md:text-2xl py-2 text-white">
        {title}
      </h1>

      <div className="flex overflow-x-auto">
        {movieDetails.map((movie) => (
          <div key={movie.imdbID} className="m-2">
            <MovieCard
              posterpath={movie.Poster}
              title={movie.Title}
              overview={movie.Plot}
              rating={movie.imdbRating}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieList;

