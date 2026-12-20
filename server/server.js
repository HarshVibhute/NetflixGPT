import express from "express";
import cors from "cors";
import "dotenv/config";
import recommendationRoutes from "./routes/recommendationRoutes.js";

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://netflix-gpt-pink-delta.vercel.app",
    ],
  }),
);

app.use(express.json());

app.use("/api/recommendations", recommendationRoutes);

app.get("/", (req, res) => {
  res.send("NetflixGPT Backend is running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
