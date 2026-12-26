import { revision, updateProgress } from "../services/revisions.js";
import express from "express";
import { z } from "zod";
import Case from "../models/Case.js";
import Progress from "../models/CaseProgress.js";
import { requireAuth } from "../middleware/auth.js";
import { id, text, check, budget } from "../middleware/guards.js";
import { runJSON } from "../services/openai.js";
import { buildEvaluatePrompt } from "../prompts/ai.prompts.js";
const router = express.Router();
const list = (query) =>
  Case.find(query)
    .select("title domain difficulty description tags")
    .sort({ createdAt: -1 })
    .limit(100);
router.get("/", async (req, res) => res.json({ data: await list({}) }));
router.get("/difficulty/:level", async (req, res) =>
  res.json({ data: await list({ difficulty: req.params.level }) }),
);
router.get("/domain/:name", async (req, res) =>
  res.json({ data: await list({ domain: req.params.name }) }),
);
const points = z.number().int().min(0).max(100);
const assessment = z.object({
  judgeComment: text(1500),
  missedPoints: z.array(text(500)).max(20),
  skills: z.object({
    legalReasoning: points,
    evidenceEvaluation: points,
    argumentStructure: points,
    lawInterpretation: points,
    witnessAnalysis: points,
    ethics: points,
  }),
  irac: z.object({
    issue: points,
    rule: points,
    application: points,
    conclusion: points,
  }),
});
router.post(
  "/evaluate",
  requireAuth,
  check(z.strictObject({ revision, caseId: id, userAnswer: text(5000) })),
  budget,
  async (req, res) => {
    const { caseId, userAnswer } = req.body;
    const c = await Case.findById(caseId);
    if (!c) return res.sendStatus(404);
    if (!c.judgeEvaluation?.keyPoints?.length)
      return res
        .status(409)
        .json({ message: "Missing rubric. Contact the course owner." });
    const { system, user } = buildEvaluatePrompt(c, userAnswer);
    const result = assessment.parse(await runJSON(system, user));
    const score = Math.round(
      Object.values(result.irac).reduce((a, b) => a + b) / 4,
    );
    if (
      !(await updateProgress(req, res, "gradeVersion", {
        $set: {
          finalAnswer: userAnswer,
          score,
          skills: result.skills,
          gradedAt: new Date(),
          updatedAt: new Date(),
        },
      }))
    )
      return;
    res.json({
      data: {
        ...result,
        score,
        verdict: score >= 60 ? "Accepted" : "Rejected",
        modelAnswer: c.judgeEvaluation.modelAnswer,
      },
    });
  },
);
router.get("/:id", requireAuth, async (req, res) => {
  if (!id.safeParse(req.params.id).success) return res.sendStatus(400);
  const data = await Case.findById(req.params.id).select(
    "title domain difficulty description facts evidence timeline witnesses.name witnesses.role paperwork",
  );
  if (!data) return res.sendStatus(404);
  res.json({ data });
});
export default router;
