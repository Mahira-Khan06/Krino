import React, { useEffect, useState } from "react";
import { Radar, Line, Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  RadialLinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Filler
} from "chart.js";

import "./UserAnalytics.css";

/* ✅ REQUIRED REGISTRATION (THIS FIXES THE CRASH) */
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler
);

export default function UserAnalytics() {
  const [authChecked, setAuthChecked] = useState(false);
  const [allowed, setAllowed] = useState(false);

  /* ---------------------------
     AUTH CHECK
  --------------------------- */
  useEffect(() => {
    const token = localStorage.getItem("tt_token");

    if (token) {
      setAllowed(true);
      setAuthChecked(true);
    } else {
      setAllowed(false);
      setAuthChecked(true);
      window.location.href = "/login";
    }
  }, []);

  if (!authChecked) {
    return (
      <div style={{ color: "white", padding: "40px", textAlign: "center" }}>
        Checking access…
      </div>
    );
  }

  if (!allowed) return null;

  /* ---------------------------
     DATA
  --------------------------- */

  const skillLabels = [
    "Legal Reasoning",
    "Evidence Evaluation",
    "Argument Structure",
    "Law Interpretation",
    "Witness Cross-Analysis",
    "Ethical Compliance"
  ];

  const radarData = {
    labels: skillLabels,
    datasets: [
      {
        label: "Your Current Skill Level",
        data: [62, 70, 54, 66, 49, 88],
        backgroundColor: "rgba(245, 196, 81, 0.2)",
        borderColor: "#f5c451",
        pointBackgroundColor: "#f5c451",
        borderWidth: 2,
        fill: true
      }
    ]
  };

  const radarOptions = {
    responsive: true,
    scales: {
      r: {
        angleLines: { color: "#333" },
        grid: { color: "#222" },
        pointLabels: {
          color: "#ddd",
          font: { size: 12 }
        },
        ticks: {
          backdropColor: "transparent",
          color: "#aaa"
        }
      }
    },
    plugins: {
      legend: { labels: { color: "#fff" } }
    }
  };

  const lineData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
    datasets: [
      {
        label: "Performance Score",
        data: [61, 64, 72, 75, 80],
        borderColor: "#f5c451",
        backgroundColor: "rgba(245, 196, 81, 0.15)",
        tension: 0.4,
        fill: true
      }
    ]
  };

  const lineOptions = {
    responsive: true,
    scales: {
      x: { ticks: { color: "#ccc" }, grid: { color: "#222" } },
      y: { ticks: { color: "#ccc" }, grid: { color: "#222" } }
    },
    plugins: {
      legend: { labels: { color: "#fff" } }
    }
  };

  const heatmapData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Cases Solved",
        data: [0, 2, 3, 1, 0, 4, 2],
        backgroundColor: [
          "#2a2a2a",
          "#665191",
          "#2f4b7c",
          "#a05195",
          "#2a2a2a",
          "#003f5c",
          "#665191"
        ]
      }
    ]
  };

  const barOptions = {
    responsive: true,
    scales: {
      x: { ticks: { color: "#ccc" }, grid: { color: "#222" } },
      y: { ticks: { color: "#ccc" }, grid: { color: "#222" } }
    },
    plugins: {
      legend: { labels: { color: "#fff" } }
    }
  };

  const predictedScore = Math.floor(
    (62 + 70 + 54 + 66 + 49 + 88) / 6 + 10
  );

  const skillTier =
    predictedScore > 85
      ? "Pro Level"
      : predictedScore > 65
      ? "Intermediate Practitioner"
      : "Beginner Analyst";

  /* ---------------------------
     UI
  --------------------------- */

  return (
    <div className="analytics-container">
      <h1 className="page-title">Personal Progress Dashboard</h1>
      <p className="subtitle">
        AI-driven learning analytics & progress tracking.
      </p>

      <div className="score-box">
        <h2>
          AI Predicted Competency Score:{" "}
          <span className="highlight">{predictedScore}%</span>
        </h2>
        <p className="tier">{skillTier}</p>
      </div>

      <section className="chart-box">
        <h2>Skill Breakdown</h2>
        <Radar data={radarData} options={radarOptions} />
      </section>

      <section className="chart-box">
        <h2>Growth Over Time</h2>
        <Line data={lineData} options={lineOptions} />
      </section>

      <section className="chart-box">
        <h2>Case Activity Heatmap</h2>
        <Bar data={heatmapData} options={barOptions} />
      </section>

      <section className="ai-info">
        ⚠️ Backend metrics, real-case insights & ML scoring will activate after
        integration.
      </section>
    </div>
  );
}
