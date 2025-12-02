import MessComplaint from "../models/messComplaint.js";

// CREATE COMPLAINT
export const createComplaint = async (req, res) => {
  try {
    const { studentName, roomNo, complaintType, description } = req.body;

    if (!studentName || !roomNo || !description) {
      return res.status(400).json({ message: "All required fields must be filled." });
    }

    const newComplaint = new MessComplaint({
      studentName,
      roomNo,
      complaintType,
      description,
      image: req.file ? `/uploads/complaints/${req.file.filename}` : null,
    });

    await newComplaint.save();

    res.status(201).json({
      success: true,
      message: "Complaint submitted successfully",
      data: newComplaint
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// GET ALL COMPLAINTS
export const getComplaints = async (req, res) => {
  try {
    const complaints = await MessComplaint.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
