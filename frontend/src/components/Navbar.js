import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, isLoggedIn, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials = user?.name
    ? user.name
        .split(" ")
        .slice(0, 2)
        .map((n) => n[0]?.toUpperCase())
        .join("")
    : "U";

  return (
    <nav className="tt-nav">
      <div className="tt-left">
        <img src={logo} className="tt-logo-img" alt="logo" />
        <Link to="/" className="tt-logo-text">KRINO</Link>
      </div>

      <div className="tt-menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      <div className={`tt-links ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/cases" onClick={() => setMenuOpen(false)}>Cases</Link>

        {isLoggedIn && (
          <>
            <Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
            <Link to="/analytics" onClick={() => setMenuOpen(false)}>Analytics</Link>
          </>
        )}

        <div className="dropdown">
          <span className="drop-btn">Tools ▾</span>
          <div className="dropdown-content">
            <Link to="/ai">AI Hub</Link>
            <Link to="/precedents">Precedents</Link>
            <Link to="/law-flashcards">Flashcards</Link>
          </div>
        </div>
      </div>

      <div className="tt-auth-area">
        {!isLoggedIn && (
          <>
            <Link to="/login" className="tt-btn login-btn">Login</Link>
            <Link to="/signup" className="tt-btn signup-btn">Sign Up</Link>
          </>
        )}

        {isLoggedIn && (
          <div className="profile-right">
            <Link to="/profile">
              <div className="profile-circle">{initials}</div>
            </Link>
            <button onClick={handleLogout} className="small-logout">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
