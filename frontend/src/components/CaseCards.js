import React from "react";
import { Link } from "react-router-dom";

const DIFFICULTY_DOT = { easy: "🟢", medium: "🟠", hard: "🔴" };

export default function CaseCard({ c }) {
  return (
    <Link to={`/cases/${c._id}`} className="case-card">
      <h3>{c.title}</h3>
      <span className="case-card-diff">
        {DIFFICULTY_DOT[c.difficulty] || ""} {c.difficulty}
      </span>
    </Link>
  );
}
