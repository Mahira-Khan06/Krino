import mongoose from "mongoose";

const LawCardSchema = new mongoose.Schema(
  {
    actName: { type: String, required: true },
    // constitution | ipc | crpc | cpc | evidence | special
    category: { type: String, required: true },
    sectionOrArticle: { type: String, required: true },
    brief: { type: String, required: true },
    keywords: [String],
  },
  { timestamps: true },
);

export default mongoose.model("LawCard", LawCardSchema);
