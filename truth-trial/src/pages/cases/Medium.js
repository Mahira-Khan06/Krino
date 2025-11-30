import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CaseCategory.css";

export default function Medium() {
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
      id: 101,
      title: "The Vanishing Business Partner",
      summary: "A startup co-founder disappears right before a funding round.",
      difficulty: "Medium",
      evidenceCount: 6,
      witnessCount: 3,
      tags: ["Corporate", "Financial Mystery", "Fraud"]
    },
    {
      id: 102,
      title: "Hospital Power Outage Incident",
      summary: "A hospital ICU loses power for 4 mins. One patient dies. Accident or sabotage?",
      difficulty: "Medium",
      evidenceCount: 7,
      witnessCount: 4,
      tags: ["Medical", "Sabotage", "High Stakes"]
    },
    {
      id: 103,
      title: "The Art Dealer's Secret Sale",
      summary: "A rare painting sold privately — original owner claims theft.",
      difficulty: "Medium",
      evidenceCount: 5,
      witnessCount: 5,
      tags: ["Art Theft", "Auction", "Forgery"]
    }
  ];

  return (
    <div className="case-category-container">
      <h1 className="category-title">Medium Cases</h1>
      <p className="category-subtitle">Cases requiring layered reasoning and evidence connection.</p>

      <div className="case-grid">
        {cases.map((caseItem) => (
          <Link key={caseItem.id} to={`/case/${caseItem.id}`} className="case-card">
            <h2>{caseItem.title}</h2>
            <p className="summary">{caseItem.summary}</p>

            <div className="case-info">
              <span>🟠 Difficulty: {caseItem.difficulty}</span>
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
