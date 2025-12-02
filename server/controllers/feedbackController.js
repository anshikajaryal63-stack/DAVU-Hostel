import Feedback from "../models/feedback.js";

// POST: Save Feedback
export const submitFeedback = async (req, res) => {
  try {
    const { name, room, rating, feedback } = req.body;

    if (!name || !room || !rating || !feedback) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newFeedback = new Feedback({
      name,
      room,
      rating,
      feedback,
    });

    await newFeedback.save();

    res.status(200).json({ message: "Feedback submitted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error saving feedback", error });
  }
};

// GET: Fetch All Feedback
export const getAllFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching feedback", error });
  }
};
