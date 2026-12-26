import { budgetForAI } from "./usage.js";
import { z } from "zod";
import { rateLimit } from "express-rate-limit";
export const id = z.string().regex(/^[0-9a-f]{24}$/);
export const text = (n) => z.string().trim().min(1).max(n);
export const check = (schema) => (req, res, next) => {
  const v = schema.safeParse(req.body);
  if (!v.success)
    return res
      .status(400)
      .json({ message: "Check the fields, types and input lengths." });
  req.body = v.data;
  next();
};
export const limit = (max, windowMs = 60000, options = {}) =>
  rateLimit({
    windowMs,
    limit: max,
    legacyHeaders: false,
    standardHeaders: "draft-8",
    message: { message: "Too many requests. Please try again later." },
    ...options,
  });
export const budget = [
  limit(10),
  (req, res, next) =>
    process.env.OPENAI_API_KEY &&
    !process.env.OPENAI_API_KEY.startsWith("ADD_YOUR_")
      ? next()
      : res
          .status(503)
          .json({ message: "AI offline. Play the local campaign instead." }),
  ...budgetForAI(),
];
