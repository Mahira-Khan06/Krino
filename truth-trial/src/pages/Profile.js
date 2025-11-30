import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

export default function Profile() {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [user, setUser] = useState(null);

  // ==========================
  // 🔐 PROTECT THIS PAGE
  // ==========================
  useEffect(() => {
    const token = localStorage.getItem("tt_token");
    const userData = localStorage.getItem("tt_user");

    if (!token || !userData) {
      navigate("/login");
    } else {
      setUser(JSON.parse(userData));
      setAuthChecked(true);
    }
  }, [navigate]);

  // Prevent flashing on redirect
  if (!authChecked) {
    return (
      <h2 style={{ color: "white", padding: "40px", textAlign: "center" }}>
        Checking authentication...
      </h2>
    );
  }

  // If user somehow missing after authChecked (edge case)
  if (!user) {
    return (
      <h2 style={{ color: "white", padding: "40px", textAlign: "center" }}>
        Loading profile...
      </h2>
    );
  }

  // ==========================
  // PROFILE CONTENT
  // ==========================

  const initials = user.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase()
    : "U";

  const joinDate = new Date(
    user.createdAt || Date.now()
  ).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric"
  });

  const handleLogout = () => {
    localStorage.removeItem("tt_token");
    localStorage.removeItem("tt_user");
    window.dispatchEvent(new Event("authChanged"));
    navigate("/login");
  };

  return (
    <div className="profile-page">
      <h1 className="profile-title">Your Profile</h1>

      <div className="profile-wrapper">

        {/* LEFT PROFILE CARD */}
        <div className="profile-card">
          <div className="profile-avatar">{initials}</div>

          <h2 className="profile-name">{user.name}</h2>
          <p className="profile-email">{user.email}</p>

          <div className="profile-meta">
            <p><strong>Role:</strong> {user.role || "Student"}</p>
            <p><strong>Joined:</strong> {joinDate}</p>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* RIGHT STATS (Fake for now) */}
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
