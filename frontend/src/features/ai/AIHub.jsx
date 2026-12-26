import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import "./AIHub.css";

const tools = [
  [
    "forensic",
    "Check evidence",
    "Find a conflict",
    "M4 4h15v8M4 4v19h8M8 9h7M8 13h3 M21 19a5 5 0 1 1-10 0 5 5 0 1 1 10 0M20 23l5 5",
  ],
  [
    "counterfactual",
    "Change one fact",
    "Compare outcomes",
    "M5 26v-5q0-6 6-6h4q7 0 7-7V4m-5 5 5-5 5 5M5 26V4M1 8l4-4 4 4",
  ],
  [
    "summarizer",
    "Summarize",
    "Get the key points",
    "M5 3h13l6 6v18H5zM18 3v7h6M10 14h9M10 18h9M10 22h5",
  ],
  [
    "timeline",
    "Build a timeline",
    "Spot time gaps",
    "M6 4h6v6H6zM6 20h6v6H6zM9 10v10M17 6h9M17 10h5M17 22h9M17 26h5",
  ],
];
const formats = { bullet: "Key facts", irac: "IRAC", court: "Court note" };
const facts =
  "At 15:10, Mira left her diary on a desk. A witness says the hall was empty from 15:20 to 15:40. At 15:32, the hall camera shows a green blazer. The face is blurred. At 16:00, Mira noticed the diary was missing.";
const samples = {
  forensic: {
    evidenceText:
      "Witness — The hall was empty from 15:20 to 15:40.\nCamera — Someone passed at 15:32. Their face was blurred.",
  },
  counterfactual: {
    originalFacts: facts,
    changedFact: "The camera clearly shows Taylor’s face.",
  },
  summarizer: { text: facts, style: "bullet" },
  timeline: {
    events: [
      { time: "15:10", text: "Diary seen on the desk" },
      { time: "16:00", text: "Diary reported missing" },
    ],
  },
};
const labels = {
  evidenceText: ["What do the two sources say?", 6000],
  originalFacts: ["What happened?", 4000],
  changedFact: ["Change one detail", 1200],
  text: ["Paste a fictional report", 9000],
};
const output = {
  reliability: "Can we trust the source?",
  relevance: "Why it matters",
  contradictions: "Conflicts",
  probative: "What it supports",
  legalInsight: "Next step",
  intent: "Intent",
  liability: "Responsibility",
  outcome: "Possible outcome",
  insight: "What changed",
  analysis: "Timeline findings",
  tip: "Next step",
};
function Icon({ path }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 30 30"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
function Switch({ options, value, choose }) {
  return (
    <div className="kit-switch">
      {Object.entries(options).map(([k, label]) => (
        <button
          key={k}
          type="button"
          aria-pressed={value === k}
          onClick={() => choose(k)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
export default function AIHub() {
  const [params, set] = useSearchParams();
  const active = tools.find((t) => t[0] === params.get("tool")) || tools[0];
  const [key, title] = active;
  const custom = params.get("mode") === "own";
  const [drafts, save] = useState(samples);
  return (
    <main className="kit">
      <h1>Investigation tools</h1>
      <nav aria-label="Choose a tool">
        {tools.map(([id, name, desc, path]) => (
          <button
            key={id}
            aria-pressed={id === key}
            onClick={() =>
              set({ tool: id, ...(custom ? { mode: "own" } : {}) })
            }
          >
            <Icon path={path} />
            <span>
              {name}
              <small>{desc}</small>
            </span>
          </button>
        ))}
      </nav>
      <section>
        <div className="kit-top">
          <strong>{custom ? title : "The Missing Diary"}</strong>
          <Switch
            value={custom ? "own" : "demo"}
            options={{ demo: "Try example", own: "Use my facts" }}
            choose={(mode) => set({ tool: key, mode })}
          />
        </div>
        {custom ? (
          <Editor
            key={key}
            id={key}
            data={drafts[key]}
            save={(v) => save({ ...drafts, [key]: v })}
          />
        ) : (
          <Example key={key} id={key} />
        )}
      </section>
    </main>
  );
}
function Note({ title, children }) {
  return (
    <div className="kit-note" role="status">
      <b>{title}</b> {children}
    </div>
  );
}
function Example({ id }) {
  const [shown, reveal] = useState(false),
    [clear, change] = useState("blur"),
    [format, select] = useState("bullet");
  if (id === "timeline")
    return <Timeline demo events={samples.timeline.events} />;
  if (id === "summarizer")
    return (
      <div className="kit-pair">
        <article>
          <small>Incident report</small>
          <p>{facts}</p>
        </article>
        <article>
          <Switch options={formats} value={format} choose={select} />
          <div aria-live="polite">
            {format === "bullet" ? (
              <ul>
                <li>Diary last seen at 15:10.</li>
                <li>Camera contradicts the empty hall claim.</li>
                <li>Identity still unknown.</li>
              </ul>
            ) : format === "court" ? (
              <p>
                The footage challenges the witness’s account of an empty hall.
                It does not show who took the diary.
              </p>
            ) : (
              <dl>
                {[
                  ["Issue", "Can we identify the person?"],
                  [
                    "Rule",
                    "Test identification against what the camera captured.",
                  ],
                  [
                    "Application",
                    "The blazer is visible. The face is blurred.",
                  ],
                  ["Conclusion", "Identity remains open."],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </article>
      </div>
    );
  const compare = id === "forensic";
  return (
    <>
      <h2>
        {compare
          ? "Does the footage match the witness?"
          : "What if the camera caught a face?"}
      </h2>
      <div className="kit-pair">
        <article>
          {compare ? (
            <>
              <small>Witness statement</small>
              <blockquote>
                “The hall was empty from{" "}
                <mark className={shown ? "found" : ""}>15:20 to 15:40</mark>.”
              </blockquote>
            </>
          ) : (
            <>
              <small>Choose the camera quality</small>
              <Switch
                options={{ blur: "Blurred", clear: "Clear" }}
                value={clear}
                choose={change}
              />
              <p>
                {clear === "blur"
                  ? "Only a green blazer is visible."
                  : "Taylor’s face is visible."}
              </p>
            </>
          )}
        </article>
        <div className="kit-film">
          <div
            className={"kit-person " + (clear === "blur" ? "obscure" : "")}
          />
          <span>CAM 03 • HALL</span>
          <time className={shown ? "found" : ""}>15:32</time>
          <div>{clear === "blur" ? "Unknown person" : "Taylor"}</div>
        </div>
      </div>
      {compare ? (
        <>
          <button className="kit-go" onClick={() => reveal(!shown)}>
            {shown ? "Hide conflict" : "Highlight the conflict"}
          </button>
          {shown && (
            <Note title="The hall was occupied.">
              15:32 falls inside the witness’s time window. Check that both
              clocks agree before drawing conclusions.
            </Note>
          )}
        </>
      ) : (
        <Note
          title={
            clear === "blur" ? "Identity uncertain." : "Presence supported."
          }
        >
          {clear === "blur"
            ? "Several students wear green. Who else had access?"
            : "Taylor passed the door. The camera still doesn’t show who took the diary."}
        </Note>
      )}
    </>
  );
}
function Timeline({ events, save, demo = false }) {
  const [local, set] = useState(events),
    [time, t] = useState(""),
    [text, x] = useState("");
  const list = demo ? local : events,
    update = demo ? set : save;
  const minutes = (s) => +s.slice(0, 2) * 60 + +s.slice(3);
  const add = (e) =>
    update([...list, e].sort((a, b) => a.time.localeCompare(b.time)));
  return (
    <>
      <h2>
        {demo
          ? "Where does the camera sighting fit?"
          : "Add events from one day"}
      </h2>
      <div className="kit-line">
        {list.map((e, j) => (
          <React.Fragment key={j}>
            {j > 0 && (
              <small>
                {minutes(e.time) - minutes(list[j - 1].time)} min gap
              </small>
            )}
            <div>
              <time>{e.time}</time>
              {e.text}
              {!demo && (
                <button
                  type="button"
                  aria-label={"Remove " + e.text}
                  onClick={() => update(list.filter((_, k) => k !== j))}
                >
                  Remove
                </button>
              )}
            </div>
          </React.Fragment>
        ))}
      </div>
      {demo ? (
        <>
          {list.length === 2 ? (
            <button
              className="kit-go"
              onClick={() =>
                add({ time: "15:32", text: "Green blazer passes the door" })
              }
            >
              Insert 15:32 footage
            </button>
          ) : (
            <>
              <Note title="Two gaps remain.">
                The camera places someone in the hall, but neither gap tells us
                when the diary disappeared.
              </Note>
              <button onClick={() => set(events)}>Reset example</button>
            </>
          )}
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (time && text.trim() && list.length < 25) {
              add({ time, text: text.trim() });
              t("");
              x("");
            }
          }}
        >
          <input
            aria-label="Event time"
            required
            type="time"
            value={time}
            onChange={(e) => t(e.target.value)}
          />
          <input
            required
            aria-label="Event"
            placeholder="What happened?"
            maxLength={300}
            value={text}
            onChange={(e) => x(e.target.value)}
          />
          <button disabled={list.length >= 25 || !text.trim() || !time}>
            Add
          </button>
        </form>
      )}
    </>
  );
}
function Editor({ id, data, save }) {
  const { isLoggedIn } = useAuth();
  const [busy, working] = useState(false),
    [result, show] = useState(null),
    [error, fail] = useState("");
  function edit(v) {
    save(v);
    show(null);
    fail("");
  }
  async function run() {
    working(true);
    fail("");
    show(null);
    try {
      show(
        (await api.post("/ai/tools", { tool: id, ...data }, { auth: true }))
          .data,
      );
    } catch (e) {
      fail(e.message);
    } finally {
      working(false);
    }
  }
  const valid =
    id === "timeline"
      ? data.events.length >= 2
      : Object.values(data).every((v) => v.trim());
  return (
    <>
      <fieldset disabled={busy}>
        <button
          onClick={() =>
            edit(
              id === "timeline"
                ? { events: [] }
                : Object.fromEntries(
                    Object.keys(data).map((k) => [
                      k,
                      k === "style" ? data.style : "",
                    ]),
                  ),
            )
          }
        >
          Clear
        </button>{" "}
        <button onClick={() => edit(samples[id])}>Load sample</button>
        {id === "timeline" ? (
          <Timeline events={data.events} save={(events) => edit({ events })} />
        ) : (
          Object.keys(data).map((k) =>
            k === "style" ? (
              <Switch
                key={k}
                options={formats}
                value={data.style}
                choose={(style) => edit({ ...data, style })}
              />
            ) : (
              <label key={k}>
                {labels[k][0]}
                <textarea
                  rows={k === "changedFact" ? 2 : 4}
                  value={data[k]}
                  maxLength={labels[k][1]}
                  onChange={(e) => edit({ ...data, [k]: e.target.value })}
                />
              </label>
            ),
          )
        )}
      </fieldset>
      <p className="kit-info">
        Use fictional details only. AI requests go to OpenAI and can contain
        errors.
      </p>
      {isLoggedIn ? (
        <button className="kit-go" disabled={!valid || busy} onClick={run}>
          {busy
            ? "Working…"
            : id === "timeline" && !valid
              ? "Add at least two events"
              : "Analyze with AI"}
        </button>
      ) : (
        <Link
          className="kit-go"
          to="/login"
          state={{ next: "/ai?tool=" + id + "&mode=own" }}
        >
          Log in for AI analysis
        </Link>
      )}
      {error && <p role="alert">{error}</p>}
      {result && (
        <div aria-live="polite">
          {id === "summarizer" ? (
            <Note title={result.title}>
              <ul>
                {result.content.map((s, j) => (
                  <li key={j}>{s}</li>
                ))}
              </ul>
            </Note>
          ) : (
            Object.entries(result).map(([k, v]) => (
              <Note key={k} title={output[k]}>
                {v}
              </Note>
            ))
          )}
        </div>
      )}
    </>
  );
}
