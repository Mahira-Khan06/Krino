import mongoose from "mongoose";

const lawCardSchema = new mongoose.Schema(
  {
    actName: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true, 
      // constitution | ipc | crpc | cpc | evidence | special
    },
    sectionOrArticle: {
      type: String,
      required: true
    },
    brief: {
      type: String,
      required: true
    },
    keywords: [String]
  },
  { timestamps: true }
);

export default mongoose.model("LawCard", lawCardSchema);
