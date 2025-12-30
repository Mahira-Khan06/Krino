import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import lawyerImg from "../assets/characters/lawyer.png";
import judgeImg from "../assets/characters/judge.png";
import bgImg from "../assets/characters/courtroom.png";

const API_BASE = "http://localhost:5000/api/cases";

export default function CaseViewer() {
  const { id } = useParams();

  const [caseData, setCaseData] = useState(null);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [judgeResponse, setJudgeResponse] = useState(null);

  // ----------------------------
  // FETCH CASE
  // ----------------------------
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

  // ----------------------------
  // SUBMIT ANSWER
  // ----------------------------
  const submitAnswer = async () => {
    if (!answer.trim()) return;

    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE}/evaluate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseId: caseData._id,
          userAnswer: answer
        })
      });

      const data = await res.json();
      setJudgeResponse(data);
    } catch (err) {
      console.error("Submission failed", err);
    } finally {
      setSubmitting(false);
    }
  };

  // ----------------------------
  // LOADING
  // ----------------------------
  if (loading) {
    return (
      <div className="case-loading">
        <p>Loading case...</p>
      </div>
    );
  }

  if (!caseData) {
    return <p>Case not found.</p>;
  }

  // ----------------------------
  // UI
  // ----------------------------
  return (
    <div
      className="case-viewer"
      style={{
        backgroundImage: `url(${bgImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      {/* CASE INFO */}
      <div className="case-info">
        <h2>{caseData.title}</h2>
        <p className="case-description">{caseData.description}</p>
        <p className="case-facts">
          <strong>Facts:</strong> {caseData.facts}
        </p>
      </div>

      {/* EVIDENCE */}
      <div className="evidence-panel">
        <h3>Evidence</h3>
        {caseData.evidence.map((ev, i) => (
          <div key={i} className="evidence-card">
            <strong>{ev.type}</strong>
            <p>{ev.summary}</p>
          </div>
        ))}
      </div>

      {/* CHARACTERS */}
      <div className="characters">
        <div className="character lawyer">
          <img src={lawyerImg} alt="Lawyer" />
          <div className="chat-bubble">
            {judgeResponse
              ? "Your honour, my argument stands as presented."
              : "Your honour, the defence is ready to present its case."}
          </div>
        </div>

        <div className="character judge">
          <img src={judgeImg} alt="Judge" />
          {judgeResponse && (
            <div className="chat-bubble judge-bubble">
              <p>
                <strong>Verdict:</strong> {judgeResponse.verdict}
              </p>
              <p>{judgeResponse.judgeComment}</p>

              {judgeResponse.missedPoints?.length > 0 && (
                <div className="judge-feedback">
                  <strong>Missed Points:</strong>
                  <ul>
                    {judgeResponse.missedPoints.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}

              {judgeResponse.modelAnswer && (
                <div className="model-answer">
                  <strong>Ideal Reasoning:</strong>
                  <p>{judgeResponse.modelAnswer}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* INPUT */}
      {!judgeResponse && (
        <div className="answer-box">
          <textarea
            placeholder="Type your argument here..."
            value={answer}
            onChange={e => setAnswer(e.target.value)}
          />
          <button onClick={submitAnswer} disabled={submitting}>
            {submitting ? "Submitting..." : "Present Argument"}
          </button>
        </div>
      )}
    </div>
  );
}
