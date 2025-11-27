// backend/models/User.js
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, default: "" },
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["student","instructor","admin"], default: "student" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("User", UserSchema);
