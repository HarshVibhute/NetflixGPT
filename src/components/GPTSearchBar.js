
import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import lang from "./languageConstants";
import { OMDB_API_URL, OMDB_API_KEY } from "../utils/constants";
import {
  addGPTMoviesResult,
  hideGPTSuggestions
} from "../utils/GPTSlice";

const GPTSearchBar = () => {
  const searchText = useRef(null);
  const dispatch = useDispatch();

  // Search recommended movies using OMDb
  const searchMovieOMDB = async (movie) => {
    const response = await fetch(
      `${OMDB_API_URL}?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(movie)}&type=movie`
    );

    const json = await response.json();

    if (json.Response === "True") {
      return json.Search;
    }

    console.log(`OMDb search error for ${movie}:`, json.Error);
    return [];
  };

  // Get AI recommendations from Groq backend
  const handleGPTSearchClick = async () => {
    const userPrompt = searchText.current.value.trim();

    if (!userPrompt) {
      alert("Please enter a movie preference");
      return;
    }

    try {
      dispatch(hideGPTSuggestions());

      const API_URL = process.env.REACT_APP_AI_API_URL;

      if (!API_URL) {
        throw new Error("AI API URL is not configured");
      }

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: userPrompt
        })
      });

      const contentType = response.headers.get("content-type");

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `Backend error (${response.status}): ${errorText.slice(0, 200)}`
        );
      }

      if (!contentType || !contentType.includes("application/json")) {
        const errorText = await response.text();
        throw new Error(
          `Expected JSON but received: ${errorText.slice(0, 200)}`
        );
      }

      const data = await response.json();

      const getMovies = data.movies;

      if (!Array.isArray(getMovies) || getMovies.length === 0) {
        throw new Error("No movie recommendations received");
      }

      // Search each recommended movie using OMDb
      const promiseArray = getMovies.map((movie) =>
        searchMovieOMDB(movie)
      );

      const OMDBResults = await Promise.all(promiseArray);

      // Update Redux store
      dispatch(
        addGPTMoviesResult({
          movieName: getMovies,
          movieResults: OMDBResults
        })
      );

    } catch (error) {
      console.error("GPT Search Error:", error);
      alert(error.message || "Something went wrong. Please try again.");
    }
  };

  const languageSelected = useSelector(
    (store) => store.config.lang
  );

  return (
    <div className="pt-[30%] md:pt-[10%] flex justify-center">
      <form
        className="w-full md:w-1/2 bg-black grid grid-cols-12"
        onSubmit={(e) => {
          e.preventDefault();
          handleGPTSearchClick();
        }}
      >
        <input
          type="text"
          ref={searchText}
          className="p-4 m-4 col-span-10 rounded-lg"
          placeholder={lang[languageSelected].GPTSearchPlaceHolder}
        />

        <button
          type="submit"
          className="m-4 col-span-2 bg-red-500 text-white rounded-lg"
        >
          {lang[languageSelected].search}
        </button>
      </form>
    </div>
  );
};

export default GPTSearchBar;

