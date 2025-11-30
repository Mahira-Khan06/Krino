import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CaseCategory.css";

export default function Easy() {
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
      id: 1,
      title: "The Missing Diary",
      summary: "A student's diary goes missing before a school event, containing sensitive secrets.",
      difficulty: "Easy",
      evidenceCount: 3,
      witnessCount: 2,
      tags: ["School", "Theft", "Light Mystery"]
    },
    {
      id: 2,
      title: "The Broken Window",
      summary: "A shop window is found shattered early in the morning. Was it an accident or intentional?",
      difficulty: "Easy",
      evidenceCount: 2,
      witnessCount: 1,
      tags: ["Neighborhood", "Suspicious Activity"]
    },
    {
      id: 3,
      title: "Library Missing Book Case",
      summary: "A rare book goes missing from a local library's restricted section.",
      difficulty: "Easy",
      evidenceCount: 4,
      witnessCount: 3,
      tags: ["Library", "Theft", "Beginner Mystery"]
    }
  ];

  return (
    <div className="case-category-container">
      <h1 className="category-title">Easy Cases</h1>
      <p className="category-subtitle">Beginner-friendly cases to warm up your detective skills.</p>

      <div className="case-grid">
        {cases.map((caseItem) => (
          <Link key={caseItem.id} to={`/case/${caseItem.id}`} className="case-card">
            <h2>{caseItem.title}</h2>
            <p className="summary">{caseItem.summary}</p>

            <div className="case-info">
              <span>🟢 Difficulty: {caseItem.difficulty}</span>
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
