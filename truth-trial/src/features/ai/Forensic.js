import React, { useState } from "react";
import "./Forensic.css";

export default function Forensic() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const handleAnalyze = () => {
    setResult({
      contradictions: ["Placeholder contradiction example."],
      probativeWeight: "Medium (placeholder)",
      followUps: ["Ask witness about timeline inconsistency."]
    });
  };

  return (
    <div className="forensic-container">
      <h1>Forensic Reasoner</h1>
      <p>Analyze evidence to uncover contradictions or insights.</p>

      <textarea
        className="forensic-input"
        placeholder="Paste evidence text here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button className="forensic-btn" onClick={handleAnalyze}>
        Analyze Evidence
      </button>

      {result && (
        <div className="forensic-output">
          <h2>Analysis Result (Placeholder)</h2>
          <p><strong>Contradictions:</strong> {result.contradictions.join(", ")}</p>
          <p><strong>Probative Weight:</strong> {result.probativeWeight}</p>
          <p><strong>Suggested Follow-ups:</strong> {result.followUps.join(", ")}</p>
        </div>
      )}
    </div>
  );
}
