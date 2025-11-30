import React, { useState, useEffect } from "react";
import "./Precedents.css";

export default function Precedents() {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("all");
  const [precedents, setPrecedents] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load fake precedents (later replaced by backend)
  useEffect(() => {
    fetch("http://localhost:5000/api/precedents?domain=" + domain)
      .then((res) => res.json())
      .then((data) => setPrecedents(data))
      .catch(() => setPrecedents([]));
  }, [domain]);

  const handleSearch = () => {
    setLoading(true);
    fetch(`http://localhost:5000/api/precedents/search?q=${query}`)
      .then((res) => res.json())
      .then((data) => {
        setPrecedents(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  return (
    <div className="prec-page">

      <h1 className="prec-title">Legal Precedent Finder</h1>
      <p className="prec-subtitle">
        Search landmark judgments and related past cases to strengthen your legal analysis.
      </p>

      {/* SEARCH BAR */}
      <div className="prec-search-box">
        <input
          className="prec-input"
          placeholder="Search by keyword, issue, statute..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="prec-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* FILTERS */}
      <div className="prec-filters">
        <select
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="prec-select"
        >
          <option value="all">All Domains</option>
          <option value="criminal">Criminal</option>
          <option value="contracts">Contracts</option>
          <option value="torts">Torts</option>
          <option value="corporate">Corporate</option>
          <option value="cyber">Cyber Law</option>
          <option value="ip">Intellectual Property</option>
        </select>
      </div>

      {/* RESULTS */}
      <div className="prec-results">
        {loading && <p className="loading-text">Searching cases...</p>}

        {!loading && precedents.length === 0 && (
          <p className="empty-text">No matching precedents found.</p>
        )}

        {precedents.map((p) => (
          <div key={p._id} className="prec-card">
            <h3 className="prec-case-title">{p.caseName}</h3>
            <p className="prec-meta">
              <strong>Court:</strong> {p.court} &nbsp; | &nbsp;
              <strong>Year:</strong> {p.year}
            </p>
            <p className="prec-summary">{p.summary}</p>

            <div className="prec-tags">
              {p.tags.map((t, idx) => (
                <span key={idx} className="prec-tag">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
