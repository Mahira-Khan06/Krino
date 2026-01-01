import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./CaseViewer.css";

import lawyerImg from "../assets/characters/lawyer.png";
import judgeImg from "../assets/characters/judge.png";
import suspectImg from "../assets/characters/suspect.png";
import bgImg from "../assets/courtroom_bg.jpg";

const API_BASE = "http://localhost:5000/api/cases";

export default function CaseViewer() {
  const { id } = useParams();

  const [caseData, setCaseData] = useState(null);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [judgeResponse, setJudgeResponse] = useState(null);
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    async function fetchCase() {
      const res = await fetch(`${API_BASE}/${id}`);
      const data = await res.json();
      setCaseData(data);
      setLoading(false);
    }
    fetchCase();
  }, [id]);

  const submitAnswer = async () => {
    if (!answer.trim()) return;
    setSubmitting(true);

    const res = await fetch(`${API_BASE}/evaluate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caseId: id, userAnswer: answer })
    });

    const data = await res.json();
    setJudgeResponse(data);
    setSubmitting(false);
  };

  if (loading) return <div className="case-loading">Loading...</div>;
  if (!caseData) return <div>Case not found</div>;

  return (
    <div
      className="case-viewer"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      {/* CASE INFO */}
      <div className="case-info-box">
        <h2>{caseData.title}</h2>
        <p>{caseData.description}</p>
        <p><strong>Facts:</strong> {caseData.facts}</p>
      </div>

      {/* ICON BAR */}
      <div className="icon-bar">
        <button onClick={() => setActiveModal("evidence")}>📄</button>
        <button onClick={() => setActiveModal("suspects")}>👥</button>
        <button onClick={() => setActiveModal("judge")}>⚖️</button>
        <button onClick={() => setActiveModal("hint")}>💬</button>
        <button onClick={() => setActiveModal("summary")}>📘</button>
      </div>

      {/* CHARACTERS */}
      <div className="court-characters">
        <div className="character lawyer">
          <img src={lawyerImg} alt="Lawyer" />
          <div className="speech">
            Your honour, the defence is ready.
          </div>
        </div>

        <div className="character suspect">
          <img src={suspectImg} alt="Suspect" />
          <span>Suspect</span>
        </div>

        <div className="character judge">
          <img src={judgeImg} alt="Judge" />
          {judgeResponse && (
            <div className="speech verdict">
              <strong>{judgeResponse.verdict}</strong>
            </div>
          )}
        </div>
      </div>

      {/* ANSWER BOX */}
      {!judgeResponse && (
        <div className="answer-box">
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

      {/* MODAL */}
      {activeModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <button className="close-btn" onClick={() => setActiveModal(null)}>
              ✖
            </button>

            {activeModal === "evidence" && (
              <>
                <h3>Evidence</h3>
                {caseData.evidence.map((e, i) => (
                  <div key={i} className="modal-item">
                    <strong>{e.type}</strong>
                    <p>{e.summary}</p>
                  </div>
                ))}
              </>
            )}

            {activeModal === "suspects" && (
              <>
                <h3>Suspects</h3>
                {[1, 2, 3, 4].map(n => (
                  <p key={n}>Suspect {n}: Under Investigation</p>
                ))}
              </>
            )}

            {activeModal === "judge" && (
              <>
                <h3>Judge Reasoning</h3>
                {judgeResponse ? (
                  <p>{judgeResponse.judgeComment}</p>
                ) : (
                  <p>No verdict yet.</p>
                )}
              </>
            )}

            {activeModal === "hint" && (
              <>
                <h3>AI Hint</h3>
                <p>Focus on reasonable doubt and intent.</p>
              </>
            )}

            {activeModal === "summary" && (
              <>
                <h3>Case Summary</h3>
                <p>Issue → Rule → Application → Conclusion</p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
