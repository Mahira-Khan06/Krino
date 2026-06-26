import mongoose from "mongoose";

const UserAnalyticsSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },

  skills: {
    legalReasoning: Number,
    evidenceEvaluation: Number,
    argumentStructure: Number,
    lawInterpretation: Number,
    witnessAnalysis: Number,
    ethics: Number,
  },

  weeklyProgress: [Number],
  heatmap: [Number],

  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model("UserAnalytics", UserAnalyticsSchema);
