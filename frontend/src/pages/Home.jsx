import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./Home.css";

import lady from "../assets/lady.png";
import dragon from "../assets/moon_dragon.png";
import city from "../assets/city1.jpeg";
import tape from "../assets/tape.jpeg";
import rose from "../assets/rose.png";
import border1 from "../assets/border1.png";
import border2 from "../assets/border2.png";
import magnify from "../assets/p11.png";
import feather from "../assets/p9.png";
import pfp from "../assets/pfp.png";

const DOMAINS = [
  ["Criminal Law", "criminal", "Evidence, Burden of Proof, Mens Rea"],
  ["Contracts", "contracts", "Breach, Remedies, NDA disputes"],
  ["Torts", "torts", "Negligence, Liability, Damages"],
  ["Cyber & Data", "cyber", "Data breaches, privacy, IP"],
  ["Corporate & Finance", "corporate", "Fraud, fiduciary duty, insider trading"],
  ["Intellectual Property", "ip", "Copyright, Patent, Trade Secrets"],
];

export default function Home() {
  // State to handle which footer popup is active
  const [activePopup, setActivePopup] = useState(null);

  return (
    <div className="kr-home">
      <div className="kr-decor-wrapper">
        <motion.img
          src={tape}
          alt=""
          className="crime-tape deco-no-click"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        />
        <motion.img
          src={lady}
          alt=""
          className="hero-lady deco-no-click"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
        />
        <motion.img
          src={dragon}
          alt=""
          className="hero-dragon deco-no-click"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 0.85, x: 0 }}
          transition={{ duration: 1.8 }}
        />
      </div>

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
            <Link to="/ai" className="kr-btn ghost">
              Explore AI Tools
            </Link>
          </div>
        </div>
      </header>

      <section className="why-section">
        <img src={city} alt="" className="city-bg deco-no-click" />

        <h2 className="section-title">Why Krino</h2>
        <p className="why-sub">
          We turn dense judgments and filings into concise case briefs, train
          legal reasoning using IRAC, and deliver explainable AI feedback for
          continuous improvement.
        </p>

        <div className="why-grid">
          <div className="why-card">
            <img src={feather} alt="" className="why-icon" />
            <div>
              <h3>Forensic Legal Reasoner</h3>
              <p>Extract issues, analyze facts, and get guided corrections.</p>
            </div>
          </div>

          <div className="why-card">
            <img src={magnify} alt="" className="why-icon" />
            <div>
              <h3>Rubric-Based Feedback</h3>
              <p>Receive IRAC scoring with transparent reasoning.</p>
            </div>
          </div>

          <div className="why-card">
            <img src={rose} alt="" className="why-icon" />
            <div>
              <h3>Curated Case Library</h3>
              <p>Simplified judgments & filings for quick learning.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="case-library">
        <h2 className="section-title">Case Library — Browse by Domain</h2>

        <div className="case-grid">
          {DOMAINS.map(([title, slug, desc]) => (
            <div className="case-card" key={slug}>
              <img src={border1} className="case-border tl deco-no-click" alt="" />
              <img src={border2} className="case-border br deco-no-click" alt="" />

              <h3>{title}</h3>
              <p>{desc}</p>

              <Link to={`/cases?domain=${slug}`} className="case-explore">
                Explore
              </Link>
            </div>
          ))}
        </div>
      </section>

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

          <Link to="/ai" className="tool-card tool-link">
            <h3>AI Hub</h3>
            <p>Forensic reasoning, counterfactuals, summarizing, timelines.</p>
          </Link>
        </div>
      </section>

      <footer className="kr-footer">
        <div className="footer-links-only">
          <span onClick={() => setActivePopup("contact")}>Contact Us</span>
          <span className="divider">|</span>
          <span onClick={() => setActivePopup("about")}>About Developer</span>
          <span className="divider">|</span>
          <span onClick={() => setActivePopup("updates")}>Upcoming Updates</span>
          <span className="divider">|</span>
          <span onClick={() => setActivePopup("copyright")}>Copyright</span>
        </div>
      </footer>

      <AnimatePresence>
        {activePopup && (
          <div className="popup-backdrop" onClick={() => setActivePopup(null)}>
            <motion.div 
              className="popup-box-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              {activePopup === "contact" && (
                <div className="popup-content">
                  <h2>CONTACT US</h2>
                  <div className="decorative-line">♦</div>
                  <p>Krino is continuously expanding its legal case library.</p>
                  <p>If there is a criminal case, judgment, legal topic, or feature you would like to see added, please send your suggestions.</p>
                  <div className="email-highlight">
                    <span>Email:</span>
                    <a href="mailto:mahirakhan24538@gmail.com">mahirakhan24538@gmail.com</a>
                  </div>
                  <p className="note">Every suggestion is reviewed for future updates.</p>
                  <button className="popup-close-btn" onClick={() => setActivePopup(null)}>Close ×</button>
                </div>
              )}

              {activePopup === "about" && (
                <div className="popup-content about-dev-layout">
                  <h2>ABOUT DEVELOPER</h2>
                  <div className="dev-flex">
                    <div className="dev-avatar-wrapper">
                      <img src={pfp} alt="Developer Avatar" className="dev-avatar" />
                    </div>
                    <div className="dev-text">
                      <p>Krino was designed and developed by <span className="highlight-name">Mahira Khan</span>.</p>
                      <p>The project combines legal reasoning, artificial intelligence and modern web technologies to help users practice case analysis through structured reasoning.</p>
                    </div>
                  </div>
                  <div className="decorative-line">♦</div>
                  <div className="social-links-grid">
                    <a href="https://www.linkedin.com/in/mahira-khan-678646286/" target="_blank" rel="noreferrer">
                      <i className="fab fa-linkedin"></i> LinkedIn
                    </a>
                    <a href="https://instagram.com/walker_71619" target="_blank" rel="noreferrer">
                      <i className="fab fa-instagram"></i> Instagram
                    </a>
                    <a href="https://github.com/Walker71619" target="_blank" rel="noreferrer">
                      <i className="fab fa-github"></i> GitHub
                    </a>
                  </div>
                  <button className="popup-close-btn" onClick={() => setActivePopup(null)}>Close ×</button>
                </div>
              )}

              {activePopup === "updates" && (
                <div className="popup-content updates-layout">
                  <h2>UPCOMING UPDATES</h2>
                  <h3>Planned Features</h3>
                  <div className="updates-flex">
                    <ul className="updates-list">
                      <li>♦ AI-generated case briefs</li>
                      <li>♦ Expanded criminal case database</li>
                      <li>♦ Evidence comparison tools</li>
                      <li>♦ Smarter legal reasoning</li>
                      <li>♦ Case bookmarking</li>
                      <li>♦ Progress analytics</li>
                      <li>♦ Advanced precedent search</li>
                    </ul>
                    <div className="quill-art-mock">
                      <img src={feather} alt="" className="quill-icon" />
                    </div>
                  </div>
                  <button className="popup-close-btn" onClick={() => setActivePopup(null)}>Close ×</button>
                </div>
              )}

              {activePopup === "copyright" && (
                <div className="popup-content text-center">
                  <h2>COPYRIGHT</h2>
                  <div className="decorative-line">♦</div>
                  <p className="copyright-year">© 2026 Krino</p>
                  <p>All Rights Reserved.</p>
                  <p className="legal-notice">Krino, its interface, source code, design elements and original content are protected by copyright.</p>
                  <p className="legal-notice text-warning">Unauthorized copying, redistribution or commercial use without permission is prohibited.</p>
                  <button className="popup-close-btn" onClick={() => setActivePopup(null)}>Close ×</button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}