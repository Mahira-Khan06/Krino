import History from "./History";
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
  BarElement,
} from "chart.js";
import { useAuth } from "../context/AuthContext";
import { api } from "../api/client";
import "./Analytics.css";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
);

const SKILL_LABELS = [
  "Legal Reasoning",
  "Evidence Evaluation",
  "Argument Structure",
  "Law Interpretation",
  "Witness Cross-Analysis",
  "Ethical Compliance",
];

const SKILL_KEYS = [
  "legalReasoning",
  "evidenceEvaluation",
  "argumentStructure",
  "lawInterpretation",
  "witnessAnalysis",
  "ethics",
];

const chartTextOptions = {
  plugins: { legend: { display: false } },
  scales: {
    x: { ticks: { color: "#ccc" }, grid: { color: "#222" } },
    y: { ticks: { color: "#ccc" }, grid: { color: "#222" } },
  },
};

export default function Analytics() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [tries, retry] = useState(0);
  useEffect(() => {
    let live = true;

    if (!user?.id) return;
    setError("");
    setLoading(true);
    api
      .get(`/analytics/${user.id}`, { auth: true })
      .then((res) => live && setAnalytics(res.data))
      .catch(
        (err) => live && setError(err.message || "Couldn't load analytics"),
      )
      .finally(() => live && setLoading(false));
    return () => {
      live = false;
    };
  }, [user, tries]);

  if (loading)
    return <div className="analytics-loading">Loading analytics…</div>;
  if (error)
    return (
      <div className="analytics-loading">
        {error} <button onClick={() => retry(tries + 1)}>Retry</button>
      </div>
    );

  // New users won't have an UserAnalytics document yet — old version
  // never handled this case, it just hardcoded numbers for everyone.
  if (!analytics) {
    return (
      <div className="analytics-container">
        <h1 className="page-title">Personal Progress Dashboard</h1>
        <p className="subtitle">
          Submit a written IRAC argument to create your first skill chart.
        </p>
        <History />
      </div>
    );
  }

  const skillScores = SKILL_KEYS.map((key) => analytics.skills?.[key] ?? 0);
  const weeklyProgress = analytics.weeklyProgress?.length
    ? analytics.weeklyProgress
    : [0, 0, 0, 0, 0];
  const heatmap = analytics.heatmap?.length
    ? analytics.heatmap
    : [0, 0, 0, 0, 0, 0, 0];

  const predictedScore = Math.min(
    100,
    Math.round(skillScores.reduce((a, b) => a + b, 0) / skillScores.length),
  );
  const skillTier =
    predictedScore >= 85
      ? "Pro Level Advocate"
      : predictedScore >= 65
        ? "Intermediate Practitioner"
        : "Beginner Legal Analyst";

  const radarData = {
    labels: SKILL_LABELS,
    datasets: [
      {
        label: "Current Skill Level",
        data: skillScores,
        borderWidth: 2,
        backgroundColor: "rgba(255, 215, 0, 0.2)",
        borderColor: "gold",
        pointBackgroundColor: "gold",
      },
    ],
  };

  const radarOptions = {
    scales: {
      r: {
        angleLines: { color: "#444" },
        grid: { color: "#333" },
        pointLabels: { color: "#fff" },
        ticks: { display: false },
      },
    },
    plugins: { legend: { display: false } },
  };

  const lineData = {
    labels: weeklyProgress.map((_, i) => `Week ${i + 1}`),
    datasets: [
      {
        label: "Performance Growth",
        data: weeklyProgress,
        borderWidth: 2,
        borderColor: "gold",
        backgroundColor: "rgba(255, 215, 0, 0.2)",
        tension: 0.4,
      },
    ],
  };

  const heatmapData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      { label: "Cases Practiced", data: heatmap, backgroundColor: "#665191" },
    ],
  };

  return (
    <div className="analytics-container">
      <h1 className="page-title">Personal Progress Dashboard</h1>
      <p className="subtitle">
        AI-driven learning analytics & skill diagnostics
      </p>

      <div className="score-box">
        <h2>
          Average skill score:{" "}
          <span className="highlight">{predictedScore}%</span>
        </h2>
        <p className="tier">{skillTier}</p>
      </div>

      <section className="chart-box">
        <h3>Skill Breakdown</h3>
        <div className="chart-wrapper">
          <Radar data={radarData} options={radarOptions} />
        </div>
      </section>

      <section className="chart-box">
        <h3>Latest grades • past five weeks</h3>
        <div className="chart-wrapper">
          <Line data={lineData} options={chartTextOptions} />
        </div>
      </section>

      <section className="chart-box">
        <h3>Latest grades by weekday (UTC)</h3>
        <div className="chart-wrapper">
          <Bar data={heatmapData} options={chartTextOptions} />
        </div>
      </section>
    </div>
  );
}
