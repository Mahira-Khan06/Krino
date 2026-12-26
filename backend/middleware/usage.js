import mongoose from "mongoose";
import { createHmac } from "node:crypto";
const Counter = mongoose.model(
  "Usage",
  new mongoose.Schema({
    _id: String,
    n: Number,
    expires: { type: Date, expires: 0 },
  }),
);
const day = 86400000;
export const fingerprint = (value) =>
  createHmac("sha256", process.env.JWT_SECRET)
    .update(String(value))
    .digest("hex");
export const ceiling = (key, fallback) => {
  const n = Number(process.env[key] ?? fallback);
  if (!Number.isSafeInteger(n) || n < 0) throw Error("Invalid budget");
  return n;
};
export async function charge(scope, identity, max, window = day) {
  const slot = Math.floor(Date.now() / window);
  const key = scope + ":" + slot + ":" + fingerprint(identity);
  const row = await Counter.findOneAndUpdate(
    { _id: key },
    {
      $inc: { n: 1 },
      $setOnInsert: { expires: new Date((slot + 2) * window) },
    },
    { upsert: true, returnDocument: "after" },
  );
  if (row.n === Math.ceil(max * 0.8))
    console.warn("Quota at 80 percent", scope);
  if (row.n > max) {
    if (row.n === max + 1) console.warn("Quota reached", scope);
    return false;
  }
  return true;
}
export const quota =
  (scope, identity, max, window) => async (req, res, next) => {
    if (await charge(scope, identity(req), max, window)) return next();
    res.status(429).json({ message: "Usage limit reached. Please try later." });
  };
export function budgetForAI() {
  return [
    quota("member-hour", (r) => r.user.id, 40, 3600000),
    quota("member-day", (r) => r.user.id, ceiling("AI_USER_DAILY", 60)),
    quota("site-hour", () => 1, 200, 3600000),
    quota("site-day", () => 1, ceiling("AI_SITE_DAILY", 300)),
  ];
}
