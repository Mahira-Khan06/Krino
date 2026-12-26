import { forget } from "../drafts";
import React, { createContext, useContext, useState, useEffect } from "react";
import { api, identify } from "../api/client";
const AuthContext = createContext(null),
  marker = "krino.session.until";
function mark(expiry) {
  try {
    if (expiry) localStorage.setItem(marker, String(expiry));
    else localStorage.removeItem(marker);
  } catch {}
}
function restoring() {
  try {
    return (
      Number(localStorage.getItem(marker)) > Date.now() &&
      !location.pathname.startsWith("/recover")
    );
  } catch {
    return false;
  }
}
export function AuthProvider({ children }) {
  const [user, set] = useState(null),
    [busy, loading] = useState(restoring),
    [err, error] = useState(""),
    [wake, show] = useState(false),
    [attempt, retry] = useState(0);
  function clear() {
    try {
      for (const k of Object.keys(sessionStorage))
        if (k.startsWith("draft.")) sessionStorage.removeItem(k);
    } catch {}
    mark(0);
    forget();
    identify(null);
    set(null);
    error("");
    loading(false);
  }
  function start(u, expires) {
    identify(u.id);
    mark(expires);
    set({ ...u, expires });
  }
  useEffect(() => {
    try {
      localStorage.removeItem("krino_token");
      localStorage.removeItem("krino_user");
    } catch {}
    const on = () => show(true),
      off = () => show(false),
      sync = (e) => {
        if (e.key === marker && e.newValue !== e.oldValue) {
          if (!e.newValue) clear();
          location.reload();
        }
      };
    const events = {
      "session-end": clear,
      waking: on,
      awake: off,
      storage: sync,
    };
    for (const [k, fn] of Object.entries(events))
      window.addEventListener(k, fn);
    return () => {
      for (const [k, fn] of Object.entries(events))
        window.removeEventListener(k, fn);
    };
  }, []);
  useEffect(() => {
    if (!busy) return;
    let live = true;
    api
      .get("/auth/me")
      .then(({ data }) => {
        if (live) {
          start(data, data.expires);
          loading(false);
        }
      })
      .catch((e) => {
        if (live) e.status === 401 ? clear() : error(e.message);
      });
    return () => {
      live = false;
    };
  }, [attempt, busy]);
  useEffect(() => {
    if (user) {
      const id = setTimeout(clear, Math.max(0, user.expires - Date.now()));
      return () => clearTimeout(id);
    }
  }, [user]);
  async function enter(path, b) {
    const { data } = await api.post("/auth/" + path, b);
    if (data.verify)
      throw Error(
        "Check your email to verify and set your password. Use Forgot password to resend.",
      );
    start(data.user, data.expires);
    return data.user;
  }
  async function logout() {
    try {
      await api.post("/auth/logout", {}, { auth: true });
      clear();
      return true;
    } catch (e) {
      if (e.status === 401) return true;
      window.alert("Sign out could not be confirmed. Reconnect and try again.");
      return false;
    }
  }
  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        login: (email, password) => enter("login", { email, password }),
        signup: (name, email, password) =>
          enter("signup", { name, email, password }),
        logout,
        clear,
      }}
    >
      {wake && (
        <div className="wake" role="status">
          Connecting to Krino… The server can take a minute to wake up.
        </div>
      )}
      {busy ? (
        <main className="course">
          {err ? (
            <>
              <p role="alert">{err}</p>
              <button
                onClick={() => {
                  error("");
                  retry(attempt + 1);
                }}
              >
                Retry
              </button>
              <button onClick={clear}>Continue as guest</button>
            </>
          ) : (
            "Restoring your session…"
          )}
        </main>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
