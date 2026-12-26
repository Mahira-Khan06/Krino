import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Auth.css";
import { preview } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate(),
    { state } = useLocation();

  const handleSignup = async (e) => {
    e.preventDefault();
    if (preview) return;
    setErr("");
    setSubmitting(true);
    try {
      await signup(name, email, password);
      navigate(
        /^\/(cases|dashboard|profile|analytics|ai|\?trial=)/.test(state?.next)
          ? state.next
          : "/dashboard",
        { replace: true },
      );
    } catch (error) {
      setErr(error.message || "Signup failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>
        <p>
          Full access includes seven trials, AI practice, synced progress and
          analytics.
        </p>
        {preview ? (
          <p className="preview">
            This preview has no account server.{" "}
            <a
              href="https://krino-law.vercel.app/signup"
              target="_blank"
              rel="noreferrer"
            >
              Open existing Krino signup ↗
            </a>{" "}
            in your browser. The new features need the updated server.
          </p>
        ) : (
          <p>Sessions last one hour. Sign out on shared devices.</p>
        )}

        <form onSubmit={handleSignup}>
          <fieldset disabled={preview}>
            <input
              className="auth-input"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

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
              placeholder="Password (12+ characters, max 72 bytes)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={12}
            />

            <button className="auth-btn" type="submit" disabled={submitting}>
              {submitting ? "Creating account…" : "Sign Up"}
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
          Already have an account?{" "}
          <Link state={state} to="/login">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
