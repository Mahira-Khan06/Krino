import express from "express";
import CaseProgress from "../models/CaseProgress.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.post("/save", requireAuth, async (req, res) => {
  try {
    const { caseId, evidenceOpened, chat, finalAnswer, score } = req.body;
    if (!caseId) {
      return res.status(400).json({ success: false, message: "caseId is required" });
    }

    const update = { updatedAt: new Date() };
    if (evidenceOpened !== undefined) update.evidenceOpened = evidenceOpened;
    if (chat !== undefined) update.chat = chat;
    if (finalAnswer !== undefined) update.finalAnswer = finalAnswer;
    if (score !== undefined) update.score = score;

    const progress = await CaseProgress.findOneAndUpdate(
      { user: req.user._id, caseId },
      { $set: update, $setOnInsert: { user: req.user._id, caseId } },
      { upsert: true, new: true }
    );

    res.json({ success: true, data: progress });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to save progress", error: err.message });
  }
});

router.get("/:caseId", requireAuth, async (req, res) => {
  try {
    const progress = await CaseProgress.findOne({ user: req.user._id, caseId: req.params.caseId });
    res.json({ success: true, data: progress || null });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch progress", error: err.message });
  }
});

router.get("/", requireAuth, async (req, res) => {
  try {
    const all = await CaseProgress.find({ user: req.user._id }).sort({ updatedAt: -1 });
    res.json({ success: true, data: all });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch progress", error: err.message });
  }
});

export default router;
