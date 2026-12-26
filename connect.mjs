import { readFileSync, writeFileSync } from "node:fs";
const target = new URL("./frontend/vercel.json", import.meta.url);
const raw = process.argv[2] || "";
if (!/^https:\/\/[a-zA-Z0-9-]+\.onrender\.com(\/api)?\/?$/.test(raw))
  throw Error(
    "Use the public Render HTTPS URL, with no keys or query parameters.",
  );
const settings = JSON.parse(readFileSync(target, "utf8"));
settings.rewrites.find((row) => row.source === "/api/:path*").destination =
  new URL(raw).origin + "/api/:path*";
writeFileSync(target, JSON.stringify(settings, null, 2) + "\n");
console.log(
  "Configured the Render rewrite in frontend/vercel.json. Commit that file.",
);
