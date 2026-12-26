import User from "../models/User.js";
import mongoose from "mongoose";
import { z } from "zod";
import Progress from "../models/CaseProgress.js";
export const revision = z
  .number()
  .int()
  .min(0)
  .max(Number.MAX_SAFE_INTEGER - 1);
export const at = (n) => (n === 0 ? { $in: [null, 0] } : n);
export const conflict = (res) =>
  res
    .status(409)
    .json({
      message:
        "Another save is newer. Keep a copy of your work and reload before continuing.",
    });
export async function updateProgress(req, res, field, change) {
  const n = req.body.revision;
  const selector = {
    user: req.user._id,
    caseId: req.body.caseId,
    [field]: at(n),
  };
  try {
    const write = async (session) => {
      const opts = session ? { session } : {};
      const u = await User.updateOne(
        { _id: req.user.id, sessionVersion: at(req.user.sessionVersion) },
        { $inc: { writeCount: 1 } },
        opts,
      );
      if (!u.matchedCount) return {};
      return Progress.updateOne(
        selector,
        { ...change, $inc: { [field]: 1 } },
        { upsert: n === 0, runValidators: true, ...opts },
      );
    };
    const r =
      process.env.NODE_ENV === "production" ||
      process.env.DB_TRANSACTIONS === "true"
        ? await mongoose.connection.transaction(write)
        : await write();
    if (r.matchedCount || r.upsertedCount) return true;
  } catch (e) {
    if (e.code !== 11000) throw e;
  }
  conflict(res);
  return false;
}
