import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./Home.css";

// IMAGES
import lady from "../assets/lady.png";
import dragon from "../assets/moon_dragon.png";
import city from "../assets/city1.jpeg";
import tape from "../assets/tape.png";
import rose from "../assets/rose.png";
import border1 from "../assets/border1.png";
import border2 from "../assets/border2.png";
import magnify from "../assets/p11.png";
import feather from "../assets/p9.png";

export default function Home() {
  return (
    <div className="kr-home">

      {/* ===========================
          HERO SECTION
      ============================ */}
      <header className="kr-hero">

        {/* DECORATIVE CRIME TAPE */}
        <motion.img
          src={tape}
          alt="crime"
          className="crime-tape"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        />

        {/* LADY LEFT */}
        <motion.img
          src={lady}
          alt="lady"
          className="hero-lady"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
        />

        {/* DRAGON RIGHT */}
        <motion.img
          src={dragon}
          alt="dragon"
          className="hero-dragon"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 0.85, x: 0 }}
          transition={{ duration: 1.8 }}
        />

        {/* TITLE */}
        <div className="hero-center">
          <motion.h1
            className="kr-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            KRINO
          </motion.h1>

          <p className="kr-sub">
            An AI-assisted legal training platform — practice IRAC, analyze
            exhibits, and receive rubric-driven feedback.
          </p>

          <div className="kr-cta-row">
            <Link to="/cases" className="kr-btn primary">
              Start Case Analysis
            </Link>
            <Link to="/learning-paths" className="kr-btn ghost">
              View Learning Paths
            </Link>
          </div>
        </div>
      </header>

      {/* ===========================
          WHY KRINO SECTION
      ============================ */}
      <section className="why-section">

        {/* BACKGROUND CITY */}
        <img src={city} alt="city" className="city-bg" />

        <h2 className="section-title">Why Krino</h2>
        <p className="why-sub">
          We turn dense judgments and filings into concise case briefs, train
          legal reasoning using IRAC, and deliver explainable AI feedback for
          continuous improvement.
        </p>

        {/* FEATURE CARDS */}
        <div className="why-grid">

          <div className="why-card">
            <img src={feather} alt="icon" className="why-icon" />
            <div>
              <h3>Forensic Legal Reasoner</h3>
              <p>
                Parse contracts, extract issues, and receive targeted follow-ups
                to strengthen your legal analysis.
              </p>
            </div>
          </div>

          <div className="why-card">
            <img src={magnify} alt="icon" className="why-icon" />
            <div>
              <h3>Rubric-Based Feedback</h3>
              <p>
                Submit an IRAC answer and get a scored breakdown: Issue, Rule,
                Application, Conclusion.
              </p>
            </div>
          </div>

          <div className="why-card">
            <img src={rose} alt="icon" className="why-icon" />
            <div>
              <h3>Curated Case Library</h3>
              <p>
                Real-world filings, judgments, and public records simplified into
                study-ready legal briefs.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ===========================
          CASE LIBRARY (BORDERED)
      ============================ */}
      <section className="case-library">
        <h2 className="section-title">Case Library — Browse by Domain</h2>

        <div className="case-grid">

          {[
            ["Criminal Law", "Evidence, Burden of Proof, Mens Rea"],
            ["Contracts", "Breach, Remedies, NDA disputes"],
            ["Torts", "Negligence, Liability, Damages"],
            ["Cyber & Data", "Data breaches, privacy, IP"],
            ["Corporate & Finance", "Fraud, fiduciary duty, insider trading"],
            ["Intellectual Property", "Copyright, Patent, Trade Secrets"],
          ].map(([title, desc], i) => (
            <div className="case-card" key={i}>
              <img src={border1} className="case-border tl" />
              <img src={border2} className="case-border br" />
              <h3>{title}</h3>
              <p>{desc}</p>
              <Link className="case-explore">Explore</Link>
            </div>
          ))}

        </div>
      </section>

      {/* ===========================
          TOOLS SECTION
      ============================ */}
      <section className="tools-section">
        <h2 className="section-title">Tools & Dashboards</h2>

        <div className="tools-grid">
          <div className="tool-card">
            <h3>Analytics Dashboard</h3>
            <p>
              Radar charts, progress graphs, heatmaps and your overall legal
              reasoning trajectory.
            </p>
          </div>

          <div className="tool-card">
            <h3>Precedent Finder</h3>
            <p>
              Search AI-linked case precedents and instantly strengthen your
              arguments.
            </p>
          </div>

          <div className="tool-card">
            <h3>Instructor Mode</h3>
            <p>
              Manage classrooms, assignments, scoring packs and student progress.
            </p>
          </div>
        </div>
      </section>

      {/* ===========================
          FOOTER
      ============================ */}
      <footer className="kr-footer">
        <img src={border1} className="footer-corner tl" />
        <img src={border2} className="footer-corner br" />

        <div className="footer-inner">
          <div className="f-brand">KRINO</div>

          <div className="f-links">
            <Link to="/about">About</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="f-copy">© 2025 Krino — AI Legal Training</div>
        </div>
      </footer>

    </div>
  );
}
