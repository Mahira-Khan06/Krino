import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErr("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (!res.ok) {
        setErr(data.message || "Invalid credentials");
        return;
      }

      localStorage.setItem("tt_token", data.data.token);
      localStorage.setItem("tt_user", JSON.stringify(data.data.user));

      navigate("/profile");
    } catch (e) {
      setErr("Network error");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Login</h2>

        <form onSubmit={handleLogin}>
          <input
            className="auth-input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="auth-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="auth-btn" type="submit">Login</button>
        </form>

        {err && <div className="auth-error">{err}</div>}

        <div className="auth-switch">
          New to Truth Trial? <Link to="/signup">Create an account</Link>
        </div>
      </div>
    </div>
  );
}
