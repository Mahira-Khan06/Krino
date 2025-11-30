import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./CaseDetail.css";

export default function CaseDetail() {
  const { id } = useParams();

  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);

  // =============================
  // Load REAL case from backend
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
  // Chat State
  // =============================
  const modes = ["Witness Mode", "Socratic Mode", "Legal Reasoning Mode"];
  const [selectedMode, setSelectedMode] = useState(modes[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  // =============================
  // Send message → Fetch AI reply
  // =============================
  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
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
          caseData: caseData,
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
        { sender: "ai", text: "⚠️ Server error — AI unavailable" },
      ]);
    }

    setSending(false);
    setInput("");
  };

  // =============================
  // Loading State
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
      
      {/* Header */}
      <div className="case-header">
        <h1>{caseData.title}</h1>
        <p>{caseData.description}</p>

        <div className="badge-row">
          <span className="badge">{caseData.domain}</span>
          <span className="badge">Difficulty: {caseData.difficulty}</span>
        </div>
      </div>

      <div className="case-layout">

        {/* Evidence Panel */}
        <div className="evidence-panel">
          <h3>Evidence</h3>
          {caseData.evidence.map((e, i) => (
            <div key={i} className="evidence-item">
              <strong>{e.type}</strong>
              <p>{e.summary}</p>
            </div>
          ))}
        </div>

        {/* Chat Section */}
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
    </div>
  );
}
