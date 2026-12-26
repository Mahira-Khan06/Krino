import "dotenv/config";
import { createApp } from "./app.js";
import { connectDB } from "./config/db.js";
import mongoose from "mongoose";
try {
  const app = createApp();
  await connectDB();
  const server = app.listen(process.env.PORT || 5000, () =>
    console.log("Krino API ready"),
  );
  server.requestTimeout = 20000;
  server.headersTimeout = 10000;
  for (const signal of ["SIGTERM", "SIGINT"])
    process.once(signal, () => server.close(() => mongoose.disconnect()));
} catch {
  console.error(
    "Startup failed. Check secrets, frontend origin and MongoDB settings.",
  );
  process.exit(1);
}
