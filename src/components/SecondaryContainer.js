import React from "react";
import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <div className="bg-black">
      <div className="md:-mt-20 pl-4 md:pl-12 relative z-20">
        <MovieList title="Recommended Movies" movies={movies} />
      </div>
    </div>
  );
};

export default SecondaryContainer;
