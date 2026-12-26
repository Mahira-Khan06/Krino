import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";
export default function Recover() {
  const [token, set] = useState(""),
    [input, type] = useState(""),
    [msg, say] = useState(""),
    [busy, wait] = useState(false);
  const { clear } = useAuth();
  useEffect(() => {
    function consume() {
      if (!location.hash) return;
      const value = location.hash.slice(1);
      history.replaceState(history.state, "", "/recover");
      type("");
      say("");
      set(value);
    }
    consume();
    window.addEventListener("hashchange", consume);
    return () => window.removeEventListener("hashchange", consume);
  }, []);
  async function submit(e) {
    e.preventDefault();
    wait(true);
    say("");
    try {
      if (token) {
        await api.post("/auth/complete", { token, password: input });
        clear();
        set("");
        say("Password saved. Sign in to continue.");
      } else {
        await api.post("/auth/recover", { email: input });
        say(
          "If your account exists, look for a link in your inbox. It expires in 15 minutes.",
        );
      }
      type("");
    } catch (e) {
      say(e.message);
    } finally {
      wait(false);
    }
  }
  return (
    <main className="auth-container">
      <form className="auth-card" onSubmit={submit}>
        <h2>{token ? "Confirm email and set password" : "Account recovery"}</h2>
        <label>
          {token
            ? "New password • 12 characters minimum, 72 bytes maximum"
            : "Account email"}
          <input
            className="auth-input"
            type={token ? "password" : "email"}
            required
            minLength={token ? 12 : 1}
            value={input}
            onChange={(e) => type(e.target.value)}
          />
        </label>
        <button className="auth-btn" disabled={busy}>
          {token ? "Save password" : "Email me a link"}
        </button>
        <p role="status">{msg}</p>
        {token && (
          <button
            type="button"
            onClick={() => {
              set("");
              type("");
              say("");
            }}
          >
            Request another link
          </button>
        )}{" "}
        <Link to="/login">Login</Link>
      </form>
    </main>
  );
}
