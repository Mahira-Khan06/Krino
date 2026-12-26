import { revision, updateProgress } from "../services/revisions.js";
import express from "express";
import { z } from "zod";
import Progress from "../models/CaseProgress.js";
import Case from "../models/Case.js";
import { requireAuth } from "../middleware/auth.js";
import { id, text, check } from "../middleware/guards.js";
const router = express.Router();
router.use(requireAuth);
const draft = z.strictObject({
  revision,
  caseId: id,
  evidenceOpened: z.array(text(130)).max(40),
  chat: z
    .array(z.strictObject({ sender: z.enum(["ai", "user"]), text: text(4000) }))
    .max(24),
});
router.post("/save", check(draft), async (req, res) => {
  const { caseId, evidenceOpened, chat } = req.body;
  const c = await Case.findById(caseId).select("evidence.type");
  if (!c || !evidenceOpened.every((t) => c.evidence.some((e) => e.type === t)))
    return res.status(400).json({ message: "Unknown case or exhibit" });
  if (
    !(await updateProgress(req, res, "draftVersion", {
      $set: { chat, updatedAt: new Date() },
      $addToSet: { evidenceOpened: { $each: evidenceOpened } },
    }))
  )
    return;
  res.json({ success: true });
});
router.get("/:caseId", async (req, res) => {
  if (!id.safeParse(req.params.caseId).success) return res.sendStatus(400);
  res.json({
    data: await Progress.findOne({
      user: req.user._id,
      caseId: req.params.caseId,
    }),
  });
});
router.get("/", async (req, res) =>
  res.json({
    data: await Progress.find({ user: req.user._id })
      .sort({ updatedAt: -1 })
      .limit(100)
      .select("-chat -finalAnswer"),
  }),
);
export default router;
