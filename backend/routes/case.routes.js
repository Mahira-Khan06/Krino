import express from "express";
import Case from "../models/Case.js";
import { requireAuth } from "../middleware/auth.js";
import { runJSON } from "../services/openai.js";
import { buildEvaluatePrompt } from "../prompts/ai.prompts.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const cases = await Case.find().sort({ createdAt: -1 });
    res.json({ success: true, data: cases });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch cases", error: err.message });
  }
});

router.get("/difficulty/:level", async (req, res) => {
  try {
    const cases = await Case.find({ difficulty: req.params.level });
    res.json({ success: true, data: cases });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch cases", error: err.message });
  }
});

router.get("/domain/:name", async (req, res) => {
  try {
    const cases = await Case.find({ domain: req.params.name });
    res.json({ success: true, data: cases });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch cases", error: err.message });
  }
});

router.post("/evaluate", requireAuth, async (req, res) => {
  try {
    const { caseId, userAnswer } = req.body;
    if (!caseId || !userAnswer?.trim()) {
      return res.status(400).json({ success: false, message: "caseId and userAnswer are required" });
    }

    const currentCase = await Case.findById(caseId);
    if (!currentCase) {
      return res.status(404).json({ success: false, message: "Case not found" });
    }

    if (!currentCase.judgeEvaluation?.keyPoints?.length) {
      return res.status(400).json({
        success: false,
        message: "Judgment isn't available for this case yet",
      });
    }

    const { system, user } = buildEvaluatePrompt(currentCase, userAnswer);
    const verdict = await runJSON(system, user);

    res.json({ success: true, data: verdict });
  } catch (err) {
    res.status(500).json({ success: false, message: "Evaluation failed", error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const found = await Case.findById(req.params.id);
    if (!found) {
      return res.status(404).json({ success: false, message: "Case not found" });
    }
    res.json({ success: true, data: found });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch case", error: err.message });
  }
});

export default router;
