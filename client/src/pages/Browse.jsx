
import { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import MovieList from "../components/MovieList";
import MovieModal from "../components/MovieModal";
import GPTSearchBar from "../components/GPTSearchBar";
import useMovies from "../hooks/useMovies";

export default function Browse() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [aiTitles, setAiTitles] = useState([]);
  const [aiMovies, setAiMovies] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  const popular = useMovies("", "Avengers");
  const trending = useMovies("", "Batman");
  const search = useMovies("", searchTerm);

  const aiMessage = useMemo(
    () => aiTitles.length ? aiTitles.join(" • ") : "",
    [aiTitles]
  );

  // Fetch movie details for AI recommendations
  useEffect(() => {
    if (!aiTitles.length) {
      setAiMovies([]);
      return;
    }

    const controller = new AbortController();

    async function fetchRecommendedMovies() {
      const apiKey = process.env.REACT_APP_OMDB_API_KEY;

      if (!apiKey) {
        setAiError("OMDb API key is missing.");
        return;
      }

      setAiLoading(true);
      setAiError("");

      try {
        const results = await Promise.all(
          aiTitles.map(async (title) => {
            const url = `https://www.omdbapi.com/?apikey=${apiKey}&t=${encodeURIComponent(title)}&type=movie`;

            const response = await fetch(url, {
              signal: controller.signal
            });

            const data = await response.json();

            if (data.Response === "True") {
              return data;
            }

            return null;
          })
        );

        setAiMovies(
          results.filter(
            (movie) => movie && movie.Poster && movie.Poster !== "N/A"
          )
        );

      } catch (error) {
        if (error.name !== "AbortError") {
          setAiError("Could not load recommended movies.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setAiLoading(false);
        }
      }
    }

    fetchRecommendedMovies();

    return () => controller.abort();
  }, [aiTitles]);

  return (
    <div className="browse-page">
      <Header />

      <section className="hero">
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">A WORLD OF STORIES</p>

          <h1>
            Find your next<br />
            <span>favorite movie.</span>
          </h1>

          <p>
            Explore movies or ask AI to find something you'll love.
          </p>

          <a href="#discover" className="button button-red">
            Explore movies
          </a>
        </div>
      </section>

      <main className="browse-content" id="discover">

        <GPTSearchBar onRecommendations={setAiTitles} />

        {aiMessage && (
          <div className="ai-results">
            <strong>AI suggestions:</strong> {aiMessage}
          </div>
        )}

        {aiLoading && (
          <p className="status-message">
            Loading recommended movies...
          </p>
        )}

        {aiError && (
          <p className="status-message">{aiError}</p>
        )}

        <MovieList
          title="Your Recommended Movies"
          movies={aiMovies}
          onSelect={setSelectedMovie}
        />

        <form
          className="movie-search"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for a movie..."
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
            >
              Clear
            </button>
          )}
        </form>

        {searchTerm ? (
          <>
            <h2 className="section-heading">Search results</h2>

            {search.loading && (
              <p className="status-message">Loading movies...</p>
            )}

            {search.error && (
              <p className="status-message">{search.error}</p>
            )}

            <MovieList
              title=""
              movies={search.movies}
              onSelect={setSelectedMovie}
            />

            {!search.loading && !search.error && !search.movies.length && (
              <p className="status-message">No movies found.</p>
            )}
          </>
        ) : (
          <>
            {popular.loading && (
              <p className="status-message">Loading movies...</p>
            )}

            {popular.error && (
              <p className="status-message">{popular.error}</p>
            )}

            <MovieList
              title="Explore Avengers Movies"
              movies={popular.movies}
              onSelect={setSelectedMovie}
            />

            {trending.loading && (
              <p className="status-message">Loading movies...</p>
            )}

            {trending.error && (
              <p className="status-message">{trending.error}</p>
            )}

            <MovieList
              title="Explore Batman Movies"
              movies={trending.movies}
              onSelect={setSelectedMovie}
            />
          </>
        )}

        <p className="tmdb-note">
          Movie data provided by OMDb. NetflixGPT is an independent
          learning project and is not affiliated with Netflix.
        </p>
      </main>

      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
}
