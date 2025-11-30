import express from "express";
import CaseProgress from "../models/CaseProgress.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Save or update progress
router.post("/save", requireAuth, async (req, res) => {
  const { caseId, evidenceOpened, chat, finalAnswer, score } = req.body;

  try {
    let record = await CaseProgress.findOne({
      user: req.user._id,
      caseId
    });

    if (!record) {
      record = new CaseProgress({
        user: req.user._id,
        caseId,
        evidenceOpened,
        chat,
        finalAnswer,
        score
      });
    } else {
      record.evidenceOpened = evidenceOpened;
      record.chat = chat;
      if (finalAnswer) record.finalAnswer = finalAnswer;
      if (score !== undefined) record.score = score;
      record.updatedAt = new Date();
    }

    await record.save();

    res.json({ success: true, message: "Progress saved" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
