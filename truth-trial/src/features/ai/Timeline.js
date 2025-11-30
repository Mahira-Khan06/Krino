import React, { useState } from "react";
import "./Timeline.css";

export default function Timeline() {
  const [events, setEvents] = useState([]);
  const [text, setText] = useState("");

  const addEvent = () => {
    if (!text.trim()) return;
    setEvents([...events, text]);
    setText("");
  };

  return (
    <div className="timeline-container">
      <h1>Evidence Timeline Builder</h1>
      <p>Create a chronological timeline of events.</p>

      <div className="timeline-input-area">
        <input
          className="timeline-input"
          placeholder="Enter event..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={addEvent} className="timeline-btn">Add</button>
      </div>

      <div className="timeline-list">
        {events.map((ev, i) => (
          <div key={i} className="timeline-item">
            <span>{i + 1}.</span> {ev}
          </div>
        ))}
      </div>
    </div>
  );
}
