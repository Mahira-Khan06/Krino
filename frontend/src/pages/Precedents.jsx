import React, { useEffect, useState } from "react";
import "./Precedents.css";
import { api } from "../api/client";

const DOMAINS = [
  ["all", "All Domains"],
  ["criminal", "Criminal"],
  ["contracts", "Contracts"],
  ["torts", "Torts"],
  ["corporate", "Corporate"],
  ["cyber", "Cyber Law"],
  ["ip", "Intellectual Property"],
];

export default function Precedents() {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("all");
  const [precedents, setPrecedents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);

  const loadByDomain = (d) => {
    setLoading(true);
    setUnavailable(false);
    api
      .get(`/precedents${d !== "all" ? `?domain=${d}` : ""}`)
      .then((res) => setPrecedents(res.data || []))
      .catch(() => setUnavailable(true))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadByDomain(domain);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [domain]);

  const handleSearch = () => {
    if (!query.trim()) return loadByDomain(domain);
    setLoading(true);
    setUnavailable(false);
    api
      .get(`/precedents/search?q=${encodeURIComponent(query)}`)
      .then((res) => setPrecedents(res.data || []))
      .catch(() => setUnavailable(true))
      .finally(() => setLoading(false));
  };

  return (
    <div className="prec-page">
      <h1 className="prec-title">Legal Precedent Finder</h1>
      <p className="prec-subtitle">
        Search landmark judgments and related past cases to strengthen your legal analysis.
      </p>

      <div className="prec-search-box">
        <input
          className="prec-input"
          placeholder="Search by keyword, issue, statute…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button className="prec-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      <div className="prec-filters">
        <select
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="prec-select"
        >
          {DOMAINS.map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      <div className="prec-results">
        {loading && <p className="loading-text">Searching…</p>}

        {!loading && unavailable && (
          <p className="empty-text">
            Precedent search isn't wired up on the backend yet — this page is ready
            to go the moment that route exists.
          </p>
        )}

        {!loading && !unavailable && precedents.length === 0 && (
          <p className="empty-text">No matching precedents found.</p>
        )}

        {!loading &&
          !unavailable &&
          precedents.map((p) => (
            <div key={p._id} className="prec-card">
              <h3 className="prec-case-title">{p.caseName}</h3>
              <p className="prec-meta">
                <strong>Court:</strong> {p.court} &nbsp;|&nbsp;
                <strong>Year:</strong> {p.year}
              </p>
              <p className="prec-summary">{p.summary}</p>
              <div className="prec-tags">
                {(p.tags || []).map((t, idx) => (
                  <span key={idx} className="prec-tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
