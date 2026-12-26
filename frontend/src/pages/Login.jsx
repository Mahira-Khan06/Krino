import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Auth.css";
import { preview } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate(),
    { state } = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (preview) return;
    setErr("");
    setSubmitting(true);
    try {
      await login(email, password);
      navigate(
        /^\/(cases|dashboard|profile|analytics|ai|\?trial=)/.test(state?.next)
          ? state.next
          : "/dashboard",
        { replace: true },
      );
    } catch (error) {
      setErr(error.message || "Invalid credentials");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Login</h2>
        <p>
          Full access includes seven trials, AI practice, synced progress and
          analytics.
        </p>
        {preview ? (
          <p className="preview">
            This preview has no account server.{" "}
            <a
              href="https://krino-law.vercel.app/login"
              target="_blank"
              rel="noreferrer"
            >
              Open existing Krino login ↗
            </a>{" "}
            in your browser. The new features need the updated server.
          </p>
        ) : (
          <p>Sessions last one hour. Sign out on shared devices.</p>
        )}

        <form onSubmit={handleLogin}>
          <fieldset disabled={preview}>
            <input
              className="auth-input"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              className="auth-input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button className="auth-btn" type="submit" disabled={submitting}>
              {submitting ? "Logging in…" : "Login"}
            </button>
          </fieldset>
        </form>

        {!preview && (
          <Link to="/recover">
            Forgot password or need a verification link?
          </Link>
        )}
        {err && <div className="auth-error">{err}</div>}

        <div className="auth-switch">
          New to Krino?{" "}
          <Link state={state} to="/signup">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
