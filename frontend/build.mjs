const api = "/api";
import { context } from "esbuild";
import { rm, cp } from "node:fs/promises";
const dev = process.argv.includes("--serve");
const url = dev ? "http://127.0.0.1:5000/api" : api;
if (
  !dev &&
  url != "/api" &&
  !/^https:\/\/[a-zA-Z0-9.-]+(:\d+)?\/api$/.test(url)
)
  throw Error("Use HTTPS with /api");
await rm("build", { recursive: true, force: true });
await cp("public", "build", { recursive: true });
const ctx = await context({
  entryPoints: ["src/index.js"],
  outfile: "build/app.js",
  bundle: true,
  publicPath: "/",
  assetNames: "static/[name]-[hash]",
  minify: !dev,
  loader: {
    ".js": "jsx",
    ".png": "file",
    ".jpeg": "file",
    ".webp": "file",
    ".woff2": "dataurl",
  },
  plugins: [
    {
      name: "scene-css",
      setup(b) {
        b.onLoad({ filter: /game[/\\]style\.css$/ }, async ({ path }) => ({
          loader: "text",
          contents: await (
            await import("node:fs/promises")
          ).readFile(path, "utf8"),
        }));
      },
    },
  ],
  define: {
    "process.env.REACT_APP_API_URL": JSON.stringify(url),
    "process.env.NODE_ENV": JSON.stringify(dev ? "development" : "production"),
  },
});
await ctx.rebuild();
if (dev) {
  await ctx.watch();
  await ctx.serve({
    host: "127.0.0.1",
    port: 3000,
    servedir: "build",
    fallback: "build/index.html",
  });
} else await ctx.dispose();
