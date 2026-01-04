import mongoose from "mongoose";

/* =========================
   SUB-SCHEMAS
========================= */

const EvidenceSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    summary: { type: String, required: true },
    content: { type: String } // full explanation
  },
  { _id: false }
);

const WitnessSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String },
    personality: { type: String },
    statement: { type: String }
  },
  { _id: false }
);

const SuspectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String },
    personality: { type: String },
    notes: { type: String }
  },
  { _id: false }
);

const TimelineSchema = new mongoose.Schema(
  {
    time: { type: String, required: true },
    event: { type: String, required: true }
  },
  { _id: false }
);

const PaperworkSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    issuedBy: { type: String },
    notes: { type: String }
  },
  { _id: false }
);

const JudgeEvaluationSchema = new mongoose.Schema(
  {
    correctVerdict: { type: String, enum: ["Accepted", "Rejected"] },

    keyPoints: [
      {
        type: String
      }
    ],

    redFlags: [
      {
        type: String
      }
    ],

    reasoningHint: { type: String },
    modelAnswer: { type: String }
  },
  { _id: false }
);

/* =========================
   MAIN CASE SCHEMA
========================= */

const CaseSchema = new mongoose.Schema(
  {
    /* BASIC INFO */
    title: { type: String, required: true },
    domain: {
      type: String,
      required: true,
      lowercase: true
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: true
    },

    /* CORE STORY */
    description: { type: String, required: true },
    facts: { type: String, required: true },

    /* GAMEPLAY CONTENT */
    timeline: [TimelineSchema],
    evidence: [EvidenceSchema],
    paperwork: [PaperworkSchema],

    suspects: [SuspectSchema],
    witnesses: [WitnessSchema],

    /* STORY TWIST */
    twist: { type: String },

    /* JUDGE / AI LOGIC */
    judgeEvaluation: JudgeEvaluationSchema,

    /* META */
    tags: [{ type: String }],
    createdAt: { type: Date, default: Date.now }
  },
  {
    timestamps: true
  }
);

/* =========================
   EXPORT
========================= */

export default mongoose.model("Case", CaseSchema);
