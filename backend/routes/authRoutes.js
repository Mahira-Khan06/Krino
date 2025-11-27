// backend/routes/authRoutes.js
import express from "express";
import { body, validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/User.js";
import { requireAuth } from "../middleware/authMiddleware.js";

dotenv.config();
const router = express.Router();

// POST /api/auth/signup
router.post(
  "/signup",
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").isLength({ min: 8 }).withMessage("Password min 8 chars"),
    body("name").optional().isString()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, email, password } = req.body;
    try {
      const existing = await User.findOne({ email });
      if (existing) return res.status(400).json({ message: "Email already registered" });

      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      const user = new User({ name, email, passwordHash });
      await user.save();

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });
      return res.json({
        success: true,
        data: { token, user: { id: user._id, email: user.email, name: user.name, role: user.role } }
      });
    } catch (err) {
      return res.status(500).json({ message: "Server error", error: err.message });
    }
  }
);

// POST /api/auth/login
router.post(
  "/login",
  [
    body("email").isEmail(),
    body("password").exists()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;
    try {
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ message: "Invalid credentials" });

      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });
      return res.json({
        success: true,
        data: { token, user: { id: user._id, email: user.email, name: user.name, role: user.role } }
      });
    } catch (err) {
      return res.status(500).json({ message: "Server error", error: err.message });
    }
  }
);

// GET /api/auth/me  (protected)
router.get("/me", requireAuth, async (req, res) => {
  // req.user is set by middleware and already excludes passwordHash
  res.json({ success: true, user: req.user });
});

export default router;
