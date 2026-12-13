import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { isDBConnected } from "../lib/db.js";
import { memoryStore } from "../lib/memoryStore.js";

export const protectRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized - No Token Provided" });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "dev-secret-change-in-production"
    );

    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized - Invalid Token" });
    }

    const user = isDBConnected()
      ? await User.findById(decoded.userId).select("-password")
      : memoryStore.findUserById(decoded.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    req.user = user;

    next();
  } catch (error) {
    console.log("Error in protectRoute middleware: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};