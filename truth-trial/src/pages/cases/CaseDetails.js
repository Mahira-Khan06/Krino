import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "./CaseDetail.css";

export default function CaseDetail() {
  const { id } = useParams();

  // =========================
  // 🔥 TEMP FAKE CASE DATABASE
  // =========================
  const CASES = {
    1: {
      id: 1,
      title: "State vs. John Doe",
      description:
        "A dispute arises regarding breach of contract between a software vendor and a client.",
      chargeType: "Civil - Contract Law",
      difficulty: "Intermediate",
      evidence: [
        { id: 1, type: "Contract Document", summary: "Signed agreement between parties." },
        { id: 2, type: "Email Thread", summary: "Communication showing disputes over deadlines." },
        { id: 3, type: "Payment Ledger", summary: "Transaction history issues." },
      ],
    },

    2: {
      id: 2,
      title: "The Broken Window Case",
      description: "A shop window shattered at 4AM — intentional or negligence?",
      chargeType: "Civil Damage Claim",
      difficulty: "Easy",
      evidence: [
        { id: 1, type: "CCTV Clip", summary: "Blurry silhouette near shop." },
        { id: 2, type: "Brick Fragment", summary: "Brick piece found inside store." },
      ],
    },

    3: {
      id: 3,
      title: "Library Restricted Book Case",
      description: "A rare book vanished from the restricted library section.",
      chargeType: "Property / Theft Inquiry",
      difficulty: "Easy",
      evidence: [
        { id: 1, type: "Access Log", summary: "Only 3 people accessed room." },
        { id: 2, type: "Shelf Photo", summary: "Empty spot where book was kept." },
        { id: 3, type: "Key Register", summary: "Shows who signed out the key." },
      ],
    },
  };

  // 🎯 Load case FIRST (but no return yet)
  const caseData = CASES[id];

  // =========================
  // 🔥 HOOKS MUST BE HERE BEFORE ANY RETURN
  // =========================
  const modes = ["Witness Mode", "Socratic Mode", "Legal Reasoning Mode"];
  const [selectedMode, setSelectedMode] = useState(modes[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // Fake AI
  const generateFakeReply = () => {
    if (selectedMode === "Witness Mode") {
      return "👤 Witness: 'I don't clearly remember that... maybe it wasn’t my responsibility.'";
    }
    if (selectedMode === "Socratic Mode") {
      return "🧠 AI: 'Why do you believe that clause is binding? What evidence supports it?'";
    }
    return "⚖️ AI: 'Your reasoning shows breach but lacks causation proof. Examine intent and timeline.'";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: input },
      { sender: "ai", text: generateFakeReply() },
    ]);

    setInput("");
  };

  // =========================
  // NOW YOU CAN SAFELY RETURN
  // =========================
  if (!caseData) {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Case Not Found</h1>
        <p>No case exists with ID {id}</p>
      </div>
    );
  }

  return (
    <div className="case-detail-container">
      {/* HEADER */}
      <div className="case-header">
        <h1>{caseData.title}</h1>
        <p>{caseData.description}</p>
        <div className="badge-row">
          <span className="badge">{caseData.chargeType}</span>
          <span className="badge">Difficulty: {caseData.difficulty}</span>
        </div>
      </div>

      <div className="case-layout">
        {/* EVIDENCE SIDEBAR */}
        <div className="evidence-panel">
          <h3>Evidence</h3>
          {caseData.evidence.map((item) => (
            <div key={item.id} className="evidence-item">
              <strong>{item.type}</strong>
              <p>{item.summary}</p>
            </div>
          ))}
        </div>

        {/* AI CHAT */}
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
            {messages.map((msg, i) => (
              <div key={i} className={`chat-message ${msg.sender}`}>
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
