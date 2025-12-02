import express from "express";
import MessBill from "../models/messBill.js";

const router = express.Router();

// GET all bills
router.get("/", async (req, res) => {
  try {
    const bills = await MessBill.find();
    res.json(bills);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch records" });
  }
});

// POST new bill
router.post("/", async (req, res) => {
  try {
    const { studentName, roomNo, selectedMeals, total } = req.body;
    const newBill = new MessBill({ studentName, roomNo, selectedMeals, total });
    const savedBill = await newBill.save();
    res.status(201).json(savedBill);
  } catch (err) {
    res.status(500).json({ message: "Failed to save bill" });
  }
});

// DELETE a bill
router.delete("/:id", async (req, res) => {
  try {
    const bill = await MessBill.findById(req.params.id);
    if (!bill) return res.status(404).json({ message: "Bill not found" });

    await bill.deleteOne();
    res.json({ message: "Bill deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete bill" });
  }
});

export default router;
