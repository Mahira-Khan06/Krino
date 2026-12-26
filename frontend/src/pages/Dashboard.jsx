import History from "./History";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  const [tries, retry] = useState(0),
    [failure, failLoad] = useState("");
  useEffect(() => {
    let live = true;
    failLoad("");

    if (!user?.id) return;
    setLoading(true);
    api
      .get(`/analytics/${user.id}`, { auth: true })
      .then((res) => live && setAnalytics(res.data))
      .catch((e) => live && failLoad(e.message))
      .finally(() => live && setLoading(false));
    return () => {
      live = false;
    };
  }, [user, tries]);

  const skills = analytics?.skills;
  const hasStats = skills && Object.values(skills).some((v) => v != null);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}</h1>
        <p>Your legal learning overview</p>
      </div>

      {loading && <p className="stats-empty">Loading your stats…</p>}

      {!loading && hasStats && (
        <div className="dashboard-stats">
          {Object.entries(skills).map(([key, value]) => (
            <div className="stat-card" key={key}>
              <h3>{value ?? "—"}</h3>
              <p>{key.replace(/([A-Z])/g, " $1")}</p>
            </div>
          ))}
        </div>
      )}

      {failure && (
        <p role="alert">
          Grades unavailable. {failure}{" "}
          <button onClick={() => retry(tries + 1)}>Retry</button>
        </p>
      )}
      {!loading && !failure && !hasStats && (
        <p className="stats-empty">
          No written grades yet. Submit an IRAC brief for AI feedback.
        </p>
      )}

      <div className="course">
        <button onClick={() => navigate("/classroom")}>Classroom</button>{" "}
        <button onClick={() => navigate("/precedents")}>
          Precedent finder
        </button>
      </div>
      <History />
      <div className="dashboard-actions">
        <div className="action-card">
          <h2>Review Knowledge</h2>
          <p>Revisit flashcards and legal principles you've studied.</p>
          <button onClick={() => navigate("/law-flashcards")}>
            Review Flashcards
          </button>
        </div>

        <div className="action-card">
          <h2>Test Yourself</h2>
          <p>Apply concepts through cases and legal reasoning tools.</p>
          <button onClick={() => navigate("/library")}>Practice Cases</button>
        </div>

        <div className="action-card">
          <h2>Sharpen Skills</h2>
          <p>Use AI-powered tools to improve reasoning.</p>
          <button onClick={() => navigate("/ai")}>Open AI Tools</button>
        </div>
      </div>

      <div className="dashboard-insight">
        <h3>Legal Insight</h3>
        <p>
          Strong arguments focus on{" "}
          <strong>consistency, intent, and evidentiary gaps</strong> — not
          emotion.
        </p>
      </div>
    </div>
  );
}
