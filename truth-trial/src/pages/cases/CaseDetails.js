import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./CaseDetail.css";

export default function CaseDetail() {
  const { id } = useParams();

  // =============================
  // STATE — CASE DATA
  // =============================
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);

  // =============================
  // STATE — CHAT
  // =============================
  const modes = ["Witness Mode", "Socratic Mode", "Legal Reasoning Mode"];
  const [selectedMode, setSelectedMode] = useState(modes[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  // =============================
  // STATE — EVIDENCE ANALYZER
  // =============================
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedEvidenceText, setSelectedEvidenceText] = useState("");

  // =============================
  // LOAD REAL CASE
  // =============================
  useEffect(() => {
    fetch(`http://localhost:5000/api/cases/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCaseData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  // =============================
  // CHAT: SEND MESSAGE TO AI
  // =============================
  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    setSending(true);

    let endpoint = "";
    if (selectedMode === "Witness Mode") endpoint = "/api/ai/witness";
    if (selectedMode === "Socratic Mode") endpoint = "/api/ai/socratic";
    if (selectedMode === "Legal Reasoning Mode") endpoint = "/api/ai/legal";

    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: input,
          text: input,
          userStatement: input,
          caseData: caseData,
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: data.reply || "⚠️ No AI reply" },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "⚠️ AI unavailable" },
      ]);
    }

    setSending(false);
    setInput("");
  };

  // =============================
  // AI EVIDENCE ANALYZER
  // =============================
  const analyzeEvidence = async (ev) => {
    setSelectedEvidenceText(ev.summary);
    setShowAnalysis(true);
    setAnalyzing(true);

    try {
      const res = await fetch("http://localhost:5000/api/ai/analyze-evidence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          evidenceText: ev.summary,
          caseContext: caseData,
        }),
      });

      const data = await res.json();
      setAnalysisData(data);
    } catch (err) {
      setAnalysisData({
        summary: "AI failed to analyze this evidence.",
      });
    }

    setAnalyzing(false);
  };

  // =============================
  // LOADING STATES
  // =============================
  if (loading)
    return <h2 style={{ padding: 40, color: "white" }}>Loading case...</h2>;

  if (!caseData)
    return (
      <h2 style={{ padding: 40, color: "white" }}>
        ❌ Case not found (ID: {id})
      </h2>
    );

  // =============================
  // MAIN RENDER
  // =============================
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
      </div>

      <div className="case-layout">
        {/* LEFT — EVIDENCE */}
        <div className="evidence-panel">
          <h3>Evidence</h3>
          {caseData.evidence.map((e, i) => (
            <div key={i} className="evidence-item">
              <strong>{e.type}</strong>
              <p>{e.summary}</p>

              {/* AI ANALYZE BUTTON */}
              <button className="analyze-btn" onClick={() => analyzeEvidence(e)}>
                Analyze with AI
              </button>
            </div>
          ))}
        </div>

        {/* RIGHT — AI CHAT */}
        <div className="ai-section">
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

      {/* =============================
          AI EVIDENCE ANALYSIS MODAL
      ============================= */}
      {showAnalysis && (
        <div className="analysis-modal">
          <div className="analysis-box">
            <button
              className="close-modal"
              onClick={() => setShowAnalysis(false)}
            >
              ✖
            </button>

            <h2>AI Evidence Analysis</h2>

            {analyzing && <p className="loading-text">🔍 Analyzing...</p>}

            {!analyzing && analysisData && (
              <>
                <h3>Summary</h3>
                <p>{analysisData.summary}</p>

                <h3>Key Facts</h3>
                <ul>
                  {analysisData.keyFacts?.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>

                <h3>Contradictions</h3>
                <ul>
                  {analysisData.contradictions?.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>

                <h3>Legal Weight</h3>
                <p className="weight-score">{analysisData.legalWeight}/10</p>

                <h3>Suggested Follow-Ups</h3>
                <ul>
                  {analysisData.followUps?.map((q, i) => (
                    <li key={i}>{q}</li>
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
