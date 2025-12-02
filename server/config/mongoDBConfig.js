import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("MONGO_URI value:", process.env.MONGO_URI);

    if (!process.env.MONGO_URI) {
      throw new Error("❌ MONGO_URI is missing in environment variables!");
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
