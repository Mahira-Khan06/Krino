import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./CaseCategory.css"; // ✅ IMPORTANT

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

      {/* ✅ DIFFICULTY TABS */}
      <div className="difficulty-tabs">
        {["easy", "medium", "hard"].map(level => (
          <button
            key={level}
            className={`diff-btn ${difficulty === level ? "active" : ""}`}
            onClick={() => setDifficulty(level)}
          >
            {level.toUpperCase()}
          </button>
        ))}
      </div>

      {/* CASE GRID */}
      <div className="case-grid">
        {filteredCases.map(c => (
          <Link
            to={`/cases/view/${c._id}`}
            key={c._id}
            className="case-card"
          >
            <h2>{c.title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
