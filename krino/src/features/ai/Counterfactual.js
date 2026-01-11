import React, { useState } from "react";
import "./Counterfactual.css";

export default function Counterfactual() {
  const [originalFacts, setOriginalFacts] = useState("");
  const [changedFact, setChangedFact] = useState("");
  const [analysis, setAnalysis] = useState(null);

  const generateCounterfactual = () => {
    if (!originalFacts.trim() || !changedFact.trim()) return;

    setAnalysis({
      intent:
        "Changing this fact may alter whether mens rea (intent or knowledge) can be inferred.",
      liability:
        "Liability may shift if the altered fact breaks the chain of causation or introduces justification.",
      outcome:
        "A court may reach a different verdict due to providing reasonable doubt or a lawful defense.",
      insight:
        "In law, a single factual change can collapse or strengthen the entire case theory."
    });
  };

  return (
    <div className="counter-container">
      {/* HEADER */}
      <div className="counter-header">
        <h1>🔁 Counterfactual Generator</h1>
        <p>
          Learn how lawyers test cases by changing one fact at a time to see how
          liability, intent, or outcome may completely change.
        </p>
      </div>

      {/* THEORY */}
      <div className="counter-theory">
        <h2>What is Counterfactual Legal Reasoning?</h2>
        <p>
          Counterfactual reasoning asks: <em>“What if this single fact were
          different?”</em>
        </p>

        <ul>
          <li>
            Lawyers use it to test <strong>mens rea</strong> (intent, knowledge,
            recklessness).
          </li>
          <li>
            Judges use it to evaluate <strong>causation</strong> and
            foreseeability.
          </li>
          <li>
            Examiners expect it in <strong>problem questions</strong>.
          </li>
        </ul>
      </div>

      {/* EXAMPLES */}
      <div className="counter-examples">
        <h3>Illustrative Examples</h3>

        <div className="example-box">
          <strong>Criminal Law</strong>
          <p>
            Original Fact: A strikes B with a metal rod during an argument.
          </p>
          <p className="arrow">↓ Change One Fact ↓</p>
          <p>
            Counterfactual: A believed the rod was plastic.
          </p>
          <p className="result">
            Result: Intent to cause grievous harm may fail → liability reduces.
          </p>
        </div>

        <div className="example-box">
          <strong>Tort Law</strong>
          <p>
            Original Fact: Driver speeds through a red light and hits a pedestrian.
          </p>
          <p className="arrow">↓ Change One Fact ↓</p>
          <p>
            Counterfactual: Traffic signal malfunctioned.
          </p>
          <p className="result">
            Result: Negligence may shift to authority → driver liability weakens.
          </p>
        </div>
      </div>

      {/* INPUT */}
      <div className="counter-input">
        <h3>Try It Yourself</h3>

        <textarea
          placeholder="Write the original facts of a scenario..."
          value={originalFacts}
          onChange={(e) => setOriginalFacts(e.target.value)}
        />

        <textarea
          placeholder="Change ONE fact only (this is crucial)..."
          value={changedFact}
          onChange={(e) => setChangedFact(e.target.value)}
        />

        <button onClick={generateCounterfactual}>
          Generate Legal Impact
        </button>
      </div>

      {/* RESULT */}
      {analysis && (
        <div className="counter-result">
          <h3>Counterfactual Legal Impact</h3>

          <div className="impact-box">
            <strong>Intent (Mens Rea)</strong>
            <p>{analysis.intent}</p>
          </div>

          <div className="impact-box">
            <strong>Liability</strong>
            <p>{analysis.liability}</p>
          </div>

          <div className="impact-box">
            <strong>Outcome</strong>
            <p>{analysis.outcome}</p>
          </div>

          <div className="impact-insight">
            ⚖️ <strong>Key Insight:</strong> {analysis.insight}
          </div>
        </div>
      )}
    </div>
  );
}
