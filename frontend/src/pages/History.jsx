import { status } from "../game/progress";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
export default function History() {
  const [course, set] = useState(),
    [error, fail] = useState("");
  const [tries, retry] = useState(0);
  useEffect(() => {
    let live = true;

    fail("");
    api
      .get("/campaign", { auth: true })
      .then((r) => live && set(r.data))
      .catch((e) => live && fail(e.message));
    return () => {
      live = false;
    };
  }, [tries]);
  if (error)
    return (
      <p role="alert">
        {error} <button onClick={() => retry(tries + 1)}>Retry</button>
      </p>
    );
  if (!course) return <p>{error || "Loading case checkpoints…"}</p>;
  return (
    <section className="filelist">
      <h2>Campaign progress</h2>
      {course.docket.map((c, i) => {
        const f = course.checkpoint?.files[i];
        return (
          <div key={c.title}>
            <Link to={"/?trial=" + i}>{c.title}</Link>{" "}
            <span>{status(f, c)}</span>{" "}
            <Link to={"/learn?lesson=" + i}>Workshop</Link>
          </div>
        );
      })}
      <p>
        Play checkpoints are separate from AI grades. Submit a written brief to
        update your skill charts.
      </p>
    </section>
  );
}
