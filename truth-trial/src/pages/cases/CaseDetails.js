import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./CaseDetail.css";

export default function CaseDetail() {
  const { id } = useParams();

  // CASE DATA
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);

  // CHAT STATES
  const modes = ["Witness Mode", "Socratic Mode", "Legal Reasoning Mode"];
  const [selectedMode, setSelectedMode] = useState(modes[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  // EVIDENCE TRACKING
  const [openedEvidence, setOpenedEvidence] = useState([]);
  

  // CASE BRIEF STATES
  const [briefLoading, setBriefLoading] = useState(false);
  const [showBrief, setShowBrief] = useState(false);
  const [briefData, setBriefData] = useState(null);

  // ==========================================================
  // LOAD CASE FROM BACKEND
  // ==========================================================
  useEffect(() => {
    fetch(`http://localhost:5000/api/cases/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCaseData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("CASE LOAD ERROR:", err);
        setLoading(false);
      });
  }, [id]);

  // ==========================================================
  // SAVE PROGRESS TO BACKEND
  // ==========================================================
  const saveProgress = async (extra = {}) => {
    const token = localStorage.getItem("tt_token");
    if (!token) return;

    try {
      await fetch("http://localhost:5000/api/progress/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          caseId: id,
          evidenceOpened: openedEvidence,
          chat: messages,
          ...extra,
        }),
      });
    } catch (err) {
      console.error("Save progress error:", err);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || !caseData) return;

    const updated = [...messages, { sender: "user", text: input }];
    setMessages(updated);

    await saveProgress({ chat: updated });

    let endpoint = "";
    if (selectedMode === "Witness Mode") endpoint = "/api/ai/witness";
    if (selectedMode === "Socratic Mode") endpoint = "/api/ai/socratic";
    if (selectedMode === "Legal Reasoning Mode") endpoint = "/api/ai/legal";

    setSending(true);

    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: input,
          userStatement: input,
          text: input,
          caseData,
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: data.reply || "⚠️ No response from AI" },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "⚠️ AI Server Error" },
      ]);
    }

    setSending(false);
    setInput("");
  };

  // ==========================================================
  // GENERATE CASE BRIEF (IRAC + BULLETS)
  // ==========================================================
  const generateBrief = async () => {
    if (!caseData) return;

    setBriefLoading(true);
    setShowBrief(true);

    try {
      const res = await fetch("http://localhost:5000/api/ai/case-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ caseData }),
      });

      const data = await res.json();
      setBriefData(data);
    } catch (err) {
      console.error(err);
      setBriefData({
        bullets: ["AI unavailable"],
        irac: {
          issue: "",
          rule: "",
          application: "",
          conclusion: "",
        },
        legalPrinciples: ["None"],
      });
    }

    setBriefLoading(false);
  };

  // ==========================================================
  // LOADING UI
  // ==========================================================
  if (loading)
    return <h2 style={{ padding: 40, color: "white" }}>Loading case...</h2>;

  if (!caseData)
    return (
      <h2 style={{ padding: 40, color: "white" }}>
        ❌ Case not found (ID: {id})
      </h2>
    );

  // ==========================================================
  // MAIN UI
  // ==========================================================
  return (
    <div className="case-detail-container">
      {/* HEADER */}
      <div className="case-header">
        <h1>{caseData.title}</h1>
        <p>{caseData.description}</p>

        <div className="badge-row">
          <span className="badge">{caseData.domain}</span>
          <span className="badge">Difficulty: {caseData.difficulty}</span>
        </div>

        <button className="brief-btn" onClick={generateBrief}>
          ⚖️ Generate Case Brief (IRAC)
        </button>
      </div>

      <div className="case-layout">
        {/* EVIDENCE PANEL */}
        <div className="evidence-panel">
          <h3>Evidence</h3>

          {caseData.evidence.map((e, i) => (
            <div
              key={i}
              className="evidence-item"
              onClick={() => {
                if (!openedEvidence.includes(e.type)) {
                  const updated = [...openedEvidence, e.type];
                  setOpenedEvidence(updated);
                  saveProgress({ evidenceOpened: updated });
                }
              }}
            >
              <strong>{e.type}</strong>
              <p>{e.summary}</p>
            </div>
          ))}
        </div>

        {/* AI CHAT PANEL */}
        <div className="ai-section">
          {/* MODE SWITCH */}
          <div className="mode-switch">
            {modes.map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMode(m)}
                className={selectedMode === m ? "active-mode" : ""}
              >
                {m}
              </button>
            ))}
          </div>

          {/* CHAT BOX */}
          <div className="chat-box">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}

            {sending && <div className="chat-message ai">⌛ AI thinking...</div>}
          </div>

          {/* INPUT */}
          <div className="chat-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
            />
            <button onClick={handleSend} disabled={sending}>
              {sending ? "…" : "Send"}
            </button>
          </div>

          {/* FINAL ANSWER BOX */}
          <div className="final-answer-container">
            <h3>Your Final Conclusion</h3>
            <textarea
              className="final-answer-box"
              placeholder="Write your conclusion…"
              onBlur={(e) =>
                saveProgress({ finalAnswer: e.target.value || "" })
              }
            />
          </div>
        </div>
      </div>

      {/* ==========================================================
          CASE BRIEF MODAL
      ========================================================== */}
      {showBrief && (
        <div className="analysis-modal">
          <div className="analysis-box">
            <button className="close-modal" onClick={() => setShowBrief(false)}>
              ✖
            </button>

            <h2>⚖️ AI Case Brief</h2>

            {briefLoading && (
              <p className="loading-text">⏳ Generating brief...</p>
            )}

            {!briefLoading && briefData && (
              <>
                <h3>🔹 Key Bullet Summary</h3>
                <ul>
                  {briefData.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>

                <h3>🧠 IRAC Breakdown</h3>
                <p>
                  <strong>Issue:</strong> {briefData.irac.issue}
                </p>
                <p>
                  <strong>Rule:</strong> {briefData.irac.rule}
                </p>
                <p>
                  <strong>Application:</strong> {briefData.irac.application}
                </p>
                <p>
                  <strong>Conclusion:</strong> {briefData.irac.conclusion}
                </p>

                <h3>📜 Legal Principles</h3>
                <ul>
                  {briefData.legalPrinciples.map((p, i) => (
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
