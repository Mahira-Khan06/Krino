import React, { useEffect, useState } from "react";
import "./Profile.css";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, logout } = useAuth();
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    if (!user?.id) return;
    api
      .get(`/analytics/${user.id}`, { auth: true })
      .then((res) => setAnalytics(res.data))
      .catch(() => setAnalytics(null));
  }, [user]);

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase()
    : "U";

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })
    : "—";

  return (
    <div className="profile-page">
      <h1 className="profile-title">Your Profile</h1>

      <div className="profile-wrapper">
        <div className="profile-card">
          <div className="profile-avatar">{initials}</div>
          <h2 className="profile-name">{user?.name || "User"}</h2>
          <p className="profile-email">{user?.email || "—"}</p>

          <div className="profile-meta">
            <p><strong>Role:</strong> {user?.role || "Law Student"}</p>
            <p><strong>Joined:</strong> {joinDate}</p>
          </div>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>

        <div className="profile-info">
          <h2 className="section-header">Learning Summary</h2>

          {analytics?.skills ? (
            <div className="stats-grid">
              {Object.entries(analytics.skills).map(([key, value]) => (
                <div className="stat-box" key={key}>
                  <h3>{key.replace(/([A-Z])/g, " $1")}</h3>
                  <p className="stat-number">{value ?? "—"}</p>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: "#888" }}>
              No learning data yet — your stats will appear here once you start
              working through cases.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
