import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-container">

      {/* ================= HERO SECTION ================= */}
      <section className="hero">
        <h1>Become the Detective of the Future</h1>
        <p>Solve AI-generated crime cases, investigate clues, and sharpen your analytical mind.</p>

        <Link to="/dashboard">
          <button className="hero-btn">Start Solving</button>
        </Link>
      </section>


      {/* ================= AI TOOL FEATURES ================= */}
      <section className="features-section">
        <h2>AI-Powered Investigation Tools</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>Crime Timeline Generator</h3>
            <p>Automatically create case timelines using AI reasoning.</p>
          </div>

          <div className="feature-card">
            <h3>Suspect Analyzer</h3>
            <p>Analyze suspect patterns, motives, and behaviors.</p>
          </div>

          <div className="feature-card">
            <h3>Case File Summarizer</h3>
            <p>Upload evidence and get structured summaries instantly.</p>
          </div>
        </div>
      </section>


      {/* ================= MURDER MYSTERY CATEGORIES ================= */}
      <section className="mystery-section">
        <h2>Solve a Murder Mystery</h2>
        <p>Select a difficulty and start investigating.</p>

        <div className="mystery-grid">

          <Link to="/cases/easy" className="mystery-box easy">
            <h3>Easy</h3>
            <p>Beginner-friendly cases with simple clues.</p>
            <button className="mystery-btn">View Cases</button>
          </Link>

          <Link to="/cases/medium" className="mystery-box medium">
            <h3>Medium</h3>
            <p>Intermediate cases with layered evidence.</p>
            <button className="mystery-btn">View Cases</button>
          </Link>

          <Link to="/cases/hard" className="mystery-box hard">
            <h3>Hard</h3>
            <p>Complex, multi-suspect crime cases.</p>
            <button className="mystery-btn">View Cases</button>
          </Link>

        </div>
      </section>


      {/* ================= CALL TO ACTION ================= */}
      <section className="cta">
        <h2>Ready to prove your detective skills?</h2>
        <p>Join thousands of solvers cracking AI-generated cases.</p>

        <Link to="/signup">
          <button className="cta-btn">Join Now</button>
        </Link>
      </section>


      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <p>© 2025 CrimeSolver — All Rights Reserved</p>
      </footer>

    </div>
  );
}
