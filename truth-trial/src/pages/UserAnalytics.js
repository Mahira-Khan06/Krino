import React from "react";
import {
  Radar,
  Line,
  Bar
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  RadialLinearScale,
  LineElement,
  PointElement,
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

  // ====================== 💼 PROFESSIONAL SKILL MODEL ======================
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
        borderWidth: 2
      }
    ]
  };

  // ====================== 📈 PROGRESS OVER WEEKS ======================
  const lineData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
    datasets: [
      {
        label: "Performance Score",
        data: [61, 64, 72, 75, 80],
        borderWidth: 2,
        tension: 0.4
      }
    ]
  };

  // ====================== 🧩 CASE COMPLETION HEATMAP (FAKE) ======================
  const heatmapData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Cases Solved",
        data: [0, 2, 3, 1, 0, 4, 2],
        backgroundColor: (context) => {
          const value = context.raw;
          if (value >= 4) return "#003f5c";
          if (value >= 3) return "#2f4b7c";
          if (value >= 2) return "#665191";
          if (value >= 1) return "#a05195";
          return "#d45087";
        }
      }
    ]
  };

  // ====================== 🧠 AI Scoring Placeholder ======================
  const predictedScore = Math.floor(
    (62 + 70 + 54 + 66 + 49 + 88) / 6 + 10
  );

  const skillTier = predictedScore > 85
    ? "Pro Level"
    : predictedScore > 65
    ? "Intermediate Practitioner"
    : "Beginner Analyst";

  return (
    <div className="analytics-container">
      <h1 className="page-title">📊 Personal Progress Dashboard</h1>
      <p className="subtitle">
        Professional assessment model powered by (future) ML legal-AI engine.
      </p>

      {/* ====================== SCORE CARD ====================== */}
      <div className="score-box">
        <h2>AI Predicted Competency Score: <span className="highlight">{predictedScore}%</span></h2>
        <p className="tier">{skillTier}</p>
      </div>

      {/* ====================== RADAR CHART ====================== */}
      <section className="chart-box">
        <h2>🧭 Skill Breakdown (Professional Legal Framework)</h2>
        <Radar data={radarData} />
      </section>

      {/* ====================== LINE CHART ====================== */}
      <section className="chart-box">
        <h2>📈 Growth Over Time (Learning Progress)</h2>
        <Line data={lineData} />
      </section>

      {/* ====================== HEATMAP ====================== */}
      <section className="chart-box">
        <h2>🔥 Case Activity Heatmap</h2>
        <Bar data={heatmapData} />
      </section>

      <section className="ai-info">
        ⚠️ AI Scoring, MongoDB tracking and real case performance metrics will activate after backend integration.
      </section>
    </div>
  );
}
