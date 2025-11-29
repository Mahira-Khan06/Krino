import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";

export default function Navbar() {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // 🔥 Re-run on login/logout
  useEffect(() => {
    const refreshAuth = () => {
      const token = localStorage.getItem("tt_token");
      const storedUser = localStorage.getItem("tt_user");

      if (token && storedUser) {
        setLoggedIn(true);
        setUser(JSON.parse(storedUser));
      } else {
        setLoggedIn(false);
        setUser(null);
      }
    };

    refreshAuth(); // load once

    window.addEventListener("authChanged", refreshAuth);
    return () => window.removeEventListener("authChanged", refreshAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("tt_token");
    localStorage.removeItem("tt_user");

    window.dispatchEvent(new Event("authChanged")); // update navbar
    navigate("/login");
  };

  // Generate initials (first letter of first + last name)
  const getInitials = () => {
    if (!user?.name) return "U";
    const parts = user.name.split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  return (
    <nav className="tt-nav">
      {/* LEFT SIDE — LOGO */}
      <div className="tt-left">
        <img src={logo} alt="Krino Logo" className="tt-logo-img" />
        <Link to="/" className="tt-logo-text">KRINO</Link>
      </div>

      {/* MOBILE MENU */}
      <div className="tt-menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* MAIN LINKS */}
      <div className={`tt-links ${menuOpen ? "open" : ""}`}>
        <Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>

        <div className="dropdown">
          <span className="drop-btn">Cases ▾</span>
          <div className="dropdown-content">
            <Link to="/cases/easy">Easy</Link>
            <Link to="/cases/medium">Medium</Link>
            <Link to="/cases/hard">Hard</Link>
            <Link to="/cases">All Domains</Link>
          </div>
        </div>

        <Link to="/analytics" onClick={() => setMenuOpen(false)}>Analytics</Link>
      </div>

      {/* AUTH BUTTONS */}
      <div className="tt-auth">
        {!loggedIn && (
          <>
            <Link to="/login" className="tt-btn login-btn">Login</Link>
            <Link to="/signup" className="tt-btn signup-btn">Sign Up</Link>
          </>
        )}

        {loggedIn && (
          <div className="profile-area">
            <Link to="/profile">
              <div className="profile-circle">{getInitials()}</div>
            </Link>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
