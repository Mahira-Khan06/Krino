import express from "express";
import { requireAuth } from "../middleware/auth.js";
import { runText, runJSON } from "../services/openai.js";
import {
  buildWitnessPrompt,
  buildSocraticPrompt,
  buildLegalPrompt,
  buildCaseBriefPrompt,
  buildToolPrompt,
} from "../prompts/ai.prompts.js";

const router = express.Router();

router.post("/witness", requireAuth, async (req, res) => {
  try {
    const { question, caseData } = req.body;
    const { system, user } = buildWitnessPrompt(caseData, question);
    const reply = await runText(system, user);
    res.json({ success: true, data: { reply } });
  } catch (err) {
    res.status(500).json({ success: false, message: "Witness AI failed", error: err.message });
  }
});

router.post("/socratic", requireAuth, async (req, res) => {
  try {
    const { question, caseData } = req.body;
    const { system, user } = buildSocraticPrompt(caseData, question);
    const reply = await runText(system, user);
    res.json({ success: true, data: { reply } });
  } catch (err) {
    res.status(500).json({ success: false, message: "Socratic AI failed", error: err.message });
  }
});

router.post("/legal", requireAuth, async (req, res) => {
  try {
    const { question, caseData } = req.body;
    const { system, user } = buildLegalPrompt(caseData, question);
    const reply = await runText(system, user);
    res.json({ success: true, data: { reply } });
  } catch (err) {
    res.status(500).json({ success: false, message: "Legal reasoning AI failed", error: err.message });
  }
});

router.post("/case-brief", requireAuth, async (req, res) => {
  try {
    const { caseData } = req.body;
    const { system, user } = buildCaseBriefPrompt(caseData);
    const brief = await runJSON(system, user);
    res.json({ success: true, data: brief });
  } catch (err) {
    res.status(500).json({ success: false, message: "Case brief generation failed", error: err.message });
  }
});

router.post("/tools", requireAuth, async (req, res) => {
  try {
    const { tool, ...payload } = req.body;
    if (!tool) {
      return res.status(400).json({ success: false, message: "tool is required" });
    }

    const { system, user } = buildToolPrompt(tool, payload);
    const result = await runJSON(system, user);
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: "AI tool failed", error: err.message });
  }
});

export default router;
