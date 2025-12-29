import React, { useState } from "react";
import "./Instructor.css";

export default function Instructor() {
  const [selectedClass, setSelectedClass] = useState("A1");

  const classes = ["A1", "B3", "C2"];

  const students = {
    A1: ["Mahira Khan", "Sahil Seth", "Riya Verma"],
    B3: ["Karan Mehta", "Tanya Roy"],
    C2: ["Zara Ali", "Marcus Diaz", "Liyaan Patel"]
  };

  const assignments = [
    { title: "Contract Breach Assignment", due: "Dec 10", submissions: 18 },
    { title: "IRAC Writing Test", due: "Dec 14", submissions: 12 }
  ];

  return (
    <div className="inst-page">

      <h1 className="inst-title">Instructor Dashboard</h1>
      <p className="inst-subtitle">
        Manage classrooms, assign cases, track progress & performance.
      </p>

      {/* CLASS SELECTOR */}
      <div className="inst-class-selector">
        <label>Choose Class:</label>
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
        >
          {classes.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="inst-layout">

        {/* LEFT: STUDENTS */}
        <div className="inst-box">
          <h2>Students</h2>
          {students[selectedClass].map((s, idx) => (
            <p key={idx} className="student-item">👤 {s}</p>
          ))}
        </div>

        {/* RIGHT: ASSIGNMENTS */}
        <div className="inst-box">
          <h2>Assignments</h2>
          {assignments.map((a, idx) => (
            <div key={idx} className="assign-item">
              <h3>{a.title}</h3>
              <p>Due: {a.due}</p>
              <p className="sub-count">{a.submissions} submissions</p>
            </div>
          ))}
        </div>

      </div>

      {/* CLASS ACTIONS */}
      <div className="inst-actions">
        <button className="inst-btn">Assign New Case</button>
        <button className="inst-btn ghost">Download Class Report</button>
      </div>

    </div>
  );
}
