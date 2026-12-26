import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/brand.webp";
import { useAuth } from "../context/AuthContext";
export default function Navbar() {
  const { user, logout } = useAuth(),
    navigate = useNavigate();
  return (
    <nav className="mainbar">
      <NavLink className="brand" to="/">
        <img src={logo} alt="" />
        KRINO
      </NavLink>
      <div className="tabs">
        <NavLink to="/">Play</NavLink>
        <NavLink to="/learn">Learn</NavLink>
        <NavLink to="/library">Cases</NavLink>
        <NavLink to="/law-flashcards">Flashcards</NavLink>
        <NavLink to="/ai">AI Tools</NavLink>
        {user && (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/analytics">Analytics</NavLink>
          </>
        )}
      </div>
      <div className="account">
        {user ? (
          <>
            <NavLink to="/profile">
              {user.name?.split(" ")[0] || "Profile"}
            </NavLink>
            <button
              onClick={async () => {
                if (!(await logout())) return;
                navigate("/");
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/signup">Sign Up</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
