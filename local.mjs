import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
Object.assign(process.env, {
  NODE_ENV: "development",
  MONGO_URI: "mongodb://127.0.0.1:27017/krino_academy_local",
  FRONTEND_URL: "http://127.0.0.1:3000",
  JWT_SECRET: randomBytes(48).toString("hex"),
  OPENAI_API_KEY: process.env.KRINO_LOCAL_AI_KEY || "",
  OPENAI_BASE_URL: "https://api.openai.com/v1",
  TRUSTED_PROXY_CIDRS: "",
  VERIFY_EMAIL:"false",RESEND_API_KEY:"",
  REACT_APP_API_URL: "/api",
});
const run = (cmd, args, cwd) => {
  const r = spawnSync(cmd, args, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32" && cmd === "npm",
  });
  if (r.status !== 0) process.exit(1);
};
for (const dir of ["backend", "frontend"])
  if (!existsSync(dir + "/node_modules"))
    run("npm", ["ci", "--ignore-scripts"], dir);
console.log(
  "Using local MongoDB at 127.0.0.1 port 27017. Start MongoDB first.",
);
run(process.execPath, ["seed/seed.js"], "backend");
run(process.execPath, ["build.mjs"], "frontend");
const express = createRequire(
  new URL("./backend/package.json", import.meta.url),
)("express");
const { createApp } = await import("./backend/app.js");
const { connectDB } = await import("./backend/config/db.js");
await connectDB();
const server = express();
server.disable("x-powered-by");
server.use((req, res, next) => {
  if (req.hostname !== "127.0.0.1") return res.sendStatus(403);
  next();
});
const apiApp = createApp();
server.use((req, res, next) =>
  req.path.startsWith("/api/") ? apiApp(req, res, next) : next(),
);
server.use(express.static("frontend/build"));
server.get("/{*path}", (req, res) =>
  res.sendFile(process.cwd() + "/frontend/build/index.html"),
);
server.listen(3000, "127.0.0.1", () =>
  console.log("Open http://127.0.0.1:3000 to sign up. Press Ctrl+C to stop."),
);
