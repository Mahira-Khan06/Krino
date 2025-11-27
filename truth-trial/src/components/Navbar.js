import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png"; // make sure logo.png is inside src/assets/

export default function Navbar() {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("tt_token");
    const userData = localStorage.getItem("tt_user");

    if (token && userData) {
      setLoggedIn(true);
      setUser(JSON.parse(userData));
    } else {
      setLoggedIn(false);
      setUser(null);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("tt_token");
    localStorage.removeItem("tt_user");
    setLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="tt-nav">
      {/* LOGO + TITLE */}
      <div className="tt-left">
        <img src={logo} alt="Krino Logo" className="tt-logo-img" />
        <Link to="/" className="tt-logo-text">KRINO</Link>
      </div>

      {/* MOBILE MENU ICON */}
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

      {/* AUTH AREA */}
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
              <div className="profile-circle">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            </Link>

            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
