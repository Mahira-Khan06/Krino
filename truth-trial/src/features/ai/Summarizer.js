import React, { useState } from "react";
import "./Summarizer.css";

export default function Summarizer() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");

  const summarize = () => {
    setSummary("This is a placeholder summary of your text.");
  };

  return (
    <div className="summ-container">
      <h1>Auto-Summarizer</h1>
      <p>Convert complex text into simple summaries.</p>

      <textarea
        className="summ-input"
        placeholder="Paste long text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="summ-btn" onClick={summarize}>
        Summarize
      </button>

      {summary && <div className="summ-output">{summary}</div>}
    </div>
  );
}
