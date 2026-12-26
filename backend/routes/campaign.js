import { at, revision, conflict } from "../services/revisions.js";
import express from "express";
import { z } from "zod";
import { docket, comparisons } from "../seed/data/campaign.js";
import { requireAuth } from "../middleware/auth.js";
import { check } from "../middleware/guards.js";
import User from "../models/User.js";
const routes = express.Router();
routes.use(requireAuth);

const entry = z.strictObject({
  found: z.array(z.number().int().min(0).max(4)).max(5),
  answers: z.array(z.union([z.literal(0), z.literal(1)])).max(3),
  matched: z.boolean().optional(),
  pressed: z.boolean().optional(),
  rebutted: z.boolean().optional(),
  miss: z.boolean().optional(),
});
const state = z
  .strictObject({
    revision,
    last: z.number().int().min(0).max(6).optional(),
    sound: z.boolean(),
    files: z.record(z.string().regex(/^[0-6]$/), entry),
  })
  .refine((s) =>
    Object.entries(s.files).every(([i, f]) =>
      f.found.every((n) => docket[i].clues[n]),
    ),
  );
routes.get("/", (req, res) =>
  res.json({
    data: {
      docket,
      comparisons,
      revision: req.user.campaignVersion,
      checkpoint: req.user.campaign || null,
    },
  }),
);
routes.post("/", check(state), async (req, res) => {
  const { revision: n, ...checkpoint } = req.body;
  const r = await User.updateOne(
    { _id: req.user._id, campaignVersion: at(n) },
    { $inc: { campaignVersion: 1 }, $set: { campaign: checkpoint } },
  );
  if (!r.matchedCount) return conflict(res);
  res.json({ success: true, revision: n + 1 });
});
export default routes;
