import React, { useEffect, useState } from "react"; 
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";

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

      {/* LEFT — LOGO */}
      <div className="tt-left">
        <img src={logo} className="tt-logo-img" alt="logo" />
        <Link to="/" className="tt-logo-text">KRINO</Link>
      </div>

      {/* MOBILE MENU ICON */}
      <div className="tt-menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* CENTER LINKS */}
      <div className={`tt-links ${menuOpen ? "open" : ""}`}>

        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>

        <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
          Dashboard
        </Link>

        {/* LEARNING PATHS (SWAPPED) */}
        <Link to="/learning-paths" onClick={() => setMenuOpen(false)}>
          Learning Paths
        </Link>

        <Link to="/analytics" onClick={() => setMenuOpen(false)}>
          Analytics
        </Link>

        {/* CASES DROPDOWN (MOVED RIGHT) */}
        <div className="dropdown">
          <span className="drop-btn">Cases ▾</span>
          <div className="dropdown-content">
            <Link to="/cases/easy">Easy</Link>
            <Link to="/cases/medium">Medium</Link>
            <Link to="/cases/hard">Hard</Link>
            <Link to="/cases">All Domains</Link>
          </div>
        </div>

        {/* TOOLS DROPDOWN (ALREADY RIGHT SIDE) */}
        <div className="dropdown">
          <span className="drop-btn">Tools ▾</span>
          <div className="dropdown-content">
            <Link to="/ai">AI Hub</Link>
            <Link to="/ai/forensic">Forensic Reasoner</Link>
            <Link to="/ai/counterfactual">Counterfactual</Link>
            <Link to="/ai/summarizer">Summarizer</Link>
            <Link to="/ai/timeline">Timeline</Link>
          </div>
        </div>

      </div>

      {/* RIGHT — AUTH */}
      <div className="tt-auth-area">

        {!loggedIn && (
          <>
            <Link to="/login" className="tt-btn login-btn">Login</Link>
            <Link to="/signup" className="tt-btn signup-btn">Sign Up</Link>
          </>
        )}

        {loggedIn && (
          <div className="profile-right">
            <Link to="/profile">
              <div className="profile-circle">
                {user?.name?.charAt(0).toUpperCase()}
                {user?.name?.split(" ")[1]?.charAt(0).toUpperCase()}
              </div>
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
