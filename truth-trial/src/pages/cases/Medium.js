import React from "react";
import { Link } from "react-router-dom";
import "./CaseCategory.css";

export default function Medium() {

  // ================== TEMP FAKE CASE DATA ==================
  const cases = [
    {
      id: 101,
      title: "The Vanishing Business Partner",
      summary: "A startup co-founder disappears right before a major funding round. Money trails don't add up.",
      difficulty: "Medium",
      evidenceCount: 6,
      witnessCount: 3,
      tags: ["Corporate", "Financial Mystery", "Fraud"]
    },
    {
      id: 102,
      title: "Hospital Power Outage Incident",
      summary: "A hospital ICU loses power for 4 minutes. One patient dies. Accident or internal sabotage?",
      difficulty: "Medium",
      evidenceCount: 7,
      witnessCount: 4,
      tags: ["Medical", "Sabotage", "High Stakes"]
    },
    {
      id: 103,
      title: "The Art Dealer's Secret Sale",
      summary: "A rare painting is sold in a private auction, but the original owner claims it was stolen.",
      difficulty: "Medium",
      evidenceCount: 5,
      witnessCount: 5,
      tags: ["Art Theft", "Auction", "Forgery"]
    }
  ];

  return (
    <div className="case-category-container">
      <h1 className="category-title">Medium Cases</h1>
      <p className="category-subtitle">
        More advanced cases requiring layered reasoning and evidence connection.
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
              <span>🟠 Difficulty: {caseItem.difficulty}</span>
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
