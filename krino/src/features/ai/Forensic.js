import React, { useState } from "react";
import "./Forensic.css";

export default function Forensic() {
  const [evidenceText, setEvidenceText] = useState("");
  const [analysis, setAnalysis] = useState(null);

  const analyzeEvidence = () => {
    if (!evidenceText.trim()) return;

    setAnalysis({
      reliability: "Assess whether the source is consistent, unbiased, and capable of accurate perception.",
      relevance: "Determine whether the evidence directly relates to a fact in issue.",
      contradictions:
        "Check for internal inconsistencies or conflicts with other known facts.",
      probative:
        "Evaluate how strongly this evidence proves or disproves a material fact.",
      legalInsight:
        "Even credible evidence may fail if relevance or probative value is weak."
    });
  };

  return (
    <div className="forensic-container">
      {/* HEADER */}
      <div className="forensic-header">
        <h1>🔍 Forensic Reasoner</h1>
        <p>
          Learn how lawyers evaluate evidence by testing credibility, relevance,
          contradictions, and probative value — exactly how courts do.
        </p>
      </div>

      {/* THEORY PANEL */}
      <div className="forensic-theory">
        <h2>How Lawyers Think About Evidence</h2>

        <ul>
          <li>
            <strong>Reliability:</strong> Is the source trustworthy, unbiased,
            and capable of accurate observation?
          </li>
          <li>
            <strong>Relevance:</strong> Does this evidence actually relate to a
            fact in dispute?
          </li>
          <li>
            <strong>Contradictions:</strong> Does this conflict with other
            evidence or internal statements?
          </li>
          <li>
            <strong>Probative Value:</strong> How strongly does it prove or
            disprove a legal issue?
          </li>
        </ul>
      </div>

      {/* INPUT */}
      <div className="forensic-input">
        <h3>Practice Evidence Analysis</h3>

        <textarea
          placeholder="Paste any statement, testimony, or piece of evidence here..."
          value={evidenceText}
          onChange={(e) => setEvidenceText(e.target.value)}
        />

        <button onClick={analyzeEvidence}>Analyze Evidence</button>
      </div>

      {/* ANALYSIS RESULT */}
      {analysis && (
        <div className="forensic-result">
          <h3>Forensic Breakdown</h3>

          <div className="analysis-box">
            <strong>Reliability</strong>
            <p>{analysis.reliability}</p>
          </div>

          <div className="analysis-box">
            <strong>Relevance</strong>
            <p>{analysis.relevance}</p>
          </div>

          <div className="analysis-box">
            <strong>Contradictions</strong>
            <p>{analysis.contradictions}</p>
          </div>

          <div className="analysis-box">
            <strong>Probative Value</strong>
            <p>{analysis.probative}</p>
          </div>

          <div className="analysis-insight">
            ⚖️ <strong>Legal Insight:</strong> {analysis.legalInsight}
          </div>
        </div>
      )}
    </div>
  );
}
