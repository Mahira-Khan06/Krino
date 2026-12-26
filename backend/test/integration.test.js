import User from "../models/User.js";
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { randomBytes } from "node:crypto";
import mongoose from "mongoose";
import { createApp } from "../app.js";
import Case from "../models/Case.js";
import cases from "../seed/data/cases.js";
import Progress from "../models/CaseProgress.js";
import { once } from "node:events";

test("isolated course and authentication flows", async (t) => {
  const db = "krino_test_" + randomBytes(6).toString("hex");
  await mongoose.connect(
    "mongodb://127.0.0.1:" +
      (Number(process.env.TEST_PORT) || 27017) +
      "/" +
      db,
    { serverSelectionTimeoutMS: 3000 },
  );
  t.after(async () => {
    await mongoose.disconnect();
  });
  const docs = await Case.create(cases);
  assert.ok(docs.every((c) => c.judgeEvaluation.keyPoints.length));
  const provider = http
    .createServer(async (req, res) => {
      for await (const chunk of req) {
      }
      const result = {
        skills: {
          legalReasoning: 60,
          argumentStructure: 70,
          evidenceEvaluation: 85,
          lawInterpretation: 75,
          witnessAnalysis: 90,
          ethics: 80,
        },
        irac: { issue: 80, rule: 60, application: 80, conclusion: 100 },
        judgeComment: "Check the timing.",
        missedPoints: [],
      };
      res.setHeader("Content-Type", "application/json");
      res.end(
        JSON.stringify({
          choices: [{ message: { content: JSON.stringify(result) } }],
        }),
      );
    })
    .listen(0, "127.0.0.1");
  await once(provider, "listening");
  t.after(() => provider.close());
  Object.assign(process.env, {
    JWT_SECRET: randomBytes(48).toString("hex"),
    FRONTEND_URL: "https://example.test",
    OPENAI_BASE_URL: "http://127.0.0.1:" + provider.address().port + "/v1",
    OPENAI_API_KEY: "local-test-only",
  });
  const s = createApp().listen(0, "127.0.0.1");
  await once(s, "listening");
  t.after(() => s.close());
  async function call(
    path,
    status,
    body,
    token,
    method = body ? "POST" : "GET",
    headers = {},
  ) {
    const r = await fetch(
      "http://127.0.0.1:" + s.address().port + "/api/" + path,
      {
        method,
        headers: {
          "content-type": "application/json",
          origin: "https://example.test",
          "X-Krino": "web",
          ...headers,
          ...(token ? { cookie: token } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      },
    );
    const msg = await r.text();
    assert.equal(r.status, status, path + " " + msg.slice(0, 100));
    assert.equal(r.headers.get("x-content-type-options"), "nosniff");
    if (r.status === 200) {
      const d = JSON.parse(msg).data;
      if (d?.user) {
        assert.match(r.headers.get("set-cookie"), /HttpOnly/);
        assert(!d.token);
        d.token = r.headers.get("set-cookie").split(";")[0];
      }
      return d;
    }
  }
  await call("campaign", 401);
  await call("auth/signup", 403, {}, null, "POST", { "x-krino": "" });
  const { charge } = await import("../middleware/usage.js");
  const granted = await Promise.all(
    Array.from({ length: 8 }, () => charge("test", db, 3)),
  );
  assert.equal(granted.filter(Boolean).length, 3);

  const list = await call("cases", 200);
  assert.equal(list.length, 7);
  await call("cases/" + list[0]._id, 401);
  const caseId = list[0]._id;
  await call("cases", 403, null, null, "GET", { origin: "https://other.test" });

  await call("cases/evaluate", 401, { caseId, userAnswer: "Draft" });
  const credentials = {
    email: "a@example.test",
    password: randomBytes(16).toString("hex"),
  };
  const a = await call("auth/signup", 200, credentials);
  await call("cases/bad", 400, null, a.token);
  for (const c of list) {
    const detail = await call("cases/" + c._id, 200, null, a.token);
    assert.ok(detail.evidence.length >= 3);
    for (const key of ["judgeEvaluation", "twist", "suspects"]) {
      assert.ok(!(key in c));
      assert.ok(!(key in detail));
    }
  }
  const b = await call("auth/signup", 200, {
    ...credentials,
    email: "b@example.test",
  });
  assert.equal((await call("campaign", 200, null, a.token)).docket.length, 7);
  await call(
    "campaign",
    400,
    { revision: 0, sound: true, files: {}, score: 100 },
    a.token,
  );
  await call(
    "campaign",
    200,
    { revision: 0, sound: true, files: { 0: { answers: [], found: [0] } } },
    a.token,
  );
  assert.equal((await call("campaign", 200, null, b.token)).checkpoint, null);
  assert.deepEqual(
    (await call("campaign", 200, null, a.token)).checkpoint.files[0].found,
    [0],
  );
  await call(
    "campaign",
    409,
    { revision: 0, sound: false, files: {} },
    a.token,
  );
  const assignment = {
    title: "Mock exercise",
    brief: "Apply the fictional rule.",
    deadline: new Date(Date.now() + 600000).toISOString(),
  };
  await call("class/create", 403, assignment, a.token);
  await User.updateOne({ _id: b.user.id }, { $set: { role: "instructor" } });
  const { code } = await call("class/create", 200, assignment, b.token);
  await call("class/join", 200, { code }, a.token);
  const [row] = await call("class", 200, null, a.token);
  assert(!row.students && !row.code);
  await call("class/submit", 200, { id: row._id, answer: "Draft 1" }, a.token);
  await call("class/submit", 409, { id: row._id, answer: "Draft 2" }, a.token);
  const feedback = {
    id: row._id,
    student: a.user.id,
    feedback: "Consider timing",
  };
  await call("class/review", 403, feedback, a.token);
  await call("class/review", 200, feedback, b.token);
  assert.equal(
    (await call("class", 200, null, a.token))[0].work[0].feedback,
    feedback.feedback,
  );
  const save = { revision: 0, caseId, evidenceOpened: [], chat: [] };
  await call("progress/save", 400, { ...save, score: 100 }, a.token);
  await call("progress/save", 200, save, a.token);
  await call("progress/save", 409, save, a.token);
  assert.equal(await call("progress/" + caseId, 200, null, b.token), null);
  await call("analytics/" + a.user.id, 403, null, b.token);
  await call("analytics/update", 404, {}, a.token);
  await call("ai/witness", 400, { question: "Hello", caseData: {} }, a.token);
  await call("ai/tools", 400, { tool: "unknown" }, a.token);
  await call(
    "progress/save",
    413,
    { ...save, chat: ["a".repeat(51000)] },
    a.token,
  );
  for (const c of list) {
    const result = await call(
      "cases/evaluate",
      200,
      { revision: 0, caseId: c._id, userAnswer: "Practice submission." },
      a.token,
    );
    assert.equal(result.score, 80);
  }
  await call(
    "cases/evaluate",
    409,
    { revision: 0, caseId: list[0]._id, userAnswer: "stale" },
    a.token,
  );
  const stats = await call("analytics/" + a.user.id, 200, null, a.token);
  assert.equal(stats.skills.legalReasoning, 60);
  await call("auth/logout", 200, {}, a.token);
  await call("auth/me", 401, null, a.token);
  const { token } = await call("auth/login", 200, credentials);
  await call(
    "auth/me",
    200,
    { password: credentials.password },
    token,
    "DELETE",
  );
  await call("auth/me", 401, null, token);
  assert.equal(await Progress.countDocuments({ user: a.user.id }), 0);
  process.env.NODE_ENV = "test";
  process.env.MOCK_MAIL = "true";
  process.env.VERIFY_EMAIL = "true";
  const { outbox } = await import("../services/email.js");
  const signup = { ...credentials, email: "verify@example.test" };
  assert.equal((await call("auth/signup", 200, signup)).verify, true);
  async function getCode() {
    for (let i = 0; i < 40 && !outbox.length; i++)
      await new Promise((r) => setTimeout(r, 30));
    return outbox.shift().text.split("#")[1].split("\n")[0];
  }
  const token1 = await getCode();
  await call("auth/complete", 200, {
    token: token1,
    password: signup.password,
  });
  await call("auth/complete", 400, {
    token: token1,
    password: signup.password,
  });
  const verified = await call("auth/login", 200, signup);
  await call("auth/recover", 200, { email: signup.email });
  await call("auth/complete", 200, {
    token: await getCode(),
    password: randomBytes(20).toString("hex"),
  });
  await call("auth/me", 401, null, verified.token);
  for (let i = 0; i < 8; i++) await call("auth/login", 400, {});
  await call("auth/login", 429, {});
});
