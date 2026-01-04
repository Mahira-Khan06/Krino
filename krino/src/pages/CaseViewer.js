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

  /* =========================
     FETCH CASE
  ========================= */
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

  /* =========================
     SUBMIT ANSWER
  ========================= */
  const submitAnswer = async () => {
    if (!answer.trim()) return;
    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE}/evaluate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseId: id,
          userAnswer: answer
        })
      });

      const data = await res.json();
      setJudgeResponse(data);
    } catch (err) {
      console.error("Evaluation failed", err);
    } finally {
      setSubmitting(false);
    }
  };

  /* =========================
     STATES
  ========================= */
  if (loading) return <div className="case-loading">Loading case…</div>;
  if (!caseData) return <div>Case not found</div>;

  /* =========================
     UI
  ========================= */
  return (
    <div
      className="case-viewer"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      {/* =========================
          CASE INFO
      ========================= */}
      <div className="case-info-box">
        <h2>{caseData.title}</h2>
        <p>{caseData.description}</p>
        <p><strong>Facts:</strong> {caseData.facts}</p>
      </div>

      {/* =========================
          ICON BAR
      ========================= */}
      <div className="icon-bar">
        <button onClick={() => setActiveModal("evidence")}>📄</button>
        <button onClick={() => setActiveModal("suspects")}>👥</button>
        <button onClick={() => setActiveModal("timeline")}>🕒</button>
        <button onClick={() => setActiveModal("paperwork")}>📂</button>
        <button onClick={() => setActiveModal("judge")}>⚖️</button>
      </div>

      {/* =========================
          CHARACTERS
      ========================= */}
      <div className="court-characters">
        <div className="character lawyer">
          <img src={lawyerImg} alt="Lawyer" />
          <div className="speech">
            Your honour, the defence is ready to present.
          </div>
        </div>

        <div className="character suspect">
          <img src={suspectImg} alt="Suspect" />
          <span>{caseData.suspects?.length || 0} Suspects</span>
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

      {/* =========================
          ANSWER BOX
      ========================= */}
      {!judgeResponse && (
        <div className="answer-box">
          <textarea
            placeholder="Present your legal argument..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <button onClick={submitAnswer} disabled={submitting}>
            {submitting ? "Submitting…" : "Present Argument"}
          </button>
        </div>
      )}

      {/* =========================
          MODALS
      ========================= */}
      {activeModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <button
              className="close-btn"
              onClick={() => setActiveModal(null)}
            >
              ✖
            </button>

            {/* -------- Evidence -------- */}
            {activeModal === "evidence" && (
              <>
                <h3>Evidence</h3>
                {caseData.evidence?.map((e, i) => (
                  <div key={i} className="modal-item">
                    <strong>{e.type}</strong>
                    <p>{e.summary}</p>
                    {e.content && <em>{e.content}</em>}
                  </div>
                ))}
              </>
            )}

            {/* -------- Suspects -------- */}
            {activeModal === "suspects" && (
              <>
                <h3>Suspects</h3>
                {caseData.suspects?.map((s, i) => (
                  <div key={i} className="modal-item">
                    <strong>{s.name}</strong>
                    <p><b>Role:</b> {s.role}</p>
                    <p><b>Personality:</b> {s.personality}</p>
                    <p>{s.notes}</p>
                  </div>
                ))}
              </>
            )}

            {/* -------- Timeline -------- */}
            {activeModal === "timeline" && (
              <>
                <h3>Timeline</h3>
                {caseData.timeline?.map((t, i) => (
                  <div key={i} className="modal-item">
                    <strong>{t.time}</strong>
                    <p>{t.event}</p>
                  </div>
                ))}
              </>
            )}

            {/* -------- Paperwork -------- */}
            {activeModal === "paperwork" && (
              <>
                <h3>Documents & Records</h3>
                {caseData.paperwork?.map((p, i) => (
                  <div key={i} className="modal-item">
                    <strong>{p.type}</strong>
                    <p><b>Issued By:</b> {p.issuedBy}</p>
                    <p>{p.notes}</p>
                  </div>
                ))}
              </>
            )}

            {/* -------- Judge -------- */}
            {activeModal === "judge" && (
              <>
                <h3>Judge’s Perspective</h3>
                {judgeResponse ? (
                  <>
                    <p><b>Verdict:</b> {judgeResponse.verdict}</p>
                    <p>{judgeResponse.judgeComment}</p>

                    {judgeResponse.missedPoints?.length > 0 && (
                      <>
                        <h4>Missed Points</h4>
                        <ul>
                          {judgeResponse.missedPoints.map((m, i) => (
                            <li key={i}>{m}</li>
                          ))}
                        </ul>
                      </>
                    )}

                    {judgeResponse.modelAnswer && (
                      <>
                        <h4>Model Answer</h4>
                        <p>{judgeResponse.modelAnswer}</p>
                      </>
                    )}
                  </>
                ) : (
                  <p>
                    {caseData.judgeEvaluation?.reasoningHint ||
                      "No verdict yet. Present your argument."}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
