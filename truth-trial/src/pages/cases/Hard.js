import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CaseCategory.css";

export default function Hard() {
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(false);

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

  const cases = [
    {
      id: 201,
      title: "The Cipher Killer",
      summary: "A serial killer leaves encrypted riddles predicting future crimes.",
      difficulty: "Hard",
      evidenceCount: 12,
      witnessCount: 4,
      tags: ["Cryptography", "Serial Case", "Profiling"]
    },
    {
      id: 202,
      title: "The Billionaire Poisoning",
      summary: "A CEO dies in a board meeting — poison only available in restricted labs.",
      difficulty: "Hard",
      evidenceCount: 15,
      witnessCount: 7,
      tags: ["Forensics", "Espionage", "Corporate"]
    },
    {
      id: 203,
      title: "The Phantom Identity",
      summary: "A person living under a false identity disappears overnight.",
      difficulty: "Hard",
      evidenceCount: 14,
      witnessCount: 6,
      tags: ["Identity Fraud", "Cybercrime", "International"]
    }
  ];

  return (
    <div className="case-category-container">
      <h1 className="category-title">Hard Cases</h1>
      <p className="category-subtitle">
        High complexity investigations requiring decoding, deep reasoning, and cross-domain thinking.
      </p>

      <div className="case-grid">
        {cases.map((caseItem) => (
          <Link key={caseItem.id} to={`/case/${caseItem.id}`} className="case-card">
            <h2>{caseItem.title}</h2>
            <p className="summary">{caseItem.summary}</p>

            <div className="case-info">
              <span>🔴 Difficulty: {caseItem.difficulty}</span>
              <span>📁 Evidence: {caseItem.evidenceCount}</span>
              <span>👤 Witnesses: {caseItem.witnessCount}</span>
            </div>

            <div className="tags">
              {caseItem.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
