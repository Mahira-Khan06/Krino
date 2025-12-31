import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./CaseViewer.css";

import lawyerImg from "../assets/characters/lawyer.png";
import judgeImg from "../assets/characters/judge.png";
import bgImg from "../assets/courtroom_bg.jpg";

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
    if (!answer.trim() || !caseData) return;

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

  if (loading) {
    return (
      <div className="case-loading">
        <p>Loading case...</p>
      </div>
    );
  }

  if (!caseData) {
    return <p style={{ color: "white" }}>Case not found.</p>;
  }

  return (
    <div className="courtroom-wrapper">

      <div
        className="courtroom-scene"
        style={{
          backgroundImage: `url(${bgImg})`,
        }}
      >
        {/* CASE INFO */}
        <div className="case-overlay">
          <h2>{caseData.title}</h2>
          <p>{caseData.description}</p>
          <p className="case-facts">
            <strong>Facts:</strong> {caseData.facts}
          </p>
        </div>

        {/* LAWYER */}
        <div className="character lawyer">
          <img src={lawyerImg} alt="Lawyer" />
          <div className="speech-bubble">
            {judgeResponse
              ? "My argument stands as presented, Your Honour."
              : "Your Honour, the defence is ready to present its case."}
          </div>
        </div>

        {/* JUDGE */}
        <div className="character judge">
          <img src={judgeImg} alt="Judge" />

          {judgeResponse && (
            <div className="speech-bubble judge">
              <strong>{judgeResponse.verdict}</strong>
            </div>
          )}
        </div>
      </div>

      <div className="player-panel">
        <div className="player-header">You</div>

        {/* JUDGE RESPONSE */}
        {judgeResponse && (
          <div className="judge-response">
            <p><strong>Verdict:</strong> {judgeResponse.verdict}</p>
            <p>{judgeResponse.judgeComment}</p>

            {judgeResponse.missedPoints?.length > 0 && (
              <>
                <strong>Missed Points:</strong>
                <ul>
                  {judgeResponse.missedPoints.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </>
            )}

            {judgeResponse.modelAnswer && (
              <>
                <strong>Ideal Reasoning:</strong>
                <p>{judgeResponse.modelAnswer}</p>
              </>
            )}
          </div>
        )}

        {/* INPUT */}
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
      </div>
    </div>
  );
}
