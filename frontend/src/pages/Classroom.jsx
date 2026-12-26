import React, { useState, useEffect } from "react";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";
export default function Classroom() {
  const { user } = useAuth(),
    teacher = ["admin", "instructor"].includes(user.role);
  const [rows, set] = useState(null),
    [msg, say] = useState(""),
    [busy, wait] = useState(false);
  async function load() {
    try {
      set((await api.get("/class", { auth: true })).data);
    } catch (e) {
      say(e.message);
    }
  }
  useEffect(() => {
    load();
  }, []);
  function submit(path, extra = {}) {
    return async (e) => {
      e.preventDefault();
      const f = e.currentTarget,
        v = Object.fromEntries(new FormData(f));
      if (v.deadline) v.deadline = new Date(v.deadline).toISOString();
      if (v.code) v.code = v.code.trim().toLowerCase();
      wait(true);
      say("");
      try {
        await api.post("/class/" + path, { ...v, ...extra }, { auth: true });
        f.reset();
        say("Saved.");
        await load();
      } catch (e) {
        say(e.message);
      } finally {
        wait(false);
      }
    };
  }
  return (
    <main className="course">
      <h1>{teacher ? "Instructor desk" : "My assignments"}</h1>
      {teacher ? (
        <form onSubmit={submit("create")}>
          <h2>Assign a fictional case</h2>
          <label>
            Class and assignment <input required name="title" maxLength="100" />
          </label>
          <textarea
            name="brief"
            aria-label="Case facts and task"
            required
            maxLength="2500"
            placeholder="Give the facts, the rule to apply and the question to answer."
          />
          <label>
            Deadline in your time zone{" "}
            <input name="deadline" required type="datetime-local" />
          </label>
          <button disabled={busy}>Create assignment</button>
        </form>
      ) : (
        <form onSubmit={submit("join")}>
          <label>
            Assignment code{" "}
            <input required name="code" placeholder="16 characters" />
          </label>
          <button disabled={busy}>Join</button>
          <p>
            Your instructor sees your display name and submitted answer. Use
            fictional facts only.
          </p>
        </form>
      )}
      <p role="status">{msg}</p>
      <button onClick={load}>Refresh</button>
      {rows?.length === 0 && <p>No assignments yet.</p>}
      {rows?.map((r) => (
        <section className="folio" key={r._id}>
          <h2>{r.title}</h2>
          <p>Due {new Date(r.deadline).toLocaleString()}</p>
          <p style={{ whiteSpace: "pre-wrap" }}>{r.brief}</p>
          {teacher ? (
            <p>
              Invite code <code>{r.code}</code> · {r.work.length} of{" "}
              {r.students.length} submitted ·{" "}
              {r.work.filter((w) => w.feedback).length} reviewed
            </p>
          ) : (
            !r.work.length &&
            (Date.parse(r.deadline) <= Date.now() ? (
              <p>Closed</p>
            ) : (
              <form onSubmit={submit("submit", { id: r._id })}>
                <textarea
                  required
                  name="answer"
                  aria-label="Your IRAC answer"
                  maxLength="5000"
                  placeholder="Issue, rule, application and conclusion"
                />
                <button disabled={busy}>Submit final answer</button>
              </form>
            ))
          )}
          {r.work.map((w) => (
            <details key={w.student}>
              <summary>
                {teacher ? w.name : "My submission"} ·{" "}
                {w.feedback ? "Reviewed" : "Awaiting feedback"}
              </summary>
              <p>{w.answer}</p>
              {w.feedback && <p>Instructor feedback • {w.feedback}</p>}
              {teacher && (
                <form
                  onSubmit={submit("review", { student: w.student, id: r._id })}
                >
                  <textarea
                    aria-label="Feedback"
                    name="feedback"
                    required
                    maxLength="2000"
                    defaultValue={w.feedback}
                  />
                  <button disabled={busy}>Save feedback</button>
                </form>
              )}
            </details>
          ))}
        </section>
      ))}
    </main>
  );
}
