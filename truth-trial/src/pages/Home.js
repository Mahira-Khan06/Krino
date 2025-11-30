import React from "react";
import { Link } from "react-router-dom";
import { motion, useViewportScroll, useTransform } from "framer-motion";
import "./Home.css";


import lady from "../assets/lady.png";
import dragon from "../assets/dragonHead.png";
import dragonHead from "../assets/dragonHead1.png";
import city from "../assets/city.png";
import floral from "../assets/floral.png";
import feather from "../assets/feather.png";
import magnify from "../assets/magnify.png";


export default function Home() {
  // small parallax transforms using viewport scroll
  const { scrollY } = useViewportScroll();
  const yDragon = useTransform(scrollY, [0, 500], [0, -40]);
  const yLady = useTransform(scrollY, [0, 500], [0, 16]);
  const opacityHero = useTransform(scrollY, [0, 300], [1, 0.75]);

  return (
    <div className="krino-home">

      {/* HERO */}
      <header className="kr-hero">
        <div className="kr-hero-inner">
          <motion.div style={{ opacity: opacityHero }}>
            <h1 className="kr-title">KRINO</h1>
            <p className="kr-sub">
              An AI-assisted legal training platform — practice IRAC, analyze exhibits, and receive rubric-driven feedback.
            </p>

            <div className="kr-cta-row">
              <Link to="/cases" className="kr-cta primary">Start Case Analysis</Link>
              <Link to="/learning-paths" className="kr-cta ghost">View Learning Paths</Link>
            </div>
          </motion.div>
        </div>

        {/* Decorative floating images (parallax) */}
        <motion.img src={dragon} alt="dragon" className="kr-dragon" style={{ y: yDragon }} />
        <motion.img src={lady} alt="lady justice" className="kr-lady" style={{ y: yLady }} />
        <img src={city} alt="city" className="kr-city" />
        <img src={dragonHead} alt="dragon head" className="kr-dragonhead" />
      </header>

      {/* FEATURES / WHY */}
      <section className="kr-why">
        <div className="container">
          <h2 className="section-heading">Why Krino</h2>
          <p className="lead">
            We turn dense judgments and filings into concise case briefs, train legal reasoning using IRAC, and deliver explainable AI feedback for sustained improvement.
          </p>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="icon-box"><img src={feather} alt="feather" /></div>
              <h3>Forensic Legal Reasoner</h3>
              <p>Parse contracts, extract issues, and receive targeted follow-ups to strengthen your analysis.</p>
            </article>

            <article className="feature-card">
              <div className="icon-box"><img src={magnify} alt="magnify" /></div>
              <h3>Rubric-Based Feedback</h3>
              <p>Submit an IRAC answer and get a scored breakdown: Issue, Rule, Application, Conclusion.</p>
            </article>

            <article className="feature-card">
              <div className="icon-box"><img src={floral} alt="library" /></div>
              <h3>Curated Case Library</h3>
              <p>Real-world filings, judgments and public records simplified into study-ready briefs.</p>
            </article>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="kr-cats">
        <div className="container">
          <h2 className="section-heading">Case Library — Browse by Domain</h2>

          <div className="cats-grid">
            <Link to="/cases/criminal" className="domain-card">
              <div className="domain-left">
                <div className="domain-title">Criminal Law</div>
                <div className="domain-meta">Evidence, Burden of Proof, Mens Rea</div>
              </div>
              <div className="domain-badge">🔎</div>
            </Link>

            <Link to="/cases/contracts" className="domain-card">
              <div className="domain-left">
                <div className="domain-title">Contracts</div>
                <div className="domain-meta">Breach, Remedies, NDA disputes</div>
              </div>
              <div className="domain-badge">✒️</div>
            </Link>

            <Link to="/cases/torts" className="domain-card">
              <div className="domain-left">
                <div className="domain-title">Torts</div>
                <div className="domain-meta">Negligence, Liability, Damages</div>
              </div>
              <div className="domain-badge">⚖️</div>
            </Link>

            <Link to="/cases/cyberlaw" className="domain-card">
              <div className="domain-left">
                <div className="domain-title">Cyber & Data</div>
                <div className="domain-meta">Data breaches, privacy, IP</div>
              </div>
              <div className="domain-badge">💾</div>
            </Link>

            <Link to="/cases/corporate" className="domain-card">
              <div className="domain-left">
                <div className="domain-title">Corporate & Finance</div>
                <div className="domain-meta">Fraud, fiduciary duty, insider trading</div>
              </div>
              <div className="domain-badge">🏛️</div>
            </Link>

            <Link to="/cases/ip" className="domain-card">
              <div className="domain-left">
                <div className="domain-title">Intellectual Property</div>
                <div className="domain-meta">Copyright, Patent, Trade Secrets</div>
              </div>
              <div className="domain-badge">©️</div>
            </Link>
          </div>
        </div>
      </section>

      {/* UTILITIES */}
      <section className="kr-tools">
        <div className="container">
          <h2 className="section-heading">Tools & Dashboards</h2>

          <div className="tools-grid">
            <Link to="/analytics" className="tool-card">
              <h3>Analytics Dashboard</h3>
              <p>Radar charts, progress graphs, heatmaps and skill trajectory.</p>
            </Link>

            <Link to="/precedents" className="tool-card">
              <h3>Precedent Finder</h3>
              <p>Search AI-linked precedents and strengthen your legal arguments.</p>
            </Link>

            <Link to="/instructor" className="tool-card">
              <h3>Instructor Mode</h3>
              <p>Manage classrooms, assignments and performance analytics.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="kr-cta-banner">
        <div className="container ctai">
          <h3>Faculty & Institutions</h3>
          <p>Use Krino for courses, assessments, and clinics. Request a demo or import your case packs.</p>
          <div className="banner-actions">
            <Link to="/contact" className="kr-cta primary small">Request Demo</Link>
            <Link to="/signup" className="kr-cta ghost small">Create Account</Link>
          </div>
        </div>
      </section>

      <footer className="kr-footer">
        <div className="container">
          <div className="brand">KRINO</div>
          <div className="links">
            <Link to="/about">About</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/privacy">Privacy</Link>
          </div>
          <div className="copyright">© {new Date().getFullYear()} Krino</div>
        </div>
      </footer>
    </div>
  );
}
