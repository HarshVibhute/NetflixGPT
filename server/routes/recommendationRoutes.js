
import express from "express";
import { getRecommendations } from "../controllers/recommendationController.js";

const router = express.Router();

// POST API for AI movie recommendations
router.post("/", getRecommendations);

export default router;
