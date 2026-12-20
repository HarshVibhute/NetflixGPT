
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MovieList from './MovieList';
import { hideGPTSuggestions } from '../utils/GPTSlice';

const GPTMovieSuggestions = () => {
    const dispatch = useDispatch();

    const { gptmovies, movieNames, showGPTSuggestions } =
        useSelector((store) => store.GPT);

    const handleSearchClick = () => {
        dispatch(hideGPTSuggestions());
    };

    if (!showGPTSuggestions) return null;

    if (!movieNames || !gptmovies) {
        return (
            <div className="bg-black text-white p-4">
                Loading recommendations...
            </div>
        );
    }

    return (
        <div className="p-4 m-4 bg-black text-white opacity-90">
            <div className="flex justify-end">
                <button onClick={handleSearchClick}>
                    ❌
                </button>
            </div>

            {movieNames.map((movieName, index) => (
                <MovieList
                    key={movieName}
                    title={movieName}
                    movies={gptmovies[index] || []}
                />
            ))}
        </div>
    );
};

export default GPTMovieSuggestions;
