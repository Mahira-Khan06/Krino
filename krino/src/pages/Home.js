import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./Home.css";

// IMAGES (ALL IN src/assets)
import lady from "../assets/lady.png";
import dragon from "../assets/moon_dragon.png";
import city from "../assets/city1.jpeg";
import tape from "../assets/tape.jpeg";
import rose from "../assets/rose.png";
import border1 from "../assets/border1.png";
import border2 from "../assets/border2.png";
import magnify from "../assets/p11.png";
import feather from "../assets/p9.png";

export default function Home() {
  return (
    <div className="kr-home">

      {/* DECORATIVE WRAPPER (prevents click blocking) */}
      <div className="kr-decor-wrapper">

        {/* CRIME TAPE */}
        <motion.img
          src={tape}
          alt="crime"
          className="crime-tape deco-no-click"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        />

        {/* LADY */}
        <motion.img
          src={lady}
          alt="lady"
          className="hero-lady deco-no-click"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
        />

        {/* DRAGON */}
        <motion.img
          src={dragon}
          alt="dragon"
          className="hero-dragon deco-no-click"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 0.85, x: 0 }}
          transition={{ duration: 1.8 }}
        />
      </div>

      {/* HERO */}
      <header className="kr-hero">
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

      {/* WHY SECTION */}
      <section className="why-section">
        <img src={city} alt="city" className="city-bg deco-no-click" />

        <h2 className="section-title">Why Krino</h2>
        <p className="why-sub">
          We turn dense judgments and filings into concise case briefs, train
          legal reasoning using IRAC, and deliver explainable AI feedback for
          continuous improvement.
        </p>

        <div className="why-grid">

          <div className="why-card">
            <img src={feather} alt="i" className="why-icon" />
            <div>
              <h3>Forensic Legal Reasoner</h3>
              <p>Extract issues, analyze facts, and get guided corrections.</p>
            </div>
          </div>

          <div className="why-card">
            <img src={magnify} alt="i" className="why-icon" />
            <div>
              <h3>Rubric-Based Feedback</h3>
              <p>Receive IRAC scoring with transparent reasoning.</p>
            </div>
          </div>

          <div className="why-card">
            <img src={rose} alt="i" className="why-icon" />
            <div>
              <h3>Curated Case Library</h3>
              <p>Simplified judgments & filings for quick learning.</p>
            </div>
          </div>

        </div>
      </section>

      {/* CASE LIBRARY */}
      <section className="case-library">
        <h2 className="section-title">Case Library — Browse by Domain</h2>

        <div className="case-grid">

          {[
            ["Criminal Law", "criminal", "Evidence, Burden of Proof, Mens Rea"],
            ["Contracts", "contracts", "Breach, Remedies, NDA disputes"],
            ["Torts", "torts", "Negligence, Liability, Damages"],
            ["Cyber & Data", "cyber", "Data breaches, privacy, IP"],
            ["Corporate & Finance", "corporate", "Fraud, fiduciary duty, insider trading"],
            ["Intellectual Property", "ip", "Copyright, Patent, Trade Secrets"],
          ].map(([title, slug, desc], i) => (
            <div className="case-card" key={i}>
              <img src={border1} className="case-border tl deco-no-click" />
              <img src={border2} className="case-border br deco-no-click" />

              <h3>{title}</h3>
              <p>{desc}</p>

              {/* ✅ ONLY CHANGE IS HERE */}
              <Link to={`/cases/${slug}`} className="case-explore">
                Explore
              </Link>
            </div>
          ))}

        </div>
      </section>

      {/* TOOLS */}
      <section className="tools-section">
        <h2 className="section-title">Tools & Dashboards</h2>

        <div className="tools-grid">

          <Link to="/analytics" className="tool-card tool-link">
            <h3>Analytics Dashboard</h3>
            <p>Radar charts, progress graphs, heatmaps and your legal trajectory.</p>
          </Link>

          <Link to="/precedents" className="tool-card tool-link">
            <h3>Precedent Finder</h3>
            <p>Search AI-linked case precedents.</p>
          </Link>

          <Link to="/instructor" className="tool-card tool-link">
            <h3>Instructor Mode</h3>
            <p>Manage classrooms, assignments, and analytics.</p>
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="kr-footer">
        <img src={border1} className="footer-corner tl deco-no-click" />
        <img src={border2} className="footer-corner br deco-no-click" />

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
