import mongoose from "mongoose";

const messComplaintSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  roomNo: { type: String, required: true },
  complaintType: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

const MessComplaint = mongoose.model("MessComplaint", messComplaintSchema);
export default MessComplaint;
