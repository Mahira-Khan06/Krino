const base = process.env.REACT_APP_API_URL;
export const preview = location.protocol === "file:";
let current = null,
  waking,
  readyUntil = 0;
export function identify(id) {
  current = id;
}
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function fetchJSON(path, options, ms) {
  const controller = new AbortController(),
    timer = setTimeout(() => controller.abort(), ms);
  try {
    const r = await fetch(base + path, {
      ...options,
      signal: controller.signal,
      credentials: "include",
      redirect: "error",
      cache: "no-store",
    });
    const data = await r.json().catch(() => null);
    if (!r.ok || !data)
      throw Object.assign(
        new Error(
          data?.message || "The server could not complete this request.",
        ),
        { status: r.ok ? 502 : r.status },
      );
    return data;
  } catch (e) {
    if (e.status) throw e;
    throw Error("Connection interrupted. Check your network and retry.");
  } finally {
    clearTimeout(timer);
  }
}
export function ready() {
  if (Date.now() < readyUntil) return Promise.resolve();
  return (waking ??= (async () => {
    const start = Date.now();
    const note = setTimeout(
      () => window.dispatchEvent(new Event("waking")),
      1600,
    );
    try {
      for (let i = 0; i < 13; i++) {
        try {
          const r = await fetchJSON("/ready", {}, 12000);
          if (!r.ready) throw Error();
          readyUntil = Date.now() + 300000;
          return;
        } catch (e) {
          if (e.status && e.status < 500) throw e;
          if (Date.now() - start >= 70000 || i === 12) break;
          await wait(Math.min(7000, 1500 * (i + 1)));
        }
      }
      throw Error(
        "The server is still unavailable. Retry shortly or use guest mode.",
      );
    } finally {
      clearTimeout(note);
      window.dispatchEvent(new Event("awake"));
      waking = null;
    }
  })());
}
async function request(path, method, body, { auth = false } = {}) {
  const owner = current;
  if (auth && !owner) throw Error("Sign in again.");
  await ready();
  for (let attempt = 0; attempt < 3; attempt++) {
    if (auth && owner !== current) throw Error("Session changed.");
    try {
      return await fetchJSON(
        path,
        {
          method,
          headers: {
            "Content-Type": "application/json",
            "X-Krino": "web",
            ...(auth ? { "X-Krino-User": owner } : {}),
          },
          body: body ? JSON.stringify(body) : undefined,
        },
        path.startsWith("/ai/") || path === "/cases/evaluate" ? 30000 : 16000,
      );
    } catch (e) {
      if (auth && e.status === 401 && current === owner)
        window.dispatchEvent(new Event("session-end"));
      if (e.status && e.status < 500) throw e;
      readyUntil = 0;
      if (method !== "GET" || attempt === 2) throw e;
      await wait(700 * (attempt + 1));
    }
  }
}
export const api = {
  get: (path, o) => request(path, "GET", null, o),
  post: (path, b, o) => request(path, "POST", b, o),
  delete: (path, o) => request(path, "DELETE", o?.body, o),
};
