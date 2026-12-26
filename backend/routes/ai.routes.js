import express from "express";
import { z } from "zod";
import Case from "../models/Case.js";
import { requireAuth } from "../middleware/auth.js";
import { budget, id, text, check } from "../middleware/guards.js";
import { runText, runJSON } from "../services/openai.js";
import {
  buildWitnessPrompt,
  buildSocraticPrompt,
  buildLegalPrompt,
  buildCaseBriefPrompt,
  buildToolPrompt,
} from "../prompts/ai.prompts.js";
const router = express.Router();
const fields = (names) =>
  z.object(Object.fromEntries(names.split(" ").map((k) => [k, text(2500)])));
const lines = z.array(text(1200)).max(18);
const brief = z.object({
  bullets: lines,
  irac: fields("issue rule application conclusion"),
  legalPrinciples: lines,
});
router.use(requireAuth);
for (const [url, prompt] of Object.entries({
  witness: buildWitnessPrompt,
  socratic: buildSocraticPrompt,
  legal: buildLegalPrompt,
  "case-brief": buildCaseBriefPrompt,
})) {
  const isBrief = url === "case-brief";
  const input = z.strictObject(
    isBrief ? { caseId: id } : { caseId: id, question: text(1200) },
  );
  router.post("/" + url, check(input), budget, async (req, res) => {
    const c = await Case.findById(req.body.caseId).select(
      "title domain difficulty description facts witnesses suspects evidence",
    );
    if (!c) return res.sendStatus(404);
    const { system, user } = prompt(c, req.body.question);
    const data = isBrief
      ? brief.parse(await runJSON(system, user))
      : { reply: text(3500).parse(await runText(system, user)) };
    res.json({ data });
  });
}
const tools = z.discriminatedUnion("tool", [
  z.strictObject({ tool: z.literal("forensic"), evidenceText: text(6000) }),
  z.strictObject({
    tool: z.literal("counterfactual"),
    originalFacts: text(4000),
    changedFact: text(1200),
  }),
  z.strictObject({
    tool: z.literal("summarizer"),
    text: text(9000),
    style: z.enum(["bullet", "irac", "court"]),
  }),
  z.strictObject({
    tool: z.literal("timeline"),
    events: z
      .array(z.strictObject({ time: text(50), text: text(300) }))
      .min(2)
      .max(25),
  }),
]);
const formats = {
  forensic: fields(
    "reliability relevance contradictions probative legalInsight",
  ),
  counterfactual: fields("intent liability outcome insight"),
  summarizer: z.object({ title: text(300), content: lines }),
  timeline: fields("analysis tip"),
};
router.post("/tools", check(tools), budget, async (req, res) => {
  const { system, user } = buildToolPrompt(req.body.tool, req.body);
  res.json({ data: formats[req.body.tool].parse(await runJSON(system, user)) });
});
export default router;
