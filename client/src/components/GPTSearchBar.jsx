import { useState } from "react";
import toast from "react-hot-toast";
import { AI_API_URL } from "../utils/constants";

export default function GPTSearchBar({ onRecommendations }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!prompt.trim()) return toast.error("Describe the kind of movie you want.");
    setLoading(true);
    try {
      const response = await fetch(AI_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "AI recommendation failed.");
      onRecommendations(data.recommendations || []);
      toast.success("Recommendations ready");
    } catch (error) {
      toast.error(error.message || "Could not get recommendations.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="ai-search" onSubmit={handleSubmit}>
      <div>
        <p className="eyebrow">YOUR PERSONAL MOVIE ASSISTANT</p>
        <h2>What are you in the mood for?</h2>
      </div>
      <div className="search-controls">
        <input
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="e.g. A clever sci-fi movie with a surprising ending"
          aria-label="Describe a movie"
        />
        <button className="button button-red" disabled={loading}>
          {loading ? "Thinking..." : "GPT Search"}
        </button>
      </div>
      <p className="helper-text">AI suggestions require the optional backend and OpenAI API key.</p>
    </form>
  );
}
