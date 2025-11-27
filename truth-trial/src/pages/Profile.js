import React from "react";
import "./Profile.css";

export default function Profile() {
  return (
    <div className="profile-page">

      {/* HEADER */}
      <h1 className="profile-title">Your Profile</h1>

      <div className="profile-wrapper">

        {/* LEFT — PROFILE CARD */}
        <div className="profile-card">
          <img
            src="https://api.dicebear.com/7.x/initials/svg?seed=User"
            alt="avatar"
            className="profile-avatar"
          />

          <h2 className="profile-name">Mahira Khan</h2>
          <p className="profile-email">mahira@example.com</p>

          <div className="profile-meta">
            <p><strong>Role:</strong> Student</p>
            <p><strong>Joined:</strong> Jan 2025</p>
          </div>

          <button className="logout-btn">Logout</button>
        </div>

        {/* RIGHT — ANALYTICS SUMMARY */}
        <div className="profile-stats">
          <h2 className="section-header">Summary</h2>

          <div className="stats-grid">
            <div className="stat-box">
              <h3>Cases Completed</h3>
              <p className="stat-number">14</p>
            </div>

            <div className="stat-box">
              <h3>Avg IRAC Score</h3>
              <p className="stat-number">82%</p>
            </div>

            <div className="stat-box">
              <h3>Best Domain</h3>
              <p className="stat-number">Contract Law</p>
            </div>

            <div className="stat-box">
              <h3>Rank</h3>
              <p className="stat-number">Top 12%</p>
            </div>
          </div>

          <h2 className="section-header">Recent Activity</h2>

          <div className="activity-list">
            <div className="activity-item">
              <span>📄 Completed case:</span>
              <p>Contract Breach – Vendor vs Client</p>
            </div>

            <div className="activity-item">
              <span>📊 Score improved:</span>
              <p>IRAC Analysis +5%</p>
            </div>

            <div className="activity-item">
              <span>⚖️ Practiced domain:</span>
              <p>Civil Litigation — Evidence Handling</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
