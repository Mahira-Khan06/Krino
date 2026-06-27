import express from "express";
import UserAnalytics from "../models/UserAnalytics.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/:userId", requireAuth, async (req, res) => {
  if (req.params.userId !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: "Not authorized to view this data" });
  }

  try {
    const analytics = await UserAnalytics.findOne({ userId: req.params.userId });
    res.json({ success: true, data: analytics || null });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch analytics", error: err.message });
  }
});

router.post("/update", requireAuth, async (req, res) => {
  try {

    const userId = req.user._id.toString();
    const { skills, weeklyProgress, heatmap } = req.body;

    const update = { updatedAt: new Date() };
    if (skills !== undefined) update.skills = skills;
    if (weeklyProgress !== undefined) update.weeklyProgress = weeklyProgress;
    if (heatmap !== undefined) update.heatmap = heatmap;

    const analytics = await UserAnalytics.findOneAndUpdate(
      { userId },
      { $set: update, $setOnInsert: { userId } },
      { upsert: true, new: true }
    );

    res.json({ success: true, data: analytics });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to update analytics", error: err.message });
  }
});

export default router;
