import React, { useState } from "react";
import "./CaseDetail.css";

export default function CaseDetail() {

  // TEMP FAKE CASE
  const caseData = {
    id: 1,
    title: "State vs. John Doe",
    description:
      "A dispute arises regarding breach of contract between a software vendor and a client. The question is whether the breach was intentional and whether damages apply.",
    chargeType: "Civil - Contract Law",
    difficulty: "Intermediate",
    evidence: [
      { id: 1, type: "Contract Document", summary: "Signed agreement between parties." },
      { id: 2, type: "Email Thread", summary: "Communication showing disputes over deadlines." },
      { id: 3, type: "Payment Ledger", summary: "Transaction history and missing payment entries." },
    ],
  };

  const modes = ["Witness Mode", "Socratic Mode", "Legal Reasoning Mode"];
  const [selectedMode, setSelectedMode] = useState(modes[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // TEMP FAKE AI RESPONSE LOGIC
  const generateFakeReply = (message) => {
    if (selectedMode === "Witness Mode") {
      return "👤 Witness: 'I don’t clearly remember that... maybe it wasn’t my responsibility.'";
    }
    if (selectedMode === "Socratic Mode") {
      return "🧠 AI: 'Why do you believe that clause is legally binding? What evidence supports it?'";
    }
    return "⚖️ AI Legal Analysis: 'Your reasoning implies breach but lacks causation proof. Check timeline and communication intent.'";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    const reply = { sender: "ai", text: generateFakeReply(input) };

    setMessages((prev) => [...prev, userMessage, reply]);
    setInput("");
  };

  return (
    <div className="case-detail-container">

      {/* HEADER */}
      <div className="case-header">
        <h1>{caseData.title}</h1>
        <p>{caseData.description}</p>
        <span className="badge">Difficulty: {caseData.difficulty}</span>
        <span className="badge">{caseData.chargeType}</span>
      </div>

      <div className="case-layout">

        {/* LEFT SIDEBAR — EVIDENCE */}
        <div className="evidence-panel">
          <h3>Evidence</h3>
          {caseData.evidence.map((item) => (
            <div key={item.id} className="evidence-item">
              <strong>{item.type}</strong>
              <p>{item.summary}</p>
            </div>
          ))}
        </div>

        {/* RIGHT PANEL — AI CHAT */}
        <div className="ai-section">

          <div className="mode-switch">
            {modes.map((m) => (
              <button
                key={m}
                className={selectedMode === m ? "active-mode" : ""}
                onClick={() => setSelectedMode(m)}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="chat-box">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.sender === "user" ? "user" : "ai"}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              type="text"
              placeholder="Type a question or reasoning..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={handleSend}>Send</button>
          </div>

        </div>
      </div>
    </div>
  );
}
