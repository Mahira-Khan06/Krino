import express from "express";
import Progress from "../models/CaseProgress.js";
import { requireAuth } from "../middleware/auth.js";
const router = express.Router();
router.get("/:userId", requireAuth, async (req, res) => {
  if (req.params.userId !== String(req.user._id)) return res.sendStatus(403);
  const rows = await Progress.find({
    user: req.user._id,
    gradedAt: { $exists: true },
  })
    .select("skills gradedAt score")
    .sort({ gradedAt: 1 })
    .limit(250)
    .lean();
  if (!rows.length) return res.json({ data: null });
  const skills = {},
    heatmap = Array(7).fill(0),
    weeks = Array.from({ length: 5 }, () => []);
  for (const r of rows) {
    for (const [k, v] of Object.entries(r.skills))
      skills[k] = (skills[k] || 0) + v;
    heatmap[(r.gradedAt.getUTCDay() + 6) % 7]++;
    weeks[4 - Math.floor((Date.now() - r.gradedAt) / 604800000)]?.push(r.score);
  }
  for (const k in skills) skills[k] = Math.round(skills[k] / rows.length);
  res.json({
    data: {
      skills,
      heatmap,
      weeklyProgress: weeks.map((a) =>
        a.length ? Math.round(a.reduce((s, n) => s + n, 0) / a.length) : null,
      ),
    },
  });
});
export default router;
