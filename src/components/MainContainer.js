import React from "react";
import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";

const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);

  if (!movies || movies.length === 0) {
    return <div className="bg-black text-white p-10">Loading movies...</div>;
  }

  const mainMovie = movies[0];

  return (
    <div className="bg-black text-white">
      <div className="relative">
        <img
          src={mainMovie.Poster}
          alt={mainMovie.Title}
          className="w-full h-[400px] md:h-[600px] object-contain"
        />

        <div className="p-6">
          <VideoTitle
            title={mainMovie.Title}
            overview="Discover movies on NetflixGPT."
          />
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
