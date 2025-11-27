import express from "express";
import UserAnalytics from "../models/UserAnalytics.js";

const router = express.Router();

// GET analytics for one user
router.get("/:userId", async (req, res) => {
  try {
    const data = await UserAnalytics.findOne({ userId: req.params.userId });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE analytics or INSERT if not exists
router.post("/update", async (req, res) => {
  try {
    const updated = await UserAnalytics.findOneAndUpdate(
      { userId: req.body.userId },
      { ...req.body, updatedAt: new Date() },
      { new: true, upsert: true }
    );

    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
