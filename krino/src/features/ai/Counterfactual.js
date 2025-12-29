import React, { useState } from "react";
import "./Counterfactual.css";

export default function Counterfactual() {
  const [fact, setFact] = useState("");
  const [output, setOutput] = useState("");

  const generate = () => {
    setOutput("If this fact changed, the alternate scenario might be: ... (placeholder)");
  };

  return (
    <div className="counter-container">
      <h1>Counterfactual Generator</h1>
      <p>Explore alternate realities by modifying a fact.</p>

      <textarea
        className="counter-input"
        placeholder="Enter the fact you want to modify..."
        value={fact}
        onChange={(e) => setFact(e.target.value)}
      />

      <button onClick={generate} className="counter-btn">
        Generate Alternate Scenario
      </button>

      {output && <div className="counter-output">{output}</div>}
    </div>
  );
}
