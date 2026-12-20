import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    message: "NetflixGPT API is running",
  });
});

app.post("/api/recommend", (req, res) => {
  const { prompt } = req.body || {};

  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({
      error: "Please enter a movie description.",
    });
  }

  const text = prompt.toLowerCase();

  const categories = {
    action: ["action", "fight", "adventure", "superhero"],
    romance: ["romance", "romantic", "love", "relationship"],
    comedy: ["comedy", "funny", "humor", "laugh"],
    horror: ["horror", "scary", "ghost", "haunted"],
    thriller: ["thriller", "suspense", "mystery", "crime"],
    sciFi: ["sci-fi", "science fiction", "space", "future"],
    animation: ["animation", "animated", "cartoon"],
  };

  const movies = {
    action: [
      "The Dark Knight",
      "John Wick",
      "Gladiator",
      "Mad Max: Fury Road",
      "The Avengers",
    ],
    romance: [
      "The Notebook",
      "Titanic",
      "La La Land",
      "Pride & Prejudice",
      "Me Before You",
    ],
    comedy: ["Home Alone", "The Mask", "The Hangover", "Jumanji", "3 Idiots"],
    horror: ["The Conjuring", "Insidious", "IT", "A Quiet Place", "The Ring"],
    thriller: [
      "Inception",
      "Shutter Island",
      "Gone Girl",
      "Se7en",
      "Prisoners",
    ],
    sciFi: ["Interstellar", "The Matrix", "Arrival", "Dune", "The Martian"],
    animation: ["Toy Story", "Coco", "Inside Out", "Finding Nemo", "Up"],
  };

  let recommendations = [];

  for (const category in categories) {
    const matched = categories[category].some((word) => text.includes(word));

    if (matched) {
      recommendations = movies[category];
      break;
    }
  }

  if (recommendations.length === 0) {
    recommendations = [
      "Inception",
      "Interstellar",
      "The Dark Knight",
      "The Shawshank Redemption",
      "Forrest Gump",
    ];
  }

  res.json({ recommendations });
});

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`NetflixGPT server running on http://localhost:${port}`);
});
