import classes from "./routes/class.js";
import mongoose from "mongoose";
import campaign from "./routes/campaign.js";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { limit } from "./middleware/guards.js";
import auth from "./routes/auth.routes.js";
import cases from "./routes/case.routes.js";
import progress from "./routes/progress.routes.js";
import analytics from "./routes/analytics.routes.js";
import cards from "./routes/lawcard.routes.js";
import ai from "./routes/ai.routes.js";

export function createApp() {
  const { JWT_SECRET, FRONTEND_URL, TRUSTED_PROXY_CIDRS, NODE_ENV } =
    process.env;
  if (!JWT_SECRET || JWT_SECRET.length < 43 || new Set(JWT_SECRET).size < 16)
    throw Error("Set a random JWT_SECRET");
  const origin = new URL(FRONTEND_URL || "http://localhost:3000");
  if (
    origin.origin !== FRONTEND_URL ||
    (NODE_ENV === "production" && origin.protocol !== "https:")
  )
    throw Error("Set one exact frontend origin");
  const origins = [origin.origin];
  if (
    NODE_ENV === "production" &&
    (!process.env.RESEND_API_KEY ||
      !process.env.MAIL_FROM ||
      [process.env.RESEND_API_KEY, process.env.MAIL_FROM].some((v) =>
        v.startsWith("ADD_YOUR_"),
      ))
  )
    throw Error("Configure account email");
  const app = express();
  if (TRUSTED_PROXY_CIDRS)
    app.set("trust proxy", TRUSTED_PROXY_CIDRS.split(","));
  app.disable("x-powered-by");
  app.use(
    helmet({ crossOriginResourcePolicy: { policy: "same-site" } }),
    (req, res, next) => {
      res.set("Cache-Control", "no-store");
      if (req.get("origin") && !origins.includes(req.get("origin")))
        return res.status(403).json({ message: "Origin denied" });
      if (
        !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
        (req.get("origin") !== origin.origin || req.get("X-Krino") !== "web")
      )
        return res.status(403).json({ message: "Request origin required" });
      next();
    },
    cors({
      origin: origins,
      methods: ["GET", "POST", "DELETE"],
      credentials: true,
      allowedHeaders: ["X-Krino", "X-Krino-User", "Content-Type"],
    }),
    limit(150),
    express.json({ limit: "48kb", inflate: false }),
  );
  app.get("/api/ready", (req, res) => {
    const ready = mongoose.connection.readyState === 1;
    res.status(ready ? 200 : 503).json({ ready });
  });
  app.use("/api/class", classes);
  app.use("/api/campaign", campaign);
  app.use("/api/auth", auth);
  app.use("/api/cases", cases);
  app.use("/api/progress", progress);
  app.use("/api/analytics", analytics);
  app.use("/api/law-cards", cards);
  app.use("/api/ai", ai);
  app.use((req, res) => res.status(404).json({ message: "Not found" }));
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = [400, 413, 415, 502, 503].includes(err.status)
      ? err.status
      : err.code === 11000
        ? 409
        : 500;
    console.error("Request failed", status);
    res.status(status).json({
      message:
        status >= 500
          ? "Service unavailable. Please retry."
          : "Request could not be accepted.",
    });
  });
  return app;
}
