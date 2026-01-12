import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  // 🔐 Protect route
  useEffect(() => {
    const token = localStorage.getItem("tt_token");
    if (!token) navigate("/login");
  }, [navigate]);

  // ⚠️ TEMP DATA (replace later with backend)
  const stats = {
    casesAttempted: 6,
    acceptedVerdicts: 3,
    flashcardsOpened: 42,
    actsLearned: 12,
    aiToolsUsed: 5
  };

  return (
    <div className="dashboard-container">
      {/* HEADER */}
      <div className="dashboard-header">
        <h1>Welcome back</h1>
        <p>Your legal learning overview</p>
      </div>

      {/* STATS GRID */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{stats.casesAttempted}</h3>
          <p>Cases Attempted</p>
        </div>

        <div className="stat-card">
          <h3>{stats.acceptedVerdicts}</h3>
          <p>Verdicts Accepted</p>
        </div>

        <div className="stat-card">
          <h3>{stats.flashcardsOpened}</h3>
          <p>Flashcards Viewed</p>
        </div>

        <div className="stat-card">
          <h3>{stats.actsLearned}</h3>
          <p>Acts / Laws Learned</p>
        </div>

        <div className="stat-card">
          <h3>{stats.aiToolsUsed}</h3>
          <p>AI Tools Used</p>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="dashboard-actions">
        <div className="action-card">
          <h2>Review Knowledge</h2>
          <p>Revisit flashcards and legal principles you’ve studied.</p>
          <button onClick={() => navigate("/flashcards")}>
            Review Flashcards
          </button>
        </div>

        <div className="action-card">
          <h2> Test Yourself</h2>
          <p>Apply concepts through cases and legal reasoning tools.</p>
          <button onClick={() => navigate("/cases/criminal")}>
            Practice Cases
          </button>
        </div>

        <div className="action-card">
          <h2> Sharpen Skills</h2>
          <p>Use AI-powered tools to improve reasoning.</p>
          <button onClick={() => navigate("/ai")}>
            Open AI Tools
          </button>
        </div>
      </div>

      {/* INSIGHT */}
      <div className="dashboard-insight">
        <h3>Legal Insight</h3>
        <p>
          Strong arguments focus on <strong>consistency, intent, and
          evidentiary gaps</strong> — not emotion.
        </p>
      </div>
    </div>
  );
}
