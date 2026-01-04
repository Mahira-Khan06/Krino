import mongoose from "mongoose";

const EvidenceSchema = new mongoose.Schema({
  type: String,
  summary: String,
  detail: String
}, { _id: false });

const SuspectSchema = new mongoose.Schema({
  name: String,
  role: String,
  personality: String,
  notes: String
}, { _id: false });

const JudgeEvaluationSchema = new mongoose.Schema({
  correctVerdict: String,
  keyPoints: [String],
  redFlags: [String],
  reasoningHint: String,
  modelAnswer: String
}, { _id: false });

const CaseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  domain: { type: String, required: true },       // criminal
  difficulty: { type: String, required: true },   // easy / medium / hard

  description: String,
  facts: String,

  evidence: [EvidenceSchema],
  suspects: [SuspectSchema],

  judgeEvaluation: JudgeEvaluationSchema,

  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Case", CaseSchema);
