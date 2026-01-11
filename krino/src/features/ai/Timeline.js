import React, { useState } from "react";
import "./Timeline.css";

export default function Timeline() {
  const [events, setEvents] = useState([
    { time: "3:10 PM", text: "Accused enters the building" },
    { time: "3:25 PM", text: "Witness claims accused was elsewhere" },
    { time: "3:40 PM", text: "CCTV records movement near crime scene" },
    { time: "4:00 PM", text: "Incident discovered" }
  ]);

  const [showAnalysis, setShowAnalysis] = useState(false);

  const sortTimeline = () => {
    const sorted = [...events].sort((a, b) =>
      a.time.localeCompare(b.time)
    );
    setEvents(sorted);
    setShowAnalysis(true);
  };

  return (
    <div className="timeline-container">
      {/* HEADER */}
      <div className="timeline-header">
        <h1>⏱ Evidence Timeline Builder</h1>
        <p>
          Learn how chronological sequencing exposes lies, contradictions,
          and weak prosecution narratives.
        </p>
      </div>

      {/* WHY IT MATTERS */}
      <div className="timeline-theory">
        <h2>Why Timelines Matter in Law</h2>
        <ul>
          <li>Facts alone don’t win cases — <strong>order does</strong>.</li>
          <li>Contradictions appear only when events are sequenced.</li>
          <li>Judges trust timelines more than narratives.</li>
          <li>A broken timeline = reasonable doubt.</li>
        </ul>
      </div>

      {/* COMMON MISTAKES */}
      <div className="timeline-mistakes">
        <h3>Common Timeline Mistakes</h3>
        <ul>
          <li>❌ Mixing witness memory with recorded evidence</li>
          <li>❌ Ignoring time gaps</li>
          <li>❌ Assuming events instead of proving sequence</li>
          <li>❌ Treating “around” and “approximately” as exact</li>
        </ul>
      </div>

      {/* PRACTICE */}
      <div className="timeline-practice">
        <h3>Practice: Arrange the Timeline</h3>
        <p className="hint">
          Lawyers often rearrange events to test whether the story still holds.
        </p>

        <div className="timeline-list">
          {events.map((e, i) => (
            <div key={i} className="timeline-item">
              <span className="time">{e.time}</span>
              <span className="event">{e.text}</span>
            </div>
          ))}
        </div>

        <button className="timeline-btn" onClick={sortTimeline}>
          Analyze Timeline
        </button>
      </div>

      {/* ANALYSIS */}
      {showAnalysis && (
        <div className="timeline-analysis">
          <h3>Legal Insight</h3>
          <p>
            Once ordered, notice how the witness statement at <strong>3:25 PM</strong>
            conflicts with CCTV presence at <strong>3:40 PM</strong>.
            This gap becomes fertile ground for cross-examination.
          </p>

          <div className="lawyer-tip">
            ⚖️ <strong>Lawyer Tip:</strong> Never argue facts first.
            Argue <em>time</em>. Time breaks stories.
          </div>
        </div>
      )}
    </div>
  );
}
