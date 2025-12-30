import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./CaseList.css";

const API_BASE = "http://localhost:5000/api/cases";

export default function DomainCases() {
  const { domain } = useParams();

  const [cases, setCases] = useState([]);
  const [difficulty, setDifficulty] = useState("easy");

  useEffect(() => {
    async function fetchCases() {
      const res = await fetch(`${API_BASE}/domain/${domain}`);
      const data = await res.json();
      setCases(data);
    }

    fetchCases();
  }, [domain]);

  const filteredCases = cases.filter(
    c => c.difficulty === difficulty
  );

  return (
    <div className="case-category-container">
      <h1 className="category-title">
        {domain.toUpperCase()} CASES
      </h1>

      {/* DIFFICULTY FILTER */}
      <div className="difficulty-filter">
        {["easy", "medium", "hard"].map(level => (
          <button
            key={level}
            className={`filter-btn ${
              difficulty === level ? "active" : ""
            }`}
            onClick={() => setDifficulty(level)}
          >
            {level.toUpperCase()}
          </button>
        ))}
      </div>

      {/* CASE LIST */}
      <div className="case-grid">
        {filteredCases.map(c => (
          <Link
            to={`/cases/view/${c._id}`}
            key={c._id}
            className="case-card"
          >
            <h2>{c.title}</h2>
            <p className="summary">{c.description}</p>

            <div className="case-info">
              <span>⚖ {c.domain}</span>
              <span>🟢 {c.difficulty}</span>
              <span>📁 {c.evidence.length} evidence</span>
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
