import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./CaseLibrary.css";
import { api } from "../api/client";
import CaseCard from "../components/CaseCard";

const DOMAINS = ["criminal", "contracts", "torts", "cyber", "corporate", "ip"];
const DIFFICULTIES = ["all", "easy", "medium", "hard"];

export default function CaseLibrary() {
  const [searchParams, setSearchParams] = useSearchParams();
  const domain = searchParams.get("domain") || "all";
  const difficulty = searchParams.get("difficulty") || "all";

  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    api
      .get("/cases")
      .then((res) => {
        if (!cancelled) setCases(res.data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Failed to load cases");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const setDomain = (d) => {
    const next = new URLSearchParams(searchParams);
    if (d === "all") next.delete("domain");
    else next.set("domain", d);
    setSearchParams(next);
  };

  const setDifficulty = (d) => {
    const next = new URLSearchParams(searchParams);
    if (d === "all") next.delete("difficulty");
    else next.set("difficulty", d);
    setSearchParams(next);
  };

  const filtered = cases.filter((c) => {
    if (domain !== "all" && c.domain !== domain) return false;
    if (difficulty !== "all" && c.difficulty !== difficulty) return false;
    return true;
  });

  return (
    <div className="case-category-container">
      <h1 className="category-title">
        {domain === "all" ? "Case Library" : `${domain.toUpperCase()} Cases`}
      </h1>

      <div className="domain-tabs">
        {[
          "all",
          ...DOMAINS.filter((d) => cases.some((c) => c.domain === d)),
        ].map((d) => (
          <button
            key={d}
            className={`domain-chip ${domain === d ? "active" : ""}`}
            onClick={() => setDomain(d)}
          >
            {d === "ip" ? "IP" : d}
          </button>
        ))}
      </div>

      <div className="difficulty-tabs">
        {DIFFICULTIES.map((level) => (
          <button
            key={level}
            className={`diff-btn ${difficulty === level ? "active" : ""}`}
            onClick={() => setDifficulty(level)}
          >
            {level.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="case-grid">
        {loading && <p className="empty-text">Loading cases…</p>}
        {!loading && error && (
          <p className="error-text">
            {error}{" "}
            <button onClick={() => window.location.reload()}>Retry</button>
          </p>
        )}
        {!loading && !error && filtered.length === 0 && (
          <p className="empty-text">No cases match these filters yet.</p>
        )}
        {!loading &&
          !error &&
          filtered.map((c) => <CaseCard key={c._id} c={c} />)}
      </div>
    </div>
  );
}
