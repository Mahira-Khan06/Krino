import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./CaseDetail.css";

export default function CaseDetail() {
  const { id } = useParams();
  const [caseData, setCaseData] = useState(null);

  // Load REAL case from backend
  useEffect(() => {
    fetch(`http://localhost:5000/api/cases/${id}`)
      .then((res) => res.json())
      .then((data) => setCaseData(data))
      .catch((err) => console.error(err));
  }, [id]);

  // AI Chat Stuff
  const modes = ["Witness Mode", "Socratic Mode", "Legal Reasoning Mode"];
  const [selectedMode, setSelectedMode] = useState(modes[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const fakeReply = () => {
    if (selectedMode === "Witness Mode")
      return "👤 Witness: I might have seen someone suspicious...";
    if (selectedMode === "Socratic Mode")
      return "🧠 AI: Why do you think that fact is important?";
    return "⚖️ AI: Your reasoning needs more focus on causation.";
  };

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((p) => [
      ...p,
      { sender: "user", text: input },
      { sender: "ai", text: fakeReply() },
    ]);
    setInput("");
  };

  if (!caseData) return <h2 style={{ padding: 40 }}>Loading case...</h2>;

  return (
    <div className="case-detail-container">

      <div className="case-header">
        <h1>{caseData.title}</h1>
        <p>{caseData.description}</p>
        <div className="badge-row">
          <span className="badge">{caseData.domain}</span>
          <span className="badge">Difficulty: {caseData.difficulty}</span>
        </div>
      </div>

      <div className="case-layout">

        {/* Evidence */}
        <div className="evidence-panel">
          <h3>Evidence</h3>
          {caseData.evidence.map((e, i) => (
            <div key={i} className="evidence-item">
              <strong>{e.type}</strong>
              <p>{e.summary}</p>
            </div>
          ))}
        </div>

        {/* Chat */}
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
          </div>

          <div className="chat-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}
