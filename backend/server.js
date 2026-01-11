import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import caseRoutes from "./routes/caseRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import aiEvidenceRoutes from "./routes/aiEvidenceRoutes.js";
import aiCaseBriefRoutes from "./routes/aiCaseBrief.js";
import progressRoutes from "./routes/progressRoutes.js";
import lawCardRoutes from "./routes/lawCardRoutes.js";

dotenv.config();
const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/cases", caseRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/ai", aiEvidenceRoutes);
app.use("/api/ai", aiCaseBriefRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/law-cards", lawCardRoutes);


// MONGODB CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("DB Error:", err));

// ROUTES
app.use("/api/analytics", analyticsRoutes);

// DEFAULT ROUTE
app.get("/", (req, res) => {
  res.send("🚀 Truth Trial Backend is Running!");
});

// START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
