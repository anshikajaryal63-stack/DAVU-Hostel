import MessBill from "../models/messBill.js";

export const storeBill = async (req, res) => {
  try {
    const { studentName, roomNo, selectedMeals, total } = req.body;

    if (!studentName || !roomNo || !total) {
      return res.status(400).json({ message: "All fields required" });
    }

    const newBill = new MessBill({
      studentName,
      roomNo,
      selectedMeals,
      total,
    });

    await newBill.save();
    res.status(201).json({ message: "Bill saved successfully", data: newBill });
  } catch (error) {
    console.error("Error saving:", error);
    res.status(500).json({ message: "Server error", error });
  }
};
