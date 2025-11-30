import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);

  // ==========================
  // 🔐 PROTECT THIS PAGE
  // ==========================
  useEffect(() => {
    const token = localStorage.getItem("tt_token");

    if (!token) {
      navigate("/login");
    } else {
      setAuthChecked(true);
    }
  }, [navigate]);

  // Prevent flashing UI before redirect check
  if (!authChecked) {
    return (
      <div style={{ color: "white", padding: "40px", textAlign: "center" }}>
        Checking authentication...
      </div>
    );
  }

  // ==========================
  // DASHBOARD CONTENT
  // ==========================

  const recentCases = [
    { title: "The Missing Heirloom", difficulty: "Easy", status: "Completed" },
    { title: "Cyber Vault Breach", difficulty: "Medium", status: "In Progress" },
    { title: "Museum Art Theft", difficulty: "Hard", status: "Locked" }
  ];

  return (
    <div className="dashboard-container">

      {/* Greeting */}
      <h1 className="dash-title">Welcome Back, Detective</h1>
      <p className="dash-subtitle">Your investigation hub awaits.</p>

      {/* Quick Actions */}
      <div className="quick-actions">
        <Link className="action-card" to="/cases">
          <h3>Solve a New Case</h3>
          <p>Pick your difficulty and begin the investigation.</p>
        </Link>

        <Link className="action-card" to="/continue">
          <h3>Continue Investigation</h3>
          <p>Resume where you left off.</p>
        </Link>

        <Link className="action-card" to="/ai-detective">
          <h3>AI Detective</h3>
          <p>Ask questions, analyze evidence, get hints.</p>
        </Link>
      </div>

      {/* Stats */}
      <h2 className="section-title">Your Detective Stats</h2>

      <div className="stats-grid">
        <div className="stat-box">
          <h3>12</h3>
          <p>Cases Solved</p>
        </div>
        <div className="stat-box">
          <h3>78%</h3>
          <p>Accuracy</p>
        </div>
        <div className="stat-box">
          <h3>5 Days</h3>
          <p>Streak</p>
        </div>
      </div>

      {/* Recent Cases */}
      <h2 className="section-title">Recent Cases</h2>

      <div className="recent-cases">
        {recentCases.map((c, i) => (
          <div key={i} className="case-item">
            <h3>{c.title}</h3>
            <p>Difficulty: <span className="tag">{c.difficulty}</span></p>
            <p>Status: <span className="tag">{c.status}</span></p>
          </div>
        ))}
      </div>

    </div>
  );
}
