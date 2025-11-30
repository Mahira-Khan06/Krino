import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./CaseDetail.css";

export default function CaseDetail() {
  const { id } = useParams();

  // CASE DATA FROM BACKEND
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);

  // CHAT STATES
  const modes = ["Witness Mode", "Socratic Mode", "Legal Reasoning Mode"];
  const [selectedMode, setSelectedMode] = useState(modes[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  // CASE BRIEF STATES
  const [briefLoading, setBriefLoading] = useState(false);
  const [showBrief, setShowBrief] = useState(false);
  const [briefData, setBriefData] = useState(null);

  // ==========================================================
  // 1. LOAD CASE FROM BACKEND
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
  // 2. SEND MESSAGE → AI ENDPOINT BASED ON MODE
  // ==========================================================
  const handleSend = async () => {
    if (!input.trim() || !caseData) return;

    setMessages((prev) => [...prev, { sender: "user", text: input }]);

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
  // 3. GENERATE CASE BRIEF (IRAC + BULLETS)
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
  // 4. PAGE LOADING STATES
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
  // 5. MAIN PAGE RENDER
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

        {/* LEFT — EVIDENCE */}
        <div className="evidence-panel">
          <h3>Evidence</h3>
          {caseData.evidence.map((e, i) => (
            <div key={i} className="evidence-item">
              <strong>{e.type}</strong>
              <p>{e.summary}</p>
            </div>
          ))}
        </div>

        {/* RIGHT — AI CHAT */}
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

            {sending && (
              <div className="chat-message ai">⌛ AI thinking...</div>
            )}
          </div>

          {/* INPUT BAR */}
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
        </div>
      </div>

      {/* ==========================================================
          CASE BRIEF MODAL (IRAC, bullets, principles)
      ========================================================== */}
      {showBrief && (
        <div className="analysis-modal">
          <div className="analysis-box">
            <button className="close-modal" onClick={() => setShowBrief(false)}>
              ✖
            </button>

            <h2>⚖️ AI Case Brief</h2>

            {briefLoading && <p className="loading-text">⏳ Generating brief...</p>}

            {!briefLoading && briefData && (
              <>
                <h3>🔹 Key Bullet Summary</h3>
                <ul>
                  {briefData.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>

                <h3>🧠 IRAC Breakdown</h3>
                <p><strong>Issue:</strong> {briefData.irac.issue}</p>
                <p><strong>Rule:</strong> {briefData.irac.rule}</p>
                <p><strong>Application:</strong> {briefData.irac.application}</p>
                <p><strong>Conclusion:</strong> {briefData.irac.conclusion}</p>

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
