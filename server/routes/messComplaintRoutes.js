import express from "express";
import MessComplaint from "../models/messComplaint.js";

const router = express.Router();

// GET all complaints
router.get("/", async (req, res) => {
  try {
    const complaints = await MessComplaint.find({});
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// POST a new complaint
router.post("/", async (req, res) => {
  const { studentName, roomNo, complaintType, description } = req.body;
  try {
    const newComplaint = new MessComplaint({ studentName, roomNo, complaintType, description });
    const savedComplaint = await newComplaint.save();
    res.status(201).json(savedComplaint);
  } catch (err) {
    res.status(500).json({ message: "Failed to submit complaint" });
  }
});

export default router;
