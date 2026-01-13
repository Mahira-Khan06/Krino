import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

export default function Profile() {
  const navigate = useNavigate();

  const [authChecked, setAuthChecked] = useState(false);
  const [user, setUser] = useState(null);

  /* =========================
     AUTH + USER LOAD
  ========================= */
  useEffect(() => {
    const token = localStorage.getItem("tt_token");
    const rawUser = localStorage.getItem("tt_user");

    if (!token || !rawUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(rawUser);
      setUser(parsedUser);
    } catch (err) {
      console.error("Invalid user data in storage");
      localStorage.removeItem("tt_user");
      navigate("/login");
      return;
    }

    setAuthChecked(true);
  }, [navigate]);

  if (!authChecked) {
    return (
      <div className="profile-loading">
        Checking authentication…
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-loading">
        Loading profile…
      </div>
    );
  }

  /* =========================
     DERIVED DATA
  ========================= */

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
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

  /* =========================
     UI
  ========================= */

  return (
    <div className="profile-page">
      <h1 className="profile-title">Your Profile</h1>

      <div className="profile-wrapper">
        {/* LEFT CARD */}
        <div className="profile-card">
          <div className="profile-avatar">{initials}</div>

          <h2 className="profile-name">{user.name || "User"}</h2>
          <p className="profile-email">{user.email || "—"}</p>

          <div className="profile-meta">
            <p>
              <strong>Role:</strong>{" "}
              {user.role ? user.role : "Law Student"}
            </p>
            <p>
              <strong>Joined:</strong> {joinDate}
            </p>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* RIGHT INFO */}
        <div className="profile-info">
          <h2 className="section-header">Learning Summary</h2>

          <div className="stats-grid">
            <div className="stat-box">
              <h3>Cases Attempted</h3>
              <p className="stat-number">—</p>
            </div>

            <div className="stat-box">
              <h3>Flashcards Opened</h3>
              <p className="stat-number">—</p>
            </div>

            <div className="stat-box">
              <h3>Acts Studied</h3>
              <p className="stat-number">—</p>
            </div>

            <div className="stat-box">
              <h3>Primary Focus</h3>
              <p className="stat-number">Criminal Law</p>
            </div>
          </div>

          <h2 className="section-header">Recent Activity</h2>

          <div className="activity-list">
            <div className="activity-item">
              <span>⚖️ Practiced reasoning</span>
              <p>Evidence Timeline Builder</p>
            </div>

            <div className="activity-item">
              <span>📚 Studied law</span>
              <p>IPC – General Exceptions</p>
            </div>

            <div className="activity-item">
              <span>🧠 Used AI tool</span>
              <p>Counterfactual Generator</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
