import { useDispatch, useSelector } from "react-redux";
import { addNowPlayingMovies } from "../utils/movieSlice";
import { useEffect } from "react";
import { OMDB_API_URL, OMDB_API_KEY } from "../utils/constants";

const useNowPlayingmovies = () => {
  const dispatch = useDispatch();

  const nowPlaying = useSelector((store) => store.movies.nowPlayingMovies);

  const getNowPlayingMovies = async () => {
    try {
      if (!OMDB_API_KEY) {
        console.error("OMDb API key is missing!");
        return;
      }

      const response = await fetch(
        `${OMDB_API_URL}?apikey=${OMDB_API_KEY}&s=avengers&type=movie`,
      );

      const json = await response.json();

      console.log("OMDb API Response:", json);

      if (json.Response === "True") {
        dispatch(addNowPlayingMovies(json.Search));
      } else {
        console.error("OMDb API Error:", json.Error);
      }
    } catch (error) {
      console.error("Movie fetching failed:", error);
    }
  };

  useEffect(() => {
    if (!nowPlaying || nowPlaying.length === 0) {
      getNowPlayingMovies();
    }
  }, []);
};

export default useNowPlayingmovies;
