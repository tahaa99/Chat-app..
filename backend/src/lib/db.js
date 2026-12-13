import mongoose from "mongoose";

mongoose.set("bufferCommands", false);

export const isDBConnected = () => mongoose.connection.readyState === 1;

export const connectDB = async () => {
  const uri = process.env.MONGO_URI || "mongodb://localhost/mock";
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn("MongoDB not connected — using in-memory fallback:", error.message);
  }
};