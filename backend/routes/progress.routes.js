import express from "express";
import CaseProgress from "../models/CaseProgress.js";
import { requireAuth } from "../../krino-v2-backend-part2/backend/middleware/auth.js";

const router = express.Router();

// Old version only had this POST /save — there was no way to ever read
// progress back, which the CaseDetail page needs to resume where you left off.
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

// NEW — resume a specific case.
router.get("/:caseId", requireAuth, async (req, res) => {
  try {
    const progress = await CaseProgress.findOne({ user: req.user._id, caseId: req.params.caseId });
    res.json({ success: true, data: progress || null });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch progress", error: err.message });
  }
});

// NEW — list everything for the logged-in user. Not consumed by the
// frontend yet, but Dashboard/Profile will want it for a real "recent
// activity" feed instead of the hardcoded list the old Profile.js had.
router.get("/", requireAuth, async (req, res) => {
  try {
    const all = await CaseProgress.find({ user: req.user._id }).sort({ updatedAt: -1 });
    res.json({ success: true, data: all });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch progress", error: err.message });
  }
});

export default router;
