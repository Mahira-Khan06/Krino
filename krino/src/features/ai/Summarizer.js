import React, { useState } from "react";
import "./Summarizer.css";

export default function Summarizer() {
  const [inputText, setInputText] = useState("");
  const [style, setStyle] = useState("irac");
  const [summary, setSummary] = useState(null);

  const generateSummary = () => {
    if (!inputText.trim()) return;

    let output = {};

    if (style === "irac") {
      output = {
        title: "IRAC Summary",
        content: [
          "Issue: Identify the central legal question raised by the facts.",
          "Rule: State the relevant legal rule or principle.",
          "Application: Apply the rule to the facts concisely.",
          "Conclusion: Reach a reasoned outcome."
        ]
      };
    }

    if (style === "bullet") {
      output = {
        title: "Bullet Summary",
        content: [
          "Key facts distilled into essential points",
          "Only legally relevant information retained",
          "Removes emotional and narrative clutter",
          "Designed for quick courtroom reference"
        ]
      };
    }

    if (style === "court") {
      output = {
        title: "Court-Usable Note",
        content: [
          "Chronology of material facts",
          "Parties involved and their roles",
          "Disputed points highlighted",
          "Relief sought or legal consequence"
        ]
      };
    }

    setSummary(output);
  };

  return (
    <div className="summarizer-container">
      {/* HEADER */}
      <div className="summarizer-header">
        <h1>📝 Auto-Summarizer</h1>
        <p>
          Learn how lawyers convert long, messy legal text into crisp,
          court-usable summaries.
        </p>
      </div>

      {/* THEORY */}
      <div className="summarizer-theory">
        <h2>Why Legal Summarization Matters</h2>
        <ul>
          <li>Judges do not read everything — they scan.</li>
          <li>Good summaries control how a case is understood.</li>
          <li>Bad summaries lose cases, even with good facts.</li>
        </ul>
      </div>

      {/* STYLE SELECT */}
      <div className="summarizer-style">
        <h3>Select Summary Style</h3>
        <div className="style-buttons">
          <button
            className={style === "irac" ? "active" : ""}
            onClick={() => setStyle("irac")}
          >
            IRAC
          </button>
          <button
            className={style === "bullet" ? "active" : ""}
            onClick={() => setStyle("bullet")}
          >
            Bullet
          </button>
          <button
            className={style === "court" ? "active" : ""}
            onClick={() => setStyle("court")}
          >
            Court Note
          </button>
        </div>
      </div>

      {/* INPUT */}
      <div className="summarizer-input">
        <textarea
          placeholder="Paste long legal text, judgment excerpt, witness statement, or problem question..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button onClick={generateSummary}>
          Generate Summary
        </button>
      </div>

      {/* OUTPUT */}
      {summary && (
        <div className="summarizer-output">
          <h3>{summary.title}</h3>
          <ul>
            {summary.content.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>

          <div className="summarizer-tip">
            ⚖️ <strong>Lawyer Tip:</strong> A good summary is not shorter —
            it is <em>selective</em>.
          </div>
        </div>
      )}
    </div>
  );
}
