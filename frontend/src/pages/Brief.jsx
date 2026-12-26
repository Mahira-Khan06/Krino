import React, { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../api/client";
import { names } from "./School";
import CaseLibrary from "./CaseLibrary";
export default function Brief() {
  const [q] = useSearchParams(),
    name = q.get("brief"),
    { user } = useAuth(),
    go = useNavigate(),
    where = useLocation();
  const [err, set] = useState("");
  useEffect(() => {
    if (!name || !user) return;
    let closed = false;
    api
      .get("/cases")
      .then(({ data }) => {
        if (closed) return;
        const match = data.find((x) => x.title === name);
        if (match)
          go("/cases/" + match._id, { replace: true, state: where.state });
        else set("This case is missing from the server. Check the case seed.");
      })
      .catch((e) => {
        if (!closed) set(e.message);
      });
    return () => {
      closed = true;
    };
  }, [name, user, go, where.state]);
  if (!name) return <CaseLibrary />;
  return (
    <main className="course">
      <h1>{name}</h1>
      <p>
        {user
          ? err || "Opening your case…"
          : "Login to question the witness, generate a brief and submit your own argument."}
      </p>
      {!user && (
        <Link to="/login" state={{ next: where.pathname + where.search }}>
          Login →
        </Link>
      )}{" "}
      <Link to={"/learn?lesson=" + Math.max(0, names.indexOf(name))}>
        Practice IRAC
      </Link>
    </main>
  );
}
