import { useNavigate } from "react-router-dom";
import "./AIHub.css";

export default function AIHub() {
  const navigate = useNavigate();

  return (
    <div className="aihub-container">
      <h1 className="aihub-title">AI Legal Training Tools</h1>
      <p className="aihub-subtitle">
        Learn how lawyers think, analyze, and structure arguments using guided AI tools.
      </p>

      <div className="aihub-grid">

        <div className="aihub-card" onClick={() => navigate("/ai/forensic")}>
          <h3>🔍 Forensic Reasoner</h3>
          <p>
            Learn how lawyers test evidence for contradictions, reliability,
            relevance, and probative value.
          </p>
        </div>

        <div className="aihub-card" onClick={() => navigate("/ai/counterfactual")}>
          <h3>🔁 Counterfactual Generator</h3>
          <p>
            Understand how changing a single fact can completely alter
            liability, intent, or outcome.
          </p>
        </div>

        <div className="aihub-card" onClick={() => navigate("/ai/summarizer")}>
          <h3>📝 Auto-Summarizer</h3>
          <p>
            Practice converting long legal text into crisp,
            court-usable summaries.
          </p>
        </div>

        <div className="aihub-card" onClick={() => navigate("/ai/timeline")}>
          <h3>⏱ Evidence Timeline Builder</h3>
          <p>
            Learn how chronological sequencing exposes inconsistencies
            and strengthens arguments.
          </p>
        </div>

      </div>
    </div>
  );
}
