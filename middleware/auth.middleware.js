import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";
import User from "../models/users.model.js";

const authorize = async (req, res, next) => {
  try {
    let token;

    // Check if Authorization header exists and starts with "Bearer"
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" });
    }

    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);

    // Look up user from decoded payload
    const user = await User.findById(decoded.id).select("-password"); // exclude password for security

    if (!user) {
      return res.status(401).json({ message: "User not found, unauthorized" });
    }

    // Attach user to request object
    req.user = user;
    next();
  } catch (error) {
    res.status(403).json({ message: "Token is not valid", error: error.message });
  }
};

export default authorize;
