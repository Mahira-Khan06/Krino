import React from "react";
import { Link } from "react-router-dom";
import "./AIHub.css";

export default function AIHub() {
  return (
    <div className="aihub-container">

      <h1 className="aihub-title">AI Tools Hub</h1>
      <p className="aihub-subtitle">
        All advanced AI features of KRINO – everything in one place.
      </p>

      <div className="aihub-grid">

        <Link to="/ai/forensic" className="aihub-card">
          <h2>🔍 Forensic Reasoner</h2>
          <p>Analyze evidence for contradictions, weight & clarity.</p>
        </Link>

        <Link to="/ai/counterfactual" className="aihub-card">
          <h2>🔄 Counterfactual Generator</h2>
          <p>Explore alternate outcomes by modifying facts.</p>
        </Link>

        <Link to="/ai/summarizer" className="aihub-card">
          <h2>📝 Auto-Summarizer</h2>
          <p>Convert documents into concise summaries & explanations.</p>
        </Link>

        <Link to="/ai/timeline" className="aihub-card">
          <h2>🕒 Evidence Timeline Builder</h2>
          <p>Build chronological event sequences for case clarity.</p>
        </Link>

      </div>
    </div>
  );
}
