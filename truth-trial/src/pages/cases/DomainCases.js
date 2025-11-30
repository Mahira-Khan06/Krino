import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import fakeCases from "../../data/fakeCases";
import "./CaseList.css";

export default function DomainCases() {
  const { domain } = useParams();
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(false);

  // 🔒 AUTH GUARD
  useEffect(() => {
    const token = localStorage.getItem("tt_token");
    if (!token) {
      navigate("/login");
    } else {
      setAllowed(true);
    }
  }, [navigate]);

  if (!allowed) {
    return (
      <h2 style={{ color: "white", padding: "40px", textAlign: "center" }}>
        Checking authentication...
      </h2>
    );
  }

  const cases = fakeCases[domain] || [];

  return (
    <div className="case-list-page">

      <h1 className="case-list-title">
        {domain.replace(/^[a-z]/, (m) => m.toUpperCase())} Law Cases
      </h1>

      {cases.length === 0 && (
        <p className="empty-text">No cases added yet for this category.</p>
      )}

      <div className="case-list-container">
        {cases.map((c) => (
          <Link
            key={c.id}
            to={`/cases/${domain}/${c.id}`}
            className="case-card"
          >
            <div className="case-card-title">{c.title}</div>
            <div className="case-card-meta">
              Difficulty: <span>{c.difficulty}</span>
            </div>
            <p className="case-card-facts">{c.facts.slice(0, 120)}...</p>
          </Link>
        ))}
      </div>

    </div>
  );
}
