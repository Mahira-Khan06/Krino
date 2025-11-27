import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="pt-home">

      {/* HERO */}
      <header className="pt-hero">
        <div className="pt-hero-inner">
          <h1 className="pt-title">Truth Trial</h1>
          <p className="pt-subtitle">
            An AI-assisted legal training platform — practice IRAC, analyze exhibits, and get rubric-driven feedback.
          </p>

          <div className="pt-hero-actions">
            <Link to="/cases" className="pt-cta primary">Start Case Analysis</Link>
            <Link to="/learning-paths" className="pt-cta ghost">View Learning Paths</Link>
          </div>
        </div>
      </header>

      {/* WHY / FEATURES */}
      <section className="pt-why">
        <div className="pt-why-inner">
          <h2 className="section-heading">Why Truth Trial</h2>
          <p className="lead">
            We convert dense judgments and filings into concise case briefs, train legal reasoning using IRAC, and provide explainable AI feedback for sustained improvement.
          </p>

          <div className="pt-features">
            <article className="pt-card">
              <div className="card-kicker">AI Tools</div>
              <h3>Forensic Legal Reasoner</h3>
              <p>Parse contracts, extract issues, and receive targeted follow-ups to strengthen your analysis.</p>
            </article>

            <article className="pt-card">
              <div className="card-kicker">Assessment</div>
              <h3>Rubric-Based Feedback</h3>
              <p>Submit an IRAC answer and get a scored breakdown: Issue, Rule, Application, Conclusion.</p>
            </article>

            <article className="pt-card">
              <div className="card-kicker">Library</div>
              <h3>Curated Case Library</h3>
              <p>Real-world filings, judgments, and public records simplified into study-ready briefs.</p>
            </article>
          </div>
        </div>
      </section>

      {/* SUBJECT CATEGORIES */}
      <section className="pt-categories">
        <div className="pt-categories-inner">
          <h2 className="section-heading">Case Library — Browse by Domain</h2>

          <div className="pt-cats-grid">
            <Link to="/cases/criminal" className="domain-card">
              <div className="domain-title">Criminal Law</div>
              <div className="domain-meta">Evidence, Burden of Proof, Mens Rea</div>
            </Link>

            <Link to="/cases/contracts" className="domain-card">
              <div className="domain-title">Contracts</div>
              <div className="domain-meta">Breach, Remedies, NDA disputes</div>
            </Link>

            <Link to="/cases/torts" className="domain-card">
              <div className="domain-title">Torts</div>
              <div className="domain-meta">Negligence, Liability, Damages</div>
            </Link>

            <Link to="/cases/cyberlaw" className="domain-card">
              <div className="domain-title">Cyber & Data</div>
              <div className="domain-meta">Data breaches, privacy, IP</div>
            </Link>

            <Link to="/cases/corporate" className="domain-card">
              <div className="domain-title">Corporate & Finance</div>
              <div className="domain-meta">Fraud, fiduciary duty, insider trading</div>
            </Link>

            <Link to="/cases/ip" className="domain-card">
              <div className="domain-title">Intellectual Property</div>
              <div className="domain-meta">Copyright, Patent, Trade Secrets</div>
            </Link>
          </div>
        </div>
      </section>

      {/* NEW — PLATFORM UTILITIES SECTION */}
      <section className="pt-utilities">
        <div className="pt-utilities-inner">
          <h2 className="section-heading">Tools & Dashboards</h2>

          <div className="pt-utils-grid">

            <Link to="/analytics" className="util-card">
              <h3>Analytics Dashboard</h3>
              <p>View your radar chart, progress graphs, heatmaps, and skill trajectory.</p>
            </Link>

            <Link to="/precedents" className="util-card">
              <h3>Precedent Finder</h3>
              <p>Search AI-linked case precedents and strengthen your legal arguments.</p>
            </Link>

            <Link to="/instructor" className="util-card">
              <h3>Instructor Mode</h3>
              <p>Manage classrooms, student performance, and assignment packs.</p>
            </Link>

          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="pt-cta-banner">
        <div className="pt-cta-inner">
          <h3>Faculty & Institutions</h3>
          <p>Use Truth Trial for courses, assessments, and clinics. Request a demo or import your case packs.</p>
          <div className="banner-actions">
            <Link to="/contact" className="pt-cta primary small">Request Demo</Link>
            <Link to="/signup" className="pt-cta ghost small">Create Account</Link>
          </div>
        </div>
      </section>

      {/* FOOTER (light) */}
      <footer className="pt-footer">
        <div className="footer-inner">
          <div className="brand">Truth Trial</div>
          <div className="footer-links">
            <Link to="/about">About</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/privacy">Privacy</Link>
          </div>
          <div className="copyright">© {new Date().getFullYear()} Truth Trial</div>
        </div>
      </footer>

    </div>
  );
}
