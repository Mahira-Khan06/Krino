import mongoose from "mongoose";

const caseProgressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  caseId: { type: String, required: true },

  evidenceOpened: { type: [String], default: [] },

  chat: [
    {
      sender: { type: String },
      text: { type: String },
      timestamp: { type: Date, default: Date.now }
    }
  ],

  finalAnswer: { type: String, default: "" },
  score: { type: Number, default: null },

  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model("CaseProgress", caseProgressSchema);
