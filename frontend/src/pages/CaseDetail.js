import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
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
  const { isLoggedIn } = useAuth();

  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [mode, setMode] = useState(MODES[0].key);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const [openedEvidence, setOpenedEvidence] = useState([]);

  const [briefOpen, setBriefOpen] = useState(false);
  const [briefLoading, setBriefLoading] = useState(false);
  const [brief, setBrief] = useState(null);

  const [answer, setAnswer] = useState("");
  const [judging, setJudging] = useState(false);
  const [verdict, setVerdict] = useState(null);
  const [verdictError, setVerdictError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    api
      .get(`/cases/${id}`)
      .then((res) => {
        if (!cancelled) setCaseData(res.data);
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
  }, [id]);

  // Progress is only meaningful for a logged-in user. Logged-out visitors
  // can still read the case and try the AI tools — they just won't persist.
  const saveProgress = async (extra = {}) => {
    if (!isLoggedIn) return;
    try {
      await api.post(
        "/progress/save",
        { caseId: id, evidenceOpened: openedEvidence, chat: messages, ...extra },
        { auth: true }
      );
    } catch (err) {
      console.error("Save progress failed:", err.message);
    }
  };

  const openEvidence = (item) => {
    if (openedEvidence.includes(item.type)) return;
    const updated = [...openedEvidence, item.type];
    setOpenedEvidence(updated);
    saveProgress({ evidenceOpened: updated });
  };

  const handleSend = async () => {
    if (!input.trim() || !caseData) return;

    const updated = [...messages, { sender: "user", text: input }];
    setMessages(updated);
    const question = input;
    setInput("");
    setSending(true);

    const activeMode = MODES.find((m) => m.key === mode);

    try {
      const res = await api.post(activeMode.endpoint, {
        question,
        userStatement: question,
        text: question,
        caseData,
      });
      const next = [...updated, { sender: "ai", text: res.data?.reply || "No response." }];
      setMessages(next);
      saveProgress({ chat: next });
    } catch (err) {
      setMessages((prev) => [...prev, { sender: "ai", text: `⚠️ ${err.message}` }]);
    } finally {
      setSending(false);
    }
  };

  const generateBrief = async () => {
    setBriefOpen(true);
    setBriefLoading(true);
    try {
      const res = await api.post("/ai/case-brief", { caseData });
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
      const res = await api.post("/cases/evaluate", { caseId: id, userAnswer: answer });
      setVerdict(res.data);
      saveProgress({ finalAnswer: answer, score: res.data.score });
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
          You're browsing as a guest — log in to save your evidence and chat progress.
        </div>
      )}

      <div className="case-layout">
        {/* LEFT: facts + evidence */}
        <div className="panel">
          <h3>Facts</h3>
          <p className="case-facts">{caseData.facts}</p>

          <h3>Evidence</h3>
          {(caseData.evidence || []).map((item, i) => {
            const opened = openedEvidence.includes(item.type);
            return (
              <div
                key={i}
                className={`evidence-item ${opened ? "opened" : ""}`}
                onClick={() => openEvidence(item)}
              >
                <strong>{item.type}</strong>
                <p>{opened && item.content ? item.content : item.summary}</p>
              </div>
            );
          })}

          <button className="brief-btn" onClick={generateBrief}>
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
              <p className="chat-empty">Ask a question to start the conversation.</p>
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
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask a question…"
            />
            <button onClick={handleSend} disabled={sending}>
              Send
            </button>
          </div>

          <h3>Your Argument</h3>
          <div className="final-answer">
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Present your legal argument…"
            />
            <button
              className="submit-verdict-btn"
              onClick={submitVerdict}
              disabled={judging || !answer.trim()}
            >
              {judging ? "Reviewing…" : "Submit for Judgment"}
            </button>
          </div>

          {verdictError && <p className="error-text">{verdictError}</p>}

          {verdict && (
            <div className={`verdict-banner ${verdict.verdict?.toLowerCase()}`}>
              <strong>Verdict: {verdict.verdict}</strong>
              <p>{verdict.judgeComment}</p>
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
            <button className="close-btn" onClick={() => setBriefOpen(false)}>✖</button>
            <h2>Case Brief</h2>
            {briefLoading && <p>Generating…</p>}
            {!briefLoading && brief?.error && <p className="error-text">{brief.error}</p>}
            {!briefLoading && brief && !brief.error && (
              <>
                <h3>Key Points</h3>
                <ul>{brief.bullets?.map((b, i) => <li key={i}>{b}</li>)}</ul>
                <h3>IRAC</h3>
                <p><strong>Issue:</strong> {brief.irac?.issue}</p>
                <p><strong>Rule:</strong> {brief.irac?.rule}</p>
                <p><strong>Application:</strong> {brief.irac?.application}</p>
                <p><strong>Conclusion:</strong> {brief.irac?.conclusion}</p>
                <h3>Legal Principles</h3>
                <ul>{brief.legalPrinciples?.map((p, i) => <li key={i}>{p}</li>)}</ul>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
