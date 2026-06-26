import express from "express";
import Case from "../models/Case.js";
import { requireAuth } from "../middleware/auth.js";
import { runJSON } from "../services/openai.js";
import { buildEvaluatePrompt } from "../prompts/ai.prompts.js";

const router = express.Router();

// NOTE: /evaluate below depends on services/openai.js and prompts/ai.prompts.js,
// which land in part 3. This file won't run standalone until then.

router.get("/", async (req, res) => {
  try {
    const cases = await Case.find().sort({ createdAt: -1 });
    res.json({ success: true, data: cases });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch cases", error: err.message });
  }
});

// These two need to stay ABOVE "/:id" — otherwise Express would try to
// treat "difficulty" or "domain" itself as an :id value.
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

// Old version did keyword-matching on the first word of each rubric point —
// gameable, and not actually "AI" despite the project's framing. This calls
// the model with the case's rubric (keyPoints/redFlags/modelAnswer) as
// grounding context and asks it to judge the user's actual argument.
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
