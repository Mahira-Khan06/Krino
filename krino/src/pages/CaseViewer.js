import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./CaseViewer.css";

import lawyerImg from "../assets/characters/lawyer.png";
import judgeImg from "../assets/characters/judge.png";
import suspectImg from "../assets/characters/suspect.png";

import bgImg from "../assets/courtroom_bg.jpg";

// Evidence icons
import docIcon from "../assets/characters/file.png";
import camIcon from "../assets/characters/witness.png";
import fileIcon from "../assets/characters/evidence.png";
import clueIcon from "../assets/characters/clue.png";

const API_BASE = "http://localhost:5000/api/cases";

export default function CaseViewer() {
  const { id } = useParams();

  const [caseData, setCaseData] = useState(null);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [judgeResponse, setJudgeResponse] = useState(null);

  useEffect(() => {
    async function fetchCase() {
      try {
        const res = await fetch(`${API_BASE}/${id}`);
        const data = await res.json();
        setCaseData(data);
      } catch (err) {
        console.error("Failed to load case", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCase();
  }, [id]);

  const submitAnswer = async () => {
    if (!answer.trim()) return;
    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE}/evaluate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseId: caseData._id,
          userAnswer: answer,
        }),
      });

      const data = await res.json();
      setJudgeResponse(data);
    } catch (err) {
      console.error("Submission failed", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="case-loading">Loading case...</div>;
  if (!caseData) return <p>Case not found.</p>;

  return (
    <div className="courtroom-wrapper">
      {/* LEFT COURTROOM */}
      <div
        className="courtroom-scene"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        {/* CASE INFO */}
        <div className="case-overlay">
          <h2>{caseData.title}</h2>
          <p>{caseData.description}</p>
          <p className="case-facts">
            <strong>Facts:</strong> {caseData.facts}
          </p>
        </div>

        {/* EVIDENCE ICONS */}
        <div className="evidence-icons">
          {[docIcon, camIcon, fileIcon, clueIcon].map((icon, i) => (
            <img key={i} src={icon} alt="evidence" />
          ))}
        </div>

        {/* CHARACTERS */}
        <div className="character lawyer">
          <img src={lawyerImg} alt="Lawyer" />
          <div className="speech-bubble">
            Your honour, the defence is ready to present its case.
          </div>
        </div>

        <div className="character suspect">
          <img src={suspectImg} alt="Suspect" />
          <div className="suspect-label">Suspect</div>
        </div>

        <div className="character judge">
          <img src={judgeImg} alt="Judge" />
          {judgeResponse && (
            <div className="speech-bubble judge">
              {judgeResponse.verdict}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="player-panel">
        <div className="player-header">You</div>

        {!judgeResponse && (
          <div className="player-chat">
            <textarea
              placeholder="Type your argument here..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
            <button onClick={submitAnswer} disabled={submitting}>
              {submitting ? "Submitting..." : "Present Argument"}
            </button>
          </div>
        )}

        {judgeResponse && (
          <div className="judge-response">
            <strong>Verdict:</strong> {judgeResponse.verdict}
            <p>{judgeResponse.judgeComment}</p>
          </div>
        )}
      </div>
    </div>
  );
}
