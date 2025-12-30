import mongoose from "mongoose";

const EvidenceSchema = new mongoose.Schema({
  type: { type: String, required: true },
  summary: { type: String, required: true },
  content: { type: String }, // full detail (optional)
}, { _id: false });

const WitnessSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String },
  personality: { type: String }, // for AI
  statement: { type: String }, 
}, { _id: false });

const CaseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  domain: { type: String, required: true }, // "contracts", "criminal", etc
  difficulty: { type: String, enum: ["easy", "medium", "hard"], required: true },

  description: { type: String, required: true },
  facts: { type: String },

  evidence: [EvidenceSchema],
  witnesses: [WitnessSchema],

  tags: [String],

  judgeEvaluation: {
    keyPoints: {
      type: [String], 
      default: []
    },
    redFlags: {
      type: [String],
      default: []
    },
    modelAnswer: {
      type: String 
    }
  },


  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Case", CaseSchema);
