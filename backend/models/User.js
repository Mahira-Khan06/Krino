import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, default: "" },
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  writeCount: Number,
  verifiedAt: Date,
  mailTask: { hash: String, until: Date, purpose: String },
  campaignVersion: { type: Number, default: 0 },
  campaign: { type: mongoose.Schema.Types.Mixed, default: null },
  sessionVersion: { type: Number, default: 0 },
  role: {
    type: String,
    enum: ["student", "instructor", "admin"],
    default: "student",
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("User", UserSchema);
