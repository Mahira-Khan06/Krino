import { remember } from "../drafts";
import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { coaching } from "../game/coaching";
export const names = [
  "The Missing Diary",
  "The Locked Apartment Confession",
  "The Night of the Glass Staircase",
  "The Vanishing Business Partner",
  "The Cipher Killer",
  "The Monsoon Encore",
  "Paper Moons",
];
const domains = [
  [
    "Criminal Law",
    "criminal",
    "Identity and corroboration",
    "A witness reports a green blazer.",
    "The suspect wore green once.",
    "Several people at the scene wore green.",
    "A shared feature cannot pick out a single person. Ask what would distinguish them.",
    1,
    0,
  ],
  [
    "Contracts",
    "contracts",
    "Separate a promise from an expectation",
    "A venue cancels a booking. What should you inspect first?",
    "The agreed cancellation clause.",
    "The colour of the invitation.",
    "The clause tells you what the parties promised. Compare the notice actually given with that promise before discussing a remedy.",
    0,
  ],
  [
    "Torts",
    "torts",
    "Trace the cause of the injury",
    "A visitor slips next to a broken pipe. What would test whether the leak caused the fall?",
    "The repair invoice total.",
    "Footage showing when the floor became wet.",
    "If the floor became wet after the fall, this leak cannot explain it. Timing is one step in the analysis.",
    1,
  ],
  [
    "Cyber & Data",
    "cyber",
    "Account versus person",
    "A file was downloaded with a shared account. Which finding narrows the source?",
    "A timestamped device record from the same session.",
    "The shared username in a second report.",
    "A repeated username adds little. A matching device narrows the possibilities, though it still may have several users.",
    0,
  ],
  [
    "Corporate & Finance",
    "corporate",
    "Trace authority",
    "A director calls a transfer unauthorised. Which record directly tests approval?",
    "Board minutes identifying the transaction.",
    "A later argument between directors.",
    "Match the amount, date and scope of approval. Then trace the beneficiary separately.",
    0,
    3,
  ],
  [
    "Intellectual Property",
    "ip",
    "Test independent creation",
    "Two posters look alike. Which record helps test independent creation?",
    "Both use a blue background.",
    "Dated drafts showing each design stage.",
    "A draft history can show how the design developed. A shared colour alone tells you very little about copying.",
    1,
  ],
];
export function Library() {
  const [q, set] = useSearchParams(),
    [pick, choose] = useState(null);
  const d = domains.find((x) => x[1] === q.get("domain"));
  const active = d?.[1];
  return (
    <main className="course">
      <small>LAW SCHOOL / SIX DOMAINS</small>
      <h1>Case library</h1>
      <Link to="/precedents">Precedent finder →</Link>
      {!d ? (
        <>
          <p>
            Choose a field for a guided exercise. Criminal law, contracts, IP
            and corporate law also have playable trials.
          </p>
          <div className="domain">
            {domains.map(([name, id, skill]) => (
              <button
                key={id}
                onClick={() => {
                  choose(null);
                  set({ domain: id });
                }}
              >
                <strong>{name}</strong>
                {skill}
                <em>Open lesson →</em>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <button onClick={() => set({})}>‹ All domains</button>
          <section className="folio">
            <small>{d[0]}</small>
            <h2>{d[2]}</h2>
            <p>{d[3]}</p>
            {[0, 1].map((i) => (
              <button key={i} onClick={() => choose(i)}>
                {d[i + 4]}
              </button>
            ))}
            {pick !== null && (
              <p role="status">
                <b>{pick === d[7] ? "Well supported. " : "Look again. "}</b>
                {d[6]}
              </p>
            )}
          </section>
          {names.map(
            (n, i) =>
              (({ 3: "corporate", 5: "contracts", 6: "ip" })[i] ||
                "criminal") === active && (
                <section key={n}>
                  <h3>{n}</h3>
                  <Link to={"/?trial=" + i}>Play investigation</Link> ·{" "}
                  <Link to={"/learn?lesson=" + i}>Learn the skill</Link> ·{" "}
                  <Link to={"/cases?brief=" + encodeURIComponent(n)}>
                    Written practice
                  </Link>
                </section>
              ),
          )}
          <p>
            <Link to="/learn">IRAC workshop →</Link>
          </p>
        </>
      )}
    </main>
  );
}
const prompts = [
  "Issue • What question must you resolve?",
  "Rule • What reasoning standard applies?",
  "Application • Connect a specific fact to the standard.",
  "Conclusion • What is supported and what remains open?",
];
const models = [
  [
    "Can the clothing identify the rival?",
    "An identifying feature must distinguish this person from plausible alternatives.",
    "The footage shows green, but several teams wear it. The camera never shows a clear face.",
    "The footage supports presence of a person in green. It does not establish who took the diary.",
  ],
  [
    "Does the video confirm the admission?",
    "Corroboration must address the disputed event.",
    "The lens covers the lobby, while the admission concerns a particular apartment.",
    "Seek a door record and check the timing before relying on the admission.",
  ],
  [
    "Did the impact cause the first fracture?",
    "A proposed cause must come before its effect.",
    "The fracture was visible before the reported impact.",
    "The fall alone cannot explain the damage. The person responsible is still unknown.",
  ],
  [
    "Did the transfer go to a private account?",
    "Test the named beneficiary against the payment record.",
    "The receipt shows escrow. A separate authorisation covers the same amount.",
    "The initial payment does not establish diversion. Check who received the release.",
  ],
  [
    "Do the two marks identify one writer?",
    "Check whether an alternative writer had access to the detail.",
    "A published photo showed the mark before it appeared again.",
    "Imitation is plausible. Seek a connection that was never published.",
  ],
];
models.push(
  [
    "Was receipt late?",
    "Clause 8 uses stage receipt.",
    "The truck left at 17:35 and reached the stage at 18:10.",
    "The deposit is due back under this agreement.",
  ],
  [
    "Did the viewing inspire the original motif?",
    "Compare the draft with the earliest known access.",
    "The 9 September draft predates the 12 September viewing.",
    "Check later additions separately.",
  ],
);
export function Workshop() {
  const [params, set] = useSearchParams(),
    num = Number(params.get("lesson")),
    i = Number.isInteger(num) && models[num] ? num : 0;
  const [step, change] = useState(0),
    [draft, write] = useState(["", "", "", ""]),
    [show, toggle] = useState(false);
  const { user } = useAuth();
  const [name, idea, example, question, hint] = coaching[i];
  const next = "/cases?brief=" + encodeURIComponent(names[i]);
  const answer = draft
    .map((x, k) => prompts[k].split(" •")[0] + " — " + x)
    .join("\n");
  return (
    <main className="course">
      <small>LAW SCHOOL / LEARN BY DOING</small>
      <h1>Build an IRAC argument</h1>
      <div className="rail">
        {coaching.map(([n], j) => (
          <button
            key={n}
            aria-pressed={i === j}
            onClick={() => {
              set({ lesson: j });
              write(["", "", "", ""]);
              change(0);
              toggle(false);
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <section className="folio">
        <small>{names[i]}</small>
        <h2>{name}</h2>
        <p>{idea}</p>
        <p>{example}</p>
        <strong>{question}</strong>
        <details>
          <summary>Show the reasoning</summary>
          <p>{hint}</p>
        </details>
        <Link to={"/?trial=" + i}>Try this in court →</Link>
      </section>
      <div className="rail">
        {prompts.map((p, j) => (
          <button
            key={p}
            aria-pressed={step === j}
            onClick={() => {
              change(j);
              toggle(false);
            }}
          >
            {draft[j].trim() ? "✓ " : ""}
            {p.split(" •")[0]}
          </button>
        ))}
      </div>
      <label>
        {prompts[step]}
        <textarea
          maxLength={1100}
          placeholder="Write one sentence in your own words…"
          value={draft[step]}
          onChange={(e) =>
            write(draft.map((v, k) => (k === step ? e.target.value : v)))
          }
        />
      </label>
      <button onClick={() => toggle(!show)}>
        {show ? "Hide example" : "Compare with an example"}
      </button>
      {step < 3 && (
        <button
          onClick={() => {
            change(step + 1);
            toggle(false);
          }}
        >
          Next step →
        </button>
      )}
      {show && <p className="feedback">{models[i][step]}</p>}
      {draft.every((x) => x.trim()) && (
        <section className="folio">
          <h2>Your brief</h2>
          <p style={{ whiteSpace: "pre-line" }}>{answer}</p>
          <Link
            to={user ? next : "/login"}
            onClick={() => remember(names[i], answer)}
            state={{ next }}
          >
            {" "}
            {user ? "Review before AI grading" : "Login to submit your brief"} →
          </Link>
        </section>
      )}
      <p>
        Practice with fictional facts. Writing stays in this tab until you
        submit. <Link to="/law-flashcards">Review flashcards</Link>
      </p>
    </main>
  );
}
