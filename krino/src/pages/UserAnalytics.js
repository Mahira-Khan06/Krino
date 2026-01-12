import React, { useEffect, useState } from "react";
import { Radar, Line, Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";

import "./UserAnalytics.css";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

export default function UserAnalytics() {
  const [authChecked, setAuthChecked] = useState(false);
  const [allowed, setAllowed] = useState(false);


  useEffect(() => {
    const token = localStorage.getItem("tt_token");

    if (token) {
      setAllowed(true);
    } else {
      setAllowed(false);
      window.location.href = "/login";
    }

    setAuthChecked(true);
  }, []);

  if (!authChecked) {
    return (
      <div className="analytics-loading">
        Checking access…
      </div>
    );
  }

  if (!allowed) return null;


  const skillLabels = [
    "Legal Reasoning",
    "Evidence Evaluation",
    "Argument Structure",
    "Law Interpretation",
    "Witness Cross-Analysis",
    "Ethical Compliance"
  ];

  const skillScores = [62, 70, 54, 66, 49, 88];

  const radarData = {
    labels: skillLabels,
    datasets: [
      {
        label: "Current Skill Level",
        data: skillScores,
        borderWidth: 2,
        backgroundColor: "rgba(255, 215, 0, 0.2)",
        borderColor: "gold",
        pointBackgroundColor: "gold"
      }
    ]
  };

  const radarOptions = {
    scales: {
      r: {
        angleLines: { color: "#444" },
        grid: { color: "#333" },
        pointLabels: { color: "#fff" },
        ticks: { display: false }
      }
    },
    plugins: {
      legend: { display: false }
    }
  };

  const lineData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
    datasets: [
      {
        label: "Performance Growth",
        data: [61, 64, 72, 75, 80],
        borderWidth: 2,
        borderColor: "gold",
        backgroundColor: "rgba(255, 215, 0, 0.2)",
        tension: 0.4
      }
    ]
  };

  const lineOptions = {
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: { ticks: { color: "#ccc" }, grid: { color: "#222" } },
      y: { ticks: { color: "#ccc" }, grid: { color: "#222" } }
    }
  };

  const heatmapData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Cases Practiced",
        data: [0, 2, 3, 1, 0, 4, 2],
        backgroundColor: [
          "#1a1a1a",
          "#665191",
          "#665191",
          "#a05195",
          "#1a1a1a",
          "#d45087",
          "#665191"
        ]
      }
    ]
  };

  const barOptions = {
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: { ticks: { color: "#ccc" }, grid: { color: "#222" } },
      y: { ticks: { color: "#ccc" }, grid: { color: "#222" } }
    }
  };


  const predictedScore = Math.min(
    100,
    Math.floor(skillScores.reduce((a, b) => a + b, 0) / skillScores.length + 10)
  );

  const skillTier =
    predictedScore >= 85
      ? "Pro Level Advocate"
      : predictedScore >= 65
      ? "Intermediate Practitioner"
      : "Beginner Legal Analyst";


  return (
    <div className="analytics-container">
      <h1 className="page-title">Personal Progress Dashboard</h1>
      <p className="subtitle">
        AI-driven learning analytics & skill diagnostics
      </p>

      {/* SCORE */}
      <div className="score-box">
        <h2>
          Predicted Competency Score:{" "}
          <span className="highlight">{predictedScore}%</span>
        </h2>
        <p className="tier">{skillTier}</p>
      </div>

      {/* RADAR */}
      <section className="chart-box">
        <h3>Skill Breakdown</h3>
        <div className="chart-wrapper">
          <Radar data={radarData} options={radarOptions} />
        </div>
      </section>

      {/* LINE */}
      <section className="chart-box">
        <h3>Growth Over Time</h3>
        <div className="chart-wrapper">
          <Line data={lineData} options={lineOptions} />
        </div>
      </section>

      {/* BAR */}
      <section className="chart-box">
        <h3>Weekly Practice Heatmap</h3>
        <div className="chart-wrapper">
          <Bar data={heatmapData} options={barOptions} />
        </div>
      </section>

      <div className="ai-info">
        ⚠️ Real-time analytics will activate once backend tracking is connected.
      </div>
    </div>
  );
}
