import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">TruthTrail</h1>
          <p className="hero-tagline">
            Where real cases meet real investigations. Become the detective.
          </p>
        </div>
      </div>

      {/* WHY TRUTHTRAIL SECTION */}
      <section className="why-section">
        <h2 className="section-title">Why TruthTrail?</h2>
        <p className="section-text">
          Law students rarely get hands-on exposure to real cases. Traditional case files
          are long, boring, and filled with jargon — making students skip them entirely.
          TruthTrail gamifies real investigations so you can develop critical thinking,
          legal reasoning, and detective-level analysis in a fun interactive way.
        </p>

        <div className="features-container">
          <div className="feature-card">
            <h3 className="feature-title">Real World Cases</h3>
            <p className="feature-text">
              No fake stories. All mysteries are pulled from real news, court archives,
              and public datasets.
            </p>
          </div>

          <div className="feature-card">
            <h3 className="feature-title">AI Detective Assistant</h3>
            <p className="feature-text">
              Ask questions, interrogate suspects, analyze evidence — your AI partner
              never sleeps.
            </p>
          </div>

          <div className="feature-card">
            <h3 className="feature-title">Skill Growth</h3>
            <p className="feature-text">
              Every case sharpens logic, reasoning, and investigative ability — with
              performance analytics coming soon.
            </p>
          </div>
        </div>
      </section>

      {/* MURDER MYSTERY SECTION */}
      <section className="murder-section">
        <h2 className="murder-title">Solve a Murder Mystery</h2>
        <p className="murder-subtitle">
          Choose your difficulty level and dive into real investigative cases.
        </p>

        <div className="levels-container">

          {/* EASY */}
          <div className="level-box">
            <h3 className="level-title easy">🟢 Easy</h3>
            <p className="level-desc">Beginner-friendly cases with clear clues.</p>

            <div className="case-list">

              <div className="case-card">
                <h4 className="case-title">The Missing Roommate</h4>
                <p className="case-snippet">
                  A college student disappears after a hostel festival night...
                </p>
              </div>

              <div className="case-card">
                <h4 className="case-title">Park Bench Incident</h4>
                <p className="case-snippet">
                  Early morning joggers discover a lifeless body on a bench...
                </p>
              </div>

            </div>
          </div>

          {/* MEDIUM */}
          <div className="level-box">
            <h3 className="level-title medium">🟡 Medium</h3>
            <p className="level-desc">Deeper clues, more suspects, trickier motives.</p>

            <div className="case-list">

              <div className="case-card">
                <h4 className="case-title">The Art Studio Tragedy</h4>
                <p className="case-snippet">
                  A painter is found dead inside a locked studio...
                </p>
              </div>

              <div className="case-card">
                <h4 className="case-title">Highway Motel Case</h4>
                <p className="case-snippet">
                  A traveler checks in at 10pm — and never checks out...
                </p>
              </div>

            </div>
          </div>

          {/* HARD */}
          <div className="level-box">
            <h3 className="level-title hard">🔴 Hard</h3>
            <p className="level-desc">Complex, multi-layered investigations.</p>

            <div className="case-list">

              <div className="case-card">
                <h4 className="case-title">Midnight Ferry Murder</h4>
                <p className="case-snippet">
                  A body is found aboard a ferry with no passengers recorded...
                </p>
              </div>

              <div className="case-card">
                <h4 className="case-title">The Vanishing Heiress</h4>
                <p className="case-snippet">
                  An heiress disappears hours before signing a billion-dollar deal...
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;
