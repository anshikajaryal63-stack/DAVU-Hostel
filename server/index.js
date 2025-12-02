import express from "express";
import userRoutes from "./routes/userRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import messComplaintRoutes from"./routes/messComplaintRoutes.js";
import path from "path";
import morgan from "morgan";
import { upload } from "./middleware/uploadMiddleware.js";
import dotenv from "dotenv";
import connectDB from "./config/mongoDBConfig.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";
import messBillRoutes from "./routes/messBillRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import feedbackRoutes from"./routes/feedbackRoutes.js";
import cors from "cors";

// Load .env variables
dotenv.config({ path: path.resolve("./.env") });
console.log("ENV LOADED:", process.env.MONGO_URI);


console.log("MONGO_URI =", process.env.MONGO_URI); // should print your URI

connectDB();
const app = express();

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/users", userRoutes);
app.use("/student", studentRoutes);
app.use("/attendance", attendanceRoutes);
app.use("/api/mess/bill", messBillRoutes);
app.use("/api/mess-complaints", messComplaintRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api/payment", paymentRoutes);
app.use("/api/feedback", feedbackRoutes);

const __dirname = path.resolve();
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/build")));

  app.get("*", (req, res) =>
    res.sendFile(path.resolve(__dirname, "frontend", "build", "index.html"))
  );
} else {
  app.get("/", (req, res) => {
    res.send("API is running....");
  });
}
app.use(notFound);
app.use(errorHandler);


const PORT = process.env.PORT || 5000;

app.listen(
  PORT,
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
);