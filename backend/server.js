import "dotenv/config"; 
import express from "express";
import cors from "cors";

import { connectDB } from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import caseRoutes from "./routes/case.routes.js";
import progressRoutes from "./routes/progress.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import lawCardRoutes from "./routes/lawcard.routes.js";
import aiRoutes from "./routes/ai.routes.js";

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/cases", caseRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/law-cards", lawCardRoutes);
app.use("/api/ai", aiRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ success: false, message: `No route: ${req.method} ${req.originalUrl}` });
});

app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ success: false, message: "Something went wrong on the server" });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(` Krino backend running on port ${PORT}`));
  })
  .catch((err) => {
    console.error(" Failed to connect to MongoDB:", err.message);
    process.exit(1);
  });
