import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./LearningPaths.css";

export default function LearningPaths() {
  const navigate = useNavigate();

  // 🔐 PROTECT THIS PAGE
  useEffect(() => {
    const token = localStorage.getItem("tt_token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="lp-container">
      <h1 className="lp-title">Learning Paths & Legal Skill Hub</h1>
      <p className="lp-subtitle">
        Master legal reasoning, build your fundamentals, and practice real-world case skills.
      </p>

      <div className="lp-grid">

        {/* =========================
            AI TOOLS
        ========================= */}
        <div className="lp-card">
          <h2>⚖️ AI Tools</h2>
          <p>
            Strengthen your reasoning with advanced AI-powered legal tools.
          </p>

          <ul className="lp-list">
            <li>• Forensic Legal Reasoner</li>
            <li>• Evidence Summarizer</li>
            <li>• Socratic Questioning Mode</li>
            <li>• Counterfactual Scenario Generator</li>
          </ul>

          {/* MAIN AI HUB */}
          <Link to="/ai" className="lp-btn">
            Open Tools
          </Link>
        </div>

        {/* =========================
            FLASHCARDS
        ========================= */}
        <div className="lp-card">
          <h2>📚 Flashcards</h2>
          <p>
            Quick legal flashcards for fast revision and concept mastery.
          </p>

          <ul className="lp-list">
            <li>• IRAC Basics</li>
            <li>• Criminal Law</li>
            <li>• Evidence Law</li>
            <li>• Contract Law</li>
            <li>• Torts</li>
          </ul>

          {/* SAFE PLACEHOLDER ROUTE */}
          <Link to="/flashcards" className="lp-btn">
            Start Flashcards
          </Link>
        </div>

        {/* =========================
            CASE BRIEFS
        ========================= */}
        <div className="lp-card">
          <h2>📄 Case Briefs</h2>
          <p>
            Read simplified case briefs using the IRAC framework.
          </p>

          <ul className="lp-list">
            <li>• Real Judgments Simplified</li>
            <li>• Key Takeaways</li>
            <li>• Legal Principles Highlighted</li>
          </ul>

          {/* CAN POINT TO FUTURE PAGE */}
          <Link to="/case-briefs" className="lp-btn">
            View Briefs
          </Link>
        </div>

      </div>

      {/* =========================
          COMING SOON
      ========================= */}
      <div className="lp-footer">
        <h3>Coming Soon</h3>
        <p>
          Instructor Track • Courtroom Simulations • Legal Writing Drills
        </p>
      </div>
    </div>
  );
}
