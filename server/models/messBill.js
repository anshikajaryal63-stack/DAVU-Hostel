import mongoose from "mongoose";

const selectedMealSchema = new mongoose.Schema({
  meal: { type: String, required: true },
  price: { type: Number, required: true },
  qty: { type: Number, required: true },
});

const messBillSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true },
    roomNo: { type: String, required: true },
    selectedMeals: [selectedMealSchema],
    total: { type: Number, required: true },
  },
  { timestamps: true }
);

const MessBill = mongoose.model("MessBill", messBillSchema);
export default MessBill;
