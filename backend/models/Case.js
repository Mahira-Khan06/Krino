import mongoose from "mongoose";

/* ---------- sub-schemas ---------- */

const EvidenceSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    summary: { type: String, required: true },
    content: { type: String }, // revealed once the user "opens" this evidence in the UI
  },
  { _id: false }
);

const WitnessSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String },
    personality: { type: String },
    statement: { type: String },
  },
  { _id: false }
);

const SuspectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String },
    personality: { type: String },
    notes: { type: String },
  },
  { _id: false }
);

const TimelineSchema = new mongoose.Schema(
  {
    time: { type: String, required: true },
    event: { type: String, required: true },
  },
  { _id: false }
);

const PaperworkSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    issuedBy: { type: String },
    notes: { type: String },
  },
  { _id: false }
);

// Used as the rubric fed to the AI judge in /cases/evaluate — not for
// client-side keyword matching anymore (that was the old approach).
const JudgeEvaluationSchema = new mongoose.Schema(
  {
    correctVerdict: { type: String, enum: ["Accepted", "Rejected"] },
    keyPoints: [{ type: String }],
    redFlags: [{ type: String }],
    reasoningHint: { type: String },
    modelAnswer: { type: String },
  },
  { _id: false }
);

/* ---------- main schema ---------- */

const CaseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    domain: { type: String, required: true, lowercase: true },
    difficulty: { type: String, enum: ["easy", "medium", "hard"], required: true },

    description: { type: String, required: true },
    facts: { type: String, required: true },

    timeline: [TimelineSchema],
    evidence: [EvidenceSchema],
    paperwork: [PaperworkSchema],
    suspects: [SuspectSchema],
    witnesses: [WitnessSchema],

    twist: { type: String },
    judgeEvaluation: JudgeEvaluationSchema,

    tags: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("Case", CaseSchema);
