<div align="center">

<img src="https://img.shields.io/badge/STATUS-In%20Active%20Development-gold?style=for-the-badge&labelColor=0a0a0a" />

# ⚖️ KRINO

### *An AI-assisted legal training platform — practice IRAC, analyze exhibits, and receive rubric-driven feedback.*

[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)](https://openai.com/)

</div>

---

## What is Krino?

Legal education has three fundamental problems: **passive memorization, zero simulation, and no personalized feedback.**

Krino solves all three.

It's a full-stack legal training platform where you analyze real-world-inspired cases, apply IRAC reasoning, interrogate AI witnesses, and receive rubric-graded feedback on your legal thinking — broken down by Issue, Rule, Application, and Conclusion.

Built for law students, CS students exploring legal-tech, and anyone who thinks in systems and arguments.

> *Krino (Greek: κρίνω) — to judge, to decide, to distinguish.*

---

## Core Features

### 🏛️ Courtroom Simulation Engine
Each case includes a detailed factual background, evidence files, witness statements, suspect profiles, contradictions, and legal reasoning prompts. You act as legal analyst or defence counsel — evaluate evidence, identify reasonable doubt, build arguments, and submit a conclusion.

Cases span three difficulty tiers:
- **Easy** — clear facts, direct application of legal principles
- **Medium** — contradictory testimony, circumstantial reasoning
- **Hard** — unreliable witnesses, manipulated evidence, ambiguous timelines, psychological pressure

### 📚 Case Library — Six Legal Domains
Browse and solve cases organized by domain:

| Domain | Focus Areas |
|---|---|
| Criminal Law | Evidence, Burden of Proof, Mens Rea |
| Contracts | Breach, Remedies, NDA disputes |
| Torts | Negligence, Liability, Damages |
| Cyber & Data | Data breaches, Privacy, IP |
| Corporate & Finance | Fraud, Fiduciary duty, Insider trading |
| Intellectual Property | Copyright, Patent, Trade Secrets |

### 🧠 AI Legal Tools

**Forensic Legal Reasoner** — Parse contracts, extract issues, detect contradictions, understand burden of proof. Returns key facts, probative weight, and suggested follow-ups.

**Rubric-Based Feedback** — Submit an IRAC answer, receive a scored breakdown across Issue, Rule, Application, and Conclusion with explainable AI commentary on where you excelled or missed.

**Socratic Questioning Mode** — Instead of giving answers, the AI challenges your reasoning. Why did you reach that conclusion? Are your assumptions justified? Does the evidence actually support that inference?

**Counterfactual Generator** — Modify case facts and observe how legal outcomes shift. Change intent, remove evidence, alter witness credibility. Teaches how small factual differences change everything legally.

**AI Case Brief Generator** — Converts dense judgments, police reports, or filings into structured IRAC briefs and plain-language summaries.

**Precedent Finder** — Search AI-linked case precedents to strengthen arguments. Surfaces similar real-world cases and the relevant legal principle.

### 📊 Analytics Dashboard
Track legal reasoning growth across multiple skill dimensions — visualized as radar charts, progress graphs, heatmaps, and overall skill trajectory over time.

### 🧑‍🏫 Instructor Mode
Manage classrooms, create and assign cases, set deadlines, track student submissions, and view detailed performance analytics. Built for law schools, moot court trainers, and legal bootcamps.

### 📖 Learning Paths & Indian Law Flashcard System
Structured legal education hub with micro-lessons, IRAC training, and a MongoDB-backed flashcard system covering IPC provisions, Evidence Act sections, Constitutional principles, and CrPC concepts — each with simplified explanations and real-world relevance.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, React Router, Framer Motion, Chart.js |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | Token-based auth, protected routes, role-aware structure |
| AI Layer | OpenAI API — reasoning, feedback, summarization |
| Styling | Custom CSS modules, ornate courtroom design system |

---

## Project Structure

```
krino/
├── /client                              # React frontend
│   └── /src
│       ├── /components
│       │   ├── AIChatModule.js          # Socratic + Forensic Reasoner modes
│       │   ├── EvidenceTimelineEditor.js
│       │   ├── SkillRadarChart.js       # Analytics visualization
│       │   ├── HeatmapEvidenceUsage.js
│       │   └── CaseSummaryBox.js        # Auto-summarizer UI
│       │
│       └── /pages
│           ├── Home.js
│           ├── Dashboard.js             # Skill graphs, analytics, heatmaps
│           ├── Analytics.js
│           ├── /Cases
│           │   ├── CaseCategories.js    # Domain browser
│           │   ├── EasyCases.js
│           │   ├── MediumCases.js
│           │   ├── HardCases.js
│           │   └── CaseDetail.js        # Evidence + AI chat + timeline
│           ├── /Learning
│           │   ├── Flashcards.js        # Indian law — IPC, Evidence Act, CrPC
│           │   ├── MicroLessons.js
│           │   └── PrecedentFinder.js
│           ├── InstructorDashboard.js
│           └── Classrooms.js
│
└── /server                              # Express + MongoDB
    ├── /models
    │   ├── User.js
    │   ├── Case.js
    │   ├── Evidence.js
    │   ├── Submission.js
    │   ├── SkillScores.js
    │   ├── Classroom.js
    │   └── AuditTrail.js
    ├── /routes
    │   ├── authRoutes.js
    │   ├── caseRoutes.js
    │   ├── submissionRoutes.js
    │   ├── analyticsRoutes.js
    │   ├── instructorRoutes.js
    │   └── aiToolsRoutes.js
    ├── /middleware
    │   ├── authMiddleware.js
    │   ├── roleProtection.js            # Student / Instructor / Admin
    │   └── auditLogger.js              # Full audit trail on all interactions
    └── /services
        ├── aiInvestigationService.js    # Witness/suspect chat + Socratic mode
        ├── aiEvidenceService.js         # Summarize, extract facts, IRAC grading
        ├── skillAnalysisService.js      # Radar chart metrics
        └── precedentSearchService.js    # Case law lookup
```

---

## Roadmap

- [x] Full UI — landing, case library, tools, dashboard, learning paths
- [x] Navigation — Home, Dashboard, Cases, Analytics, Learning Paths, Tools
- [x] Case domain system — 6 legal domains with difficulty tiers
- [x] Auth system — login/signup, protected routes
- [x] MongoDB schema — Users, Cases, Evidence, Submissions, SkillScores
- [x] Indian law flashcard system
- [x] Modular backend — AI tools routes, analytics routes, instructor routes
- [ ] OpenAI integration — live Forensic Reasoner + Rubric grading
- [ ] Socratic questioning mode (live AI)
- [ ] Analytics dashboard — live Chart.js radar + heatmaps wired to real data
- [ ] Precedent Finder — AI-linked case law search
- [ ] Instructor mode — classroom management + student analytics
- [ ] Counterfactual Generator
- [ ] Peer review + collaborative case solving

---

## Why I Built This

Legal reasoning is one of the hardest cognitive skills to train — and no platform does it interactively at this level. Krino sits at the intersection of AI, education, and systems design. The engineering alone — role-based access, full audit trails, multi-mode AI services, evidence pipelines, IRAC rubric grading — is a serious problem worth solving. The product vision is equally serious: make legal thinking measurable, teachable, and interactive.

---

<div align="center">

*Built solo. Designed to be the platform that didn't exist for legal-tech education.*

**KRINO — Judge. Decide. Distinguish.**

</div>
