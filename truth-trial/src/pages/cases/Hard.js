import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./CaseCategory.css";

export default function Hard() {
  const [cases, setCases] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/cases/difficulty/hard")
      .then((res) => res.json())
      .then((data) => setCases(data));
  }, []);

  return (
    <div className="case-category-container">
      <h1 className="category-title">Hard Cases</h1>

      <div className="case-grid">
        {cases.map((c) => (
          <Link to={`/case/${c._id}`} className="case-card" key={c._id}>
            <h2>{c.title}</h2>
            <p className="summary">{c.description}</p>

            <div className="case-info">
              <span>🔴 Difficulty: {c.difficulty}</span>
              <span>📁 Evidence: {c.evidence.length}</span>
              <span>👤 Witnesses: {c.witnesses.length}</span>
            </div>

            <div className="tags">
              {c.tags?.map((tag, i) => (
                <span key={i} className="tag">{tag}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
