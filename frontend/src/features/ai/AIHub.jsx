import React, { useState } from "react";
import "./AIHub.css";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";

const TOOLS = [
  { key: "forensic", icon: "🔍", title: "Forensic Reasoner", blurb: "Test evidence for contradictions, reliability, relevance, and probative value." },
  { key: "counterfactual", icon: "🔁", title: "Counterfactual Generator", blurb: "See how changing one fact can flip liability, intent, or outcome." },
  { key: "summarizer", icon: "📝", title: "Auto-Summarizer", blurb: "Turn long legal text into a crisp, court-usable summary." },
  { key: "timeline", icon: "⏱", title: "Evidence Timeline Builder", blurb: "Sequence events to expose contradictions and gaps." },
];

export default function AIHub() {
  const [active, setActive] = useState(null);
  const { isLoggedIn } = useAuth();

  return (
    <div className="aihub-container">
      {!active && (
        <>
          <h1 className="aihub-title">AI Legal Training Tools</h1>
          <p className="aihub-subtitle">
            Learn how lawyers think, analyze, and structure arguments using AI tools.
          </p>
          {!isLoggedIn && (
            <p className="aihub-subtitle" style={{ color: "#e8c872", fontSize: 14 }}>
              Log in to actually run these tools — browsing the cards is fine as a guest.
            </p>
          )}
          <div className="aihub-grid">
            {TOOLS.map((t) => (
              <div key={t.key} className="aihub-card" onClick={() => setActive(t.key)}>
                <h3>{t.icon} {t.title}</h3>
                <p>{t.blurb}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {active === "forensic" && <Forensic onBack={() => setActive(null)} />}
      {active === "counterfactual" && <Counterfactual onBack={() => setActive(null)} />}
      {active === "summarizer" && <Summarizer onBack={() => setActive(null)} />}
      {active === "timeline" && <Timeline onBack={() => setActive(null)} />}
    </div>
  );
}

function BackLink({ onBack }) {
  return <div className="aihub-back" onClick={onBack}>← Back to AI Hub</div>;
}

function ResultBox({ label, text }) {
  return (
    <div className="tool-result-box">
      <strong>{label}</strong>
      <p>{text}</p>
    </div>
  );
}

function Forensic({ onBack }) {
  const [evidenceText, setEvidenceText] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!evidenceText.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/ai/tools", { tool: "forensic", evidenceText }, { auth: true });
      setResult(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <BackLink onBack={onBack} />
      <div className="tool-header">
        <h1>🔍 Forensic Reasoner</h1>
        <p>Learn how lawyers evaluate evidence by testing credibility, relevance, contradictions, and probative value — exactly how courts do.</p>
      </div>

      <div className="tool-panel">
        <h2>How Lawyers Think About Evidence</h2>
        <ul>
          <li><strong>Reliability:</strong> Is the source trustworthy, unbiased, and capable of accurate observation?</li>
          <li><strong>Relevance:</strong> Does this evidence actually relate to a fact in dispute?</li>
          <li><strong>Contradictions:</strong> Does this conflict with other evidence or internal statements?</li>
          <li><strong>Probative Value:</strong> How strongly does it prove or disprove a legal issue?</li>
        </ul>
      </div>

      <div className="tool-panel tool-input">
        <h3>Practice Evidence Analysis</h3>
        <textarea
          placeholder="Paste any statement, testimony, or piece of evidence here…"
          value={evidenceText}
          onChange={(e) => setEvidenceText(e.target.value)}
        />
        <button className="tool-run-btn" onClick={analyze} disabled={loading || !evidenceText.trim()}>
          {loading ? "Analyzing…" : "Analyze Evidence"}
        </button>

        {error && <div className="tool-error">{error}</div>}

        {result && (
          <div className="tool-result">
            <ResultBox label="Reliability" text={result.reliability} />
            <ResultBox label="Relevance" text={result.relevance} />
            <ResultBox label="Contradictions" text={result.contradictions} />
            <ResultBox label="Probative Value" text={result.probative} />
            <ResultBox label="Legal Insight" text={result.legalInsight} />
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------- COUNTERFACTUAL ---------------- 
function Counterfactual({ onBack }) {
  const [originalFacts, setOriginalFacts] = useState("");
  const [changedFact, setChangedFact] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!originalFacts.trim() || !changedFact.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/ai/tools", { tool: "counterfactual", originalFacts, changedFact }, { auth: true });
      setResult(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <BackLink onBack={onBack} />
      <div className="tool-header">
        <h1>🔁 Counterfactual Generator</h1>
        <p>Learn how lawyers test cases by changing one fact at a time to see how liability, intent, or outcome may completely change.</p>
      </div>

      <div className="tool-panel">
        <h2>What is Counterfactual Legal Reasoning?</h2>
        <p style={{ color: "#ccc" }}>Counterfactual reasoning asks: <em>"What if this single fact were different?"</em></p>
        <ul>
          <li>Lawyers use it to test <strong>mens rea</strong> (intent, knowledge, recklessness).</li>
          <li>Judges use it to evaluate <strong>causation</strong> and foreseeability.</li>
          <li>Examiners expect it in <strong>problem questions</strong>.</li>
        </ul>
      </div>

      <div className="tool-panel tool-input">
        <h3>Try It Yourself</h3>
        <textarea
          placeholder="Write the original facts of a scenario…"
          value={originalFacts}
          onChange={(e) => setOriginalFacts(e.target.value)}
        />
        <textarea
          placeholder="Change ONE fact only (this is crucial)…"
          value={changedFact}
          onChange={(e) => setChangedFact(e.target.value)}
        />
        <button className="tool-run-btn" onClick={generate} disabled={loading || !originalFacts.trim() || !changedFact.trim()}>
          {loading ? "Generating…" : "Generate Legal Impact"}
        </button>

        {error && <div className="tool-error">{error}</div>}

        {result && (
          <div className="tool-result">
            <ResultBox label="Intent (Mens Rea)" text={result.intent} />
            <ResultBox label="Liability" text={result.liability} />
            <ResultBox label="Outcome" text={result.outcome} />
            <ResultBox label="Key Insight" text={result.insight} />
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------- SUMMARIZER ---------------- 
function Summarizer({ onBack }) {
  const [inputText, setInputText] = useState("");
  const [style, setStyle] = useState("irac");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/ai/tools", { tool: "summarizer", text: inputText, style }, { auth: true });
      setResult(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <BackLink onBack={onBack} />
      <div className="tool-header">
        <h1>📝 Auto-Summarizer</h1>
        <p>Learn how lawyers convert long, messy legal text into crisp, court-usable summaries.</p>
      </div>

      <div className="tool-panel">
        <h2>Why Legal Summarization Matters</h2>
        <ul>
          <li>Judges do not read everything — they scan.</li>
          <li>Good summaries control how a case is understood.</li>
          <li>Bad summaries lose cases, even with good facts.</li>
        </ul>
      </div>

      <div className="tool-panel tool-input">
        <h3>Select Summary Style</h3>
        <div className="tool-style-buttons">
          {[["irac", "IRAC"], ["bullet", "Bullet"], ["court", "Court Note"]].map(([k, label]) => (
            <button key={k} className={style === k ? "active" : ""} onClick={() => setStyle(k)}>
              {label}
            </button>
          ))}
        </div>

        <textarea
          placeholder="Paste long legal text, judgment excerpt, witness statement, or problem question…"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button className="tool-run-btn" onClick={generate} disabled={loading || !inputText.trim()}>
          {loading ? "Summarizing…" : "Generate Summary"}
        </button>

        {error && <div className="tool-error">{error}</div>}

        {result && (
          <div className="tool-result">
            <h3 style={{ color: "#f2c94c" }}>{result.title}</h3>
            <ul>{(result.content || []).map((line, i) => <li key={i} style={{ color: "#ddd", marginBottom: 6 }}>{line}</li>)}</ul>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------- TIMELINE ----------------
function Timeline({ onBack }) {
  const [events, setEvents] = useState([
    { time: "15:10", text: "Accused enters the building" },
    { time: "15:25", text: "Witness claims accused was elsewhere" },
    { time: "15:40", text: "CCTV records movement near crime scene" },
    { time: "16:00", text: "Incident discovered" },
  ]);
  const [newTime, setNewTime] = useState("");
  const [newText, setNewText] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const addEvent = () => {
    if (!newTime.trim() || !newText.trim()) return;
    setEvents([...events, { time: newTime, text: newText }]);
    setNewTime("");
    setNewText("");
  };

  const analyze = async () => {
    setLoading(true);
    setError("");
    try {
      const sorted = [...events].sort((a, b) => a.time.localeCompare(b.time));
      setEvents(sorted);
      const res = await api.post("/ai/tools", { tool: "timeline", events: sorted }, { auth: true });
      setResult(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <BackLink onBack={onBack} />
      <div className="tool-header">
        <h1>⏱ Evidence Timeline Builder</h1>
        <p>Learn how chronological sequencing exposes lies, contradictions, and weak prosecution narratives.</p>
      </div>

      <div className="tool-panel">
        <h2>Why Timelines Matter in Law</h2>
        <ul>
          <li>Facts alone don't win cases — order does.</li>
          <li>Contradictions appear only when events are sequenced.</li>
          <li>Judges trust timelines more than narratives.</li>
          <li>A broken timeline = reasonable doubt.</li>
        </ul>
      </div>

      <div className="tool-panel tool-input">
        <h3>Build Your Timeline</h3>

        <div className="timeline-list">
          {events.map((e, i) => (
            <div key={i} className="timeline-item">
              <span className="time">{e.time}</span>
              <span className="event">{e.text}</span>
            </div>
          ))}
        </div>

        <div className="timeline-add-row">
          <input
            className="time-input"
            placeholder="HH:MM"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
          />
          <input
            className="text-input"
            placeholder="Event description"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addEvent()}
          />
          <button className="tool-run-btn" onClick={addEvent}>Add</button>
        </div>

        <button className="tool-run-btn" onClick={analyze} disabled={loading || events.length < 2}>
          {loading ? "Analyzing…" : "Sort & Analyze Timeline"}
        </button>

        {error && <div className="tool-error">{error}</div>}

        {result && (
          <div className="tool-result">
            <ResultBox label="Legal Insight" text={result.analysis} />
            <ResultBox label="Lawyer Tip" text={result.tip} />
          </div>
        )}
      </div>
    </div>
  );
}
