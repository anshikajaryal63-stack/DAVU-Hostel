import Payment from "../models/paymentModel.js";

export const savePayment = async (req, res) => {
  try {
    const {
      studentName,
      studentId,
      email,
      mobile,
      amount,
      paymentMethod
    } = req.body;

    if (!studentName || !studentId || !email || !mobile || !amount || !paymentMethod) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const transactionId = "TXN" + Math.floor(Math.random() * 1000000000);

    const newPayment = new Payment({
      studentName,
      studentId,
      email,
      mobile,
      amount,
      paymentMethod,
      transactionId,
    });

    await newPayment.save();

    res.status(200).json({
      success: true,
      message: "Payment saved successfully!",
      transactionId,
    });

  } catch (error) {
    console.error("SAVE PAYMENT ERROR:", error);
    res.status(500).json({ error: "Server error while saving payment" });
  }
};
export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch payments" });
  }
};

