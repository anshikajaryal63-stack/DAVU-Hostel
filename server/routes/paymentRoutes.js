import express from "express";
import Payment from "../models/paymentModel.js";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

router.post("/save", async (req, res) => {
  try {
    const {
      studentName,
      studentId,
      email,
      mobile,
      amount,
      paymentMethod,

      // card
      cardNumber,
      expiry,
      cvv,
      cardHolder,

      // net banking
      bankName,
      userId,
      password,

      // upi
      upiId,
    } = req.body;

    // ==========================
    //     VALIDATION
    // ==========================
    if (!studentName || !studentId || !email || !mobile || !amount) {
      return res.status(400).json({ message: "Missing basic details" });
    }

    if (paymentMethod === "card") {
      if (!cardNumber || !expiry || !cvv || !cardHolder) {
        return res.status(400).json({ message: "Missing card details" });
      }
    }

    if (paymentMethod === "netbanking") {
      if (!bankName || !userId || !password) {
        return res.status(400).json({ message: "Missing net banking details" });
      }
    }

    if (paymentMethod === "upi") {
      if (!upiId) {
        return res.status(400).json({ message: "Missing UPI ID" });
      }
    }

    // GENERATE A TRANSACTION ID
    const transactionId = uuidv4();

    const newPayment = await Payment.create({
      studentName,
      studentId,
      email,
      mobile,
      amount,
      paymentMethod,

      cardNumber,
      expiry,
      cvv,
      cardHolder,

      bankName,
      userId,
      password,

      upiId,

      transactionId,
    });

    res.json({
      success: true,
      message: "Payment Saved",
      transactionId: transactionId,
    });
  } catch (error) {
    console.log("Payment Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
});

export default router;
