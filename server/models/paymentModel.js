import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    studentName: String,
    studentId: String,
    email: String,
    mobile: String,
    amount: Number,

    paymentMethod: String,

    // CARD
    cardNumber: String,
    expiry: String,
    cvv: String,
    cardHolder: String,

    // NET BANKING
    bankName: String,
    userId: String,
    password: String,

    // UPI
    upiId: String,

    transactionId: String,
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
