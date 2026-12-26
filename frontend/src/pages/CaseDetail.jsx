import { take } from "../drafts";
import React, { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import "./CaseDetail.css";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

const MODES = [
  { key: "witness", label: "Witness", endpoint: "/ai/witness" },
  { key: "socratic", label: "Socratic Coach", endpoint: "/ai/socratic" },
  { key: "legal", label: "Legal Reasoning", endpoint: "/ai/legal" },
];

export default function CaseDetail() {
  const { id } = useParams();
  const { state } = useLocation();
  const { user, isLoggedIn } = useAuth();

  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [mode, setMode] = useState(MODES[0].key);
  const versions = React.useRef(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const [openedEvidence, setOpenedEvidence] = useState([]);

  const [briefOpen, setBriefOpen] = useState(false);
  const [briefLoading, setBriefLoading] = useState(false);
  const [brief, setBrief] = useState(null);

  const answerKey = "draft." + user?.id + "." + id;
  const [answer, setAnswer] = useState("");
  const [judging, setJudging] = useState(false);
  const [verdict, setVerdict] = useState(null);
  const [verdictError, setVerdictError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    setAnswer("");
    setMessages([]);
    setOpenedEvidence([]);
    setVerdict(null);
    setBriefOpen(false);
    setCaseData(null);
    Promise.all([
      api.get(`/cases/${id}`, { auth: true }),
      user ? api.get(`/progress/${id}`, { auth: true }) : null,
    ])
      .then(([res, saved]) => {
        if (cancelled) return;
        setCaseData(res.data);
        versions.current = {
          draft: saved?.data?.draftVersion || 0,
          grade: saved?.data?.gradeVersion || 0,
          queue: Promise.resolve(),
        };
        if (saved?.data) {
          setOpenedEvidence(saved.data.evidenceOpened || []);
          setMessages(
            (saved.data.chat || []).map(({ sender, text }) => ({
              sender,
              text,
            })),
          );
          setAnswer(saved.data.finalAnswer || "");
        }
        if (take(res.data.title)) setAnswer(take(res.data.title));
        try {
          const unsaved = sessionStorage.getItem(answerKey);
          if (unsaved) setAnswer(unsaved);
        } catch {}
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Case not found");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, user, state]);

  const saveProgress = async (extra = {}) => {
    if (!isLoggedIn) return;
    try {
      const v = versions.current;
      await (v.queue = v.queue
        .catch(() => {})
        .then(() =>
          api.post(
            "/progress/save",
            {
              revision: v.draft,
              caseId: id,
              evidenceOpened: openedEvidence,
              ...extra,
              chat: (extra.chat || messages)
                .slice(-10)
                .map(({ sender, text }) => ({
                  sender,
                  text: text.slice(0, 1500),
                })),
            },
            { auth: true },
          ),
        )
        .then(() => v.draft++));
    } catch (err) {
      setVerdictError("Progress could not be saved. " + err.message);
    }
  };

  const openEvidence = (item) => {
    if (openedEvidence.includes(item.type)) return;
    const updated = [...openedEvidence, item.type];
    setOpenedEvidence(updated);
    saveProgress({ evidenceOpened: updated });
  };

  const handleSend = async () => {
    if (!isLoggedIn || sending || !input.trim() || !caseData) return;

    const updated = [...messages, { sender: "user", text: input }];
    setMessages(updated);
    const question = input;
    setInput("");
    setSending(true);

    const activeMode = MODES.find((m) => m.key === mode);

    try {
      const res = await api.post(
        activeMode.endpoint,
        {
          question,
          caseId: id,
        },
        { auth: true },
      );
      const next = [
        ...updated,
        { sender: "ai", text: res.data?.reply || "No response." },
      ];
      setMessages(next);
      saveProgress({ chat: next });
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: `⚠️ ${err.message}` },
      ]);
    } finally {
      setSending(false);
    }
  };

  const generateBrief = async () => {
    setBriefOpen(true);
    setBriefLoading(true);
    try {
      const res = await api.post(
        "/ai/case-brief",
        { caseId: id },
        { auth: true },
      );
      setBrief(res.data);
    } catch (err) {
      setBrief({ error: err.message });
    } finally {
      setBriefLoading(false);
    }
  };

  const submitVerdict = async () => {
    if (!answer.trim()) return;
    setJudging(true);
    setVerdictError("");
    try {
      const v = versions.current;
      const res = await api.post(
        "/cases/evaluate",
        { revision: v.grade, caseId: id, userAnswer: answer },
        { auth: true },
      );
      v.grade++;
      try {
        sessionStorage.removeItem(answerKey);
      } catch {}
      setVerdict(res.data);
    } catch (err) {
      setVerdictError(err.message || "Judging failed");
    } finally {
      setJudging(false);
    }
  };

  if (loading) return <div className="case-detail-loading">Loading case…</div>;
  if (error) return <div className="case-detail-error">{error}</div>;
  if (!caseData) return null;

  return (
    <div className="case-detail">
      <div className="case-detail-header">
        <h1>{caseData.title}</h1>
        <p>{caseData.description}</p>
        <div className="case-badges">
          <span className="case-badge">{caseData.domain}</span>
          <span className="case-badge">{caseData.difficulty}</span>
        </div>
      </div>

      {!isLoggedIn && (
        <div className="login-hint">
          You're browsing as a guest — log in to use AI, submit and save.
          Refreshing signs you out.
        </div>
      )}

      <p>
        Fictional practice only. AI requests go to OpenAI. Chat and graded
        answers are saved. Avoid confidential details.
      </p>
      <div className="case-layout">
        {/* LEFT: facts + evidence */}
        <div className="panel">
          <h3>Facts</h3>
          <p className="case-facts">{caseData.facts}</p>

          <h3>Evidence</h3>
          {(caseData.evidence || []).map((item, i) => {
            const opened = openedEvidence.includes(item.type);
            return (
              <button
                type="button"
                style={{ width: "100%", textAlign: "left", color: "inherit" }}
                key={i}
                className={`evidence-item ${opened ? "opened" : ""}`}
                onClick={() => openEvidence(item)}
              >
                <strong>{item.type}</strong>
                <p>{opened && item.content ? item.content : item.summary}</p>
              </button>
            );
          })}

          <button
            className="brief-btn"
            disabled={!isLoggedIn || briefLoading}
            onClick={generateBrief}
          >
            ⚖️ Generate Case Brief (IRAC)
          </button>
        </div>

        {/* RIGHT: AI assistant + verdict */}
        <div className="panel">
          <h3>AI Assistant</h3>

          <div className="mode-tabs">
            {MODES.map((m) => (
              <button
                key={m.key}
                className={`mode-tab ${mode === m.key ? "active" : ""}`}
                onClick={() => setMode(m.key)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="chat-window">
            {messages.length === 0 && (
              <p className="chat-empty">
                Ask a question to start the conversation.
              </p>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`chat-bubble ${m.sender}`}>
                {m.text}
              </div>
            ))}
            {sending && <div className="chat-bubble ai">Thinking…</div>}
          </div>

          <div className="chat-input-row">
            <input
              disabled={!isLoggedIn}
              maxLength={1200}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask a question…"
            />
            <button onClick={handleSend} disabled={sending || !isLoggedIn}>
              Send
            </button>
          </div>

          <h3>Your Argument</h3>
          <p>
            State the issue and rule. Connect each fact to the rule, consider an
            alternative and give a conclusion.
          </p>
          <div className="final-answer">
            <textarea
              maxLength={5000}
              value={answer}
              disabled={judging}
              onChange={(e) => {
                setAnswer(e.target.value);
                try {
                  sessionStorage.setItem(answerKey, e.target.value);
                } catch {}
              }}
              placeholder="Present your legal argument…"
            />
            <button
              className="submit-verdict-btn"
              onClick={submitVerdict}
              disabled={!isLoggedIn || judging || !answer.trim()}
            >
              {judging ? "Reviewing…" : "Submit for Judgment"}
            </button>
          </div>

          {verdictError && <p className="error-text">{verdictError}</p>}

          {verdict && (
            <div className={`verdict-banner ${verdict.verdict?.toLowerCase()}`}>
              <strong>AI practice result • {verdict.verdict}</strong>
              <p>
                Check this feedback against the exhibits. AI suggestions can be
                wrong.
              </p>
              <p>{verdict.judgeComment}</p>
              <p>Score {verdict.score}/100</p>
              {Object.entries(verdict.irac || {}).map(([k, v]) => (
                <p key={k}>
                  {k} · {v}/100
                </p>
              ))}
              {verdict.missedPoints?.length > 0 && (
                <>
                  <strong>Missed points:</strong>
                  <ul>
                    {verdict.missedPoints.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </>
              )}
              {verdict.modelAnswer && (
                <>
                  <strong>Model answer:</strong>
                  <p>{verdict.modelAnswer}</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {briefOpen && (
        <div className="modal-overlay" onClick={() => setBriefOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setBriefOpen(false)}>
              ✖
            </button>
            <h2>Case Brief</h2>
            {briefLoading && <p>Generating…</p>}
            {!briefLoading && brief?.error && (
              <p className="error-text">{brief.error}</p>
            )}
            {!briefLoading && brief && !brief.error && (
              <>
                <h3>Key Points</h3>
                <ul>
                  {brief.bullets?.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <h3>IRAC</h3>
                <p>
                  <strong>Issue:</strong> {brief.irac?.issue}
                </p>
                <p>
                  <strong>Rule:</strong> {brief.irac?.rule}
                </p>
                <p>
                  <strong>Application:</strong> {brief.irac?.application}
                </p>
                <p>
                  <strong>Conclusion:</strong> {brief.irac?.conclusion}
                </p>
                <h3>Legal Principles</h3>
                <ul>
                  {brief.legalPrinciples?.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
