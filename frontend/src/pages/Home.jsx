import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { mount } from "../game/game";
import demo from "../game/demo.json";
import { useAuth } from "../context/AuthContext";
import { api } from "../api/client";
// Queue snapshots so an older request cannot arrive after the newest one in this tab.
let pending = Promise.resolve();
export default function Home() {
  const { user } = useAuth(),
    ref = useRef(),
    navigate = useNavigate(),
    [params] = useSearchParams();
  const [err, setErr] = useState(""),
    [reload, retry] = useState(0);
  const [issue, notice] = useState(""),
    [loading, busy] = useState(true);
  const key = "pending." + user?.id;
  const selected = params.get("trial"),
    initial =
      selected && /^[0-6]$/.test(selected) ? Number(selected) : selected;
  useEffect(() => {
    let dead = false,
      stop;
    setErr("");
    notice("");
    busy(true);
    const owner = user?.id;
    let version = 0;
    function sync(state) {
      const record = { revision: version, state };
      try {
        sessionStorage.setItem(key, JSON.stringify(record));
      } catch {}

      const task = pending.then(async () => {
        if (owner !== windowOwner) return;
        const result = await api.post(
          "/campaign",
          { ...state, revision: version },
          { auth: true },
        );
        version = result.revision;
        try {
          const last = JSON.parse(sessionStorage.getItem(key));
          if (JSON.stringify(last?.state) === JSON.stringify(state))
            sessionStorage.removeItem(key);
          else if (last)
            sessionStorage.setItem(
              key,
              JSON.stringify({ ...last, revision: version }),
            );
        } catch {}
        if (!dead) notice("");
      });
      pending = task.catch((e) => {
        if (!dead) notice("Progress not synced. " + e.message);
      });
      return pending;
    }
    windowOwner = owner;
    async function load() {
      await pending;
      if (dead) return;
      const campaign = user
        ? (await api.get("/campaign", { auth: true })).data
        : demo;
      if (dead) return;
      if (!user && initial > 0)
        return navigate("/login", { state: { next: "/?trial=" + initial } });
      version = campaign.revision || 0;
      if (owner) {
        let local;
        try {
          local = JSON.parse(sessionStorage.getItem(key));
        } catch {}
        if (local) {
          if (local.revision === version) {
            campaign.checkpoint = local.state;
            sync(local.state);
          } else if (
            JSON.stringify(local.state) === JSON.stringify(campaign.checkpoint)
          )
            sessionStorage.removeItem(key);
          else {
            busy(false);
            notice(
              "A newer server save exists. Export your unsynced tab copy before using the server save.",
            );
            return;
          }
        }
      }
      busy(false);
      stop = mount(
        ref.current,
        campaign,
        !!user,
        (path, title) => {
          if (path === "brief") {
            const dest = "/cases?brief=" + encodeURIComponent(title);
            if (!user) navigate("/login", { state: { next: dest } });
            else navigate(dest);
          } else navigate(path);
        },
        sync,
        initial,
      );
    }
    load().catch((e) => {
      if (!dead) setErr(e.message);
    });
    return () => {
      dead = true;
      stop?.();
    };
  }, [user, initial, reload, navigate]);
  return (
    <main className="playarea">
      {issue && (
        <section className="sync-fault" role="alert">
          {issue}
          <button onClick={() => retry(reload + 1)}>Retry sync</button>
          <button
            onClick={() => {
              if (
                confirm(
                  "Discard this tab’s unsynced progress and load the server save?",
                )
              ) {
                sessionStorage.removeItem(key);
                retry(reload + 1);
              }
            }}
          >
            Use server save
          </button>
          <button
            onClick={() => {
              const a = document.createElement("a");
              a.download = "krino-checkpoint.json";
              a.href = URL.createObjectURL(
                new Blob([sessionStorage.getItem(key) || "{}"], {
                  type: "application/json",
                }),
              );
              a.click();
              setTimeout(() => URL.revokeObjectURL(a.href), 500);
            }}
          >
            Export copy
          </button>
        </section>
      )}
      {loading && !err && (
        <div role="status" className="wake">
          Opening your case files…
        </div>
      )}
      {err ? (
        <section className="course">
          <p>{err}</p>
          <button
            onClick={() => {
              setErr("");
              retry(reload + 1);
            }}
          >
            Retry
          </button>
        </section>
      ) : (
        <div
          inert={issue ? true : undefined}
          style={{ height: "100%" }}
          ref={ref}
        />
      )}
    </main>
  );
}
let windowOwner;
