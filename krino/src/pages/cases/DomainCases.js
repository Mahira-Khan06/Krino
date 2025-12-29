import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./CaseList.css";

export default function DomainCases() {
  const { domain } = useParams();
  const [cases, setCases] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/cases/domain/${domain}`)
      .then((res) => res.json())
      .then((data) => setCases(data));
  }, [domain]);

  return (
    <div className="case-list-page">
      <h1 className="case-list-title">
        {domain.toUpperCase()} Law Cases
      </h1>

      <div className="case-list-container">
        {cases.map((c) => (
          <Link key={c._id} to={`/case/${c._id}`} className="case-card">
            <h2 className="case-card-title">{c.title}</h2>
            <p className="case-card-meta">Difficulty: {c.difficulty}</p>
            <p className="case-card-facts">{c.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
