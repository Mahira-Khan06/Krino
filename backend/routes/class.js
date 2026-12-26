import express from "express";
import mongoose from "mongoose";
import { randomBytes } from "node:crypto";
import { z } from "zod";
import { requireAuth } from "../middleware/auth.js";
import { text, id, check, limit } from "../middleware/guards.js";
const work = new mongoose.Schema(
  {
    student: String,
    name: String,
    answer: String,
    submitted: Date,
    feedback: String,
  },
  { _id: false },
);
export const Class = mongoose.model(
  "Class",
  new mongoose.Schema({
    owner: String,
    code: { type: String, unique: true },
    title: String,
    brief: String,
    deadline: Date,
    students: [String],
    work: [work],
  }),
);
const r = express.Router();
r.use(requireAuth);
const teacher = (u) => ["admin", "instructor"].includes(u.role);
r.get("/", async (req, res) => {
  const u = req.user;
  const rows = await Class.find(
    teacher(u) ? { owner: u.id } : { students: u.id },
  )
    .sort({ deadline: -1 })
    .limit(100)
    .lean();
  res.json({
    data: rows.map((row) =>
      teacher(u)
        ? row
        : {
            _id: row._id,
            title: row.title,
            brief: row.brief,
            deadline: row.deadline,
            work: row.work.filter((w) => w.student === u.id),
          },
    ),
  });
});
r.post(
  "/create",
  limit(10),
  check(
    z.strictObject({
      title: text(100),
      brief: text(2500),
      deadline: z.iso.datetime(),
    }),
  ),
  async (req, res) => {
    if (!teacher(req.user)) return res.sendStatus(403);
    if (new Date(req.body.deadline) <= new Date())
      return res.status(400).json({ message: "Choose a future deadline." });
    const row = await Class.create({
      ...req.body,
      owner: req.user.id,
      code: randomBytes(8).toString("hex"),
    });
    res.json({ data: { code: row.code } });
  },
);
r.post(
  "/join",
  limit(12),
  check(z.strictObject({ code: z.string().regex(/^[0-9a-f]{16}$/) })),
  async (req, res) => {
    if (teacher(req.user)) return res.sendStatus(403);
    const saved = await Class.updateOne(
      {
        code: req.body.code,
        deadline: { $gt: new Date() },
        "students.99": { $exists: false },
      },
      { $addToSet: { students: req.user.id } },
    );
    if (!saved.matchedCount)
      return res
        .status(404)
        .json({ message: "Check the code, deadline and available places." });
    res.json({ success: true });
  },
);
r.post(
  "/submit",
  check(z.strictObject({ id, answer: text(5000) })),
  async (req, res) => {
    const uid = req.user.id;
    const saved = await Class.updateOne(
      {
        _id: req.body.id,
        students: uid,
        deadline: { $gt: new Date() },
        "work.student": { $ne: uid },
      },
      {
        $push: {
          work: {
            student: uid,
            name: req.user.name || "Student",
            answer: req.body.answer,
            submitted: new Date(),
          },
        },
      },
    );
    if (!saved.modifiedCount)
      return res
        .status(409)
        .json({
          message: "Submission closed or already received. Refresh to check.",
        });
    res.json({ success: true });
  },
);
r.post(
  "/review",
  check(z.strictObject({ id, student: id, feedback: text(2000) })),
  async (req, res) => {
    if (!teacher(req.user)) return res.sendStatus(403);
    const saved = await Class.updateOne(
      {
        _id: req.body.id,
        owner: req.user.id,
        "work.student": req.body.student,
      },
      { $set: { "work.$.feedback": req.body.feedback } },
    );
    if (!saved.matchedCount) return res.sendStatus(404);
    res.json({ success: true });
  },
);
export default r;
