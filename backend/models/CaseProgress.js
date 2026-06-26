import mongoose from "mongoose";

const CaseProgressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  caseId: { type: String, required: true },

  evidenceOpened: { type: [String], default: [] },

  chat: [
    {
      sender: { type: String },
      text: { type: String },
      timestamp: { type: Date, default: Date.now },
    },
  ],

  finalAnswer: { type: String, default: "" },
  score: { type: Number, default: null },

  updatedAt: { type: Date, default: Date.now },
});

// One progress record per user per case — needed for the GET /progress/:caseId
// route (added in part 2) to look records up reliably.
CaseProgressSchema.index({ user: 1, caseId: 1 }, { unique: true });

export default mongoose.model("CaseProgress", CaseProgressSchema);
