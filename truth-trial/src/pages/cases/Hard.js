import React from "react";
import { Link } from "react-router-dom";
import "./CaseCategory.css";

export default function Hard() {

  // ================== TEMP FAKE CASE DATA ==================
  const cases = [
    {
      id: 201,
      title: "The Cipher Killer",
      summary: "A serial killer leaves cryptographic riddles at every crime scene. Solving them may reveal the next target.",
      difficulty: "Hard",
      evidenceCount: 12,
      witnessCount: 4,
      tags: ["Serial Case", "Cryptography", "Psychological Profiling"]
    },
    {
      id: 202,
      title: "The Billionaire Poisoning",
      summary: "A wealthy CEO dies during a board meeting. The poison is rare — found only in a handful of research labs globally.",
      difficulty: "Hard",
      evidenceCount: 15,
      witnessCount: 7,
      tags: ["Corporate Espionage", "Forensics", "Global Investigation"]
    },
    {
      id: 203,
      title: "The Phantom Identity",
      summary: "A person living under a false identity for 14 years disappears overnight. Multiple passports and offshore accounts found.",
      difficulty: "Hard",
      evidenceCount: 14,
      witnessCount: 6,
      tags: ["Identity Fraud", "Cybercrime", "International Case"]
    }
  ];

  return (
    <div className="case-category-container">
      <h1 className="category-title">Hard Cases</h1>
      <p className="category-subtitle">
        High complexity investigations requiring deep analysis, pattern decoding, and advanced reasoning.
      </p>

      <div className="case-grid">
        {cases.map((caseItem) => (
          <Link
            to={`/case/${caseItem.id}`}
            className="case-card"
            key={caseItem.id}
          >
            <h2>{caseItem.title}</h2>
            <p className="summary">{caseItem.summary}</p>

            <div className="case-info">
              <span>🔴 Difficulty: {caseItem.difficulty}</span>
              <span>📁 Evidence: {caseItem.evidenceCount}</span>
              <span>👤 Witnesses: {caseItem.witnessCount}</span>
            </div>

            <div className="tags">
              {caseItem.tags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
