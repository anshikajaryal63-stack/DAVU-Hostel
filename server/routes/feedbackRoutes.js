import express from "express";
import { submitFeedback, getAllFeedback } from "../controllers/feedbackController.js";

const router = express.Router();

// Routes
router.post("/submit", submitFeedback);
router.get("/all", getAllFeedback);

export default router;
