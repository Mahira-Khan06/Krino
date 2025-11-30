import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./CaseDetail.css";

export default function CaseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // ============================
  // 🔒 AUTH STATE (HOOK MUST BE FIRST)
  // ============================
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // ============================
  // 🎯 CASE MODES (HOOKS)
  // ============================
  const modes = ["Witness Mode", "Socratic Mode", "Legal Reasoning Mode"];
  const [selectedMode, setSelectedMode] = useState(modes[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // ============================
  // 🔥 AUTH CHECK (NO RETURN HERE)
  // ============================
  useEffect(() => {
    const token = localStorage.getItem("tt_token");

    if (token) {
      setIsAuthenticated(true);
      setIsAuthChecked(true);
    } else {
      setIsAuthenticated(false);
      setIsAuthChecked(true);
      navigate("/login"); // redirect AFTER hook runs
    }
  }, [navigate]);

  // ============================
  // 🔥 CASE DATABASE
  // ============================
  const CASES = {
    1: {
      id: 1,
      title: "State vs. John Doe",
      description:
        "A dispute arises regarding a breach of contract between a software vendor and a client.",
      chargeType: "Civil - Contract Law",
      difficulty: "Intermediate",
      evidence: [
        { id: 1, type: "Contract Document", summary: "Signed agreement between parties." },
        { id: 2, type: "Email Thread", summary: "Disputes over deadlines." },
        { id: 3, type: "Payment Ledger", summary: "Missing payment entries." }
      ]
    },

    2: {
      id: 2,
      title: "The Broken Window Case",
      description: "A shop window shattered at 4AM — intentional or negligence?",
      chargeType: "Civil Damage Claim",
      difficulty: "Easy",
      evidence: [
        { id: 1, type: "CCTV Clip", summary: "Blurry silhouette near shop." },
        { id: 2, type: "Brick Fragment", summary: "Brick piece found inside." }
      ]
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
        { id: 3, type: "Key Register", summary: "Shows who signed out the key." }
      ]
    }
  };

  const caseData = CASES[id];

  // ============================
  // 🔥 AI FAKE RESPONSE
  // ============================
  const generateFakeReply = () => {
    if (selectedMode === "Witness Mode") {
      return "👤 Witness: 'I’m not totally sure… maybe it wasn’t my responsibility.'";
    }
    if (selectedMode === "Socratic Mode") {
      return "🧠 AI: 'Why do you assume this clause is binding? What evidence supports that?'";
    }
    return "⚖️ AI: 'Reasoning shows breach but lacks causation. Examine intent and timeline.'";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: input },
      { sender: "ai", text: generateFakeReply() }
    ]);

    setInput("");
  };

  // ============================
  // ONLY NOW WE CAN RETURN UI
  // ============================
  if (!isAuthChecked) {
    return (
      <div style={{ color: "white", padding: "40px", textAlign: "center" }}>
        Checking access…
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // redirect already handled
  }

  if (!caseData) {
    return (
      <div style={{ padding: "40px", color: "white" }}>
        <h1>Case Not Found</h1>
        <p>No case exists with ID {id}</p>
      </div>
    );
  }

  return (
    <div className="case-detail-container">
      <div className="case-header">
        <h1>{caseData.title}</h1>
        <p>{caseData.description}</p>

        <div className="badge-row">
          <span className="badge">{caseData.chargeType}</span>
          <span className="badge">Difficulty: {caseData.difficulty}</span>
        </div>
      </div>

      <div className="case-layout">

        {/* LEFT — EVIDENCE */}
        <div className="evidence-panel">
          <h3>Evidence</h3>
          {caseData.evidence.map((ev) => (
            <div key={ev.id} className="evidence-item">
              <strong>{ev.type}</strong>
              <p>{ev.summary}</p>
            </div>
          ))}
        </div>

        {/* RIGHT — CHAT */}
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
