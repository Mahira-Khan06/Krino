⚖️ Krino
An AI-powered legal investigation platform that trains your mind to think like a detective and reason like a lawyer.

What is Krino?
Most legal education is passive — read a judgment, memorize a doctrine, move on. Krino makes it active.
It's a case-solving platform where you investigate real-world-inspired legal cases, interrogate AI witnesses, analyze evidence, and submit a reasoned verdict — then get graded on your legal thinking by an AI judge using a structured rubric.
Built for law students, CS students interested in legal tech, and anyone who thinks like a detective.

Krino (Greek: κρίνω) — to judge, to decide, to distinguish.


Core Features
🕵️ AI Detective — Four Modes
ModeWhat it doesQuestioning ModeFree-form chat with AI playing witness or suspect — they can lie, avoid, or give partial truthsSocratic ModeAI flips it — asks YOU probing questions to test your assumptionsForensic ReasonerFeed it a contract clause or phone log — returns key facts, contradictions, probative weight, and suggested follow-upsCounterfactual Generator"If this evidence were altered, what alternate scenarios are plausible?" — tests burden-of-proof thinking
📊 Skill Analytics Dashboard
Tracks your growth across 8 dimensions:

🔎 Evidence Analysis
🧩 Logical Reasoning
💬 Interrogation Quality
⚖️ Legal Understanding
🧠 Critical Thinking
⏱ Time Efficiency
🔗 Precedent Matching
🔍 Attention to Detail

Visualized as radar charts + line graphs showing improvement over time.
🗂️ Evidence Timeline Builder
Drag & drop timeline editor that auto-links evidence to timestamps and highlights conflicts — e.g. CCTV footage vs. alibi statements.
📰 Auto-Summarize & Plain-Language Converter
Upload a judgment, police report, or news article → get a 3–5 bullet case brief and a plain-language paragraph summary instantly.
🔍 Precedent Finder
After submission, the system surfaces similar real-world cases and the relevant legal principle (proximate cause, mens rea, etc.) with short explanations.
📈 Interrogation Analysis Score
AI evaluates your questioning style — directness, follow-up quality, lie detection, red herring resistance. Gives you efficiency % and specific feedback.
🧑‍🏫 Instructor Mode
Teachers can create private classes, push cases to students, set deadlines, and view detailed analytics — common mistakes, time per evidence item, rubric breakdown, exportable grades.
👥 Peer Review & Collaborative Solving
Join teams, share notes, vote on best theory. Peer-reviewed analyses earn reputation points and increase accuracy score.
🎯 Adaptive Difficulty
Cases come in Easy / Intermediate / Advanced. AI adds red herrings and increases evidence complexity at higher levels.

Tech Stack
LayerTechnologyFrontendReact.js, Modular CSSBackendNode.js, Express.jsDatabaseMongoDBAI / NLPOpenAI APIEvidence PipelinePDF parser → name/date/claim extractorAuthJWT, Role-based (student / instructor / admin)AuditFull audit trail + versioning on all case interactions

Project Structure
krino/
├── /client                         # React frontend
│   └── /src
│       ├── /components
│       │   ├── AIChatModule.js     # Questioning + Socratic modes
│       │   ├── EvidenceTimelineEditor.js
│       │   ├── SkillRadarChart.js
│       │   └── HeatmapEvidenceUsage.js
│       └── /pages
│           ├── Dashboard.js        # Analytics + skill graphs
│           ├── /Cases              # Easy / Medium / Hard case flow
│           ├── /Learning           # Flashcards, micro-lessons
│           ├── InstructorDashboard.js
│           └── PeerReview.js
│
└── /server                         # Express + MongoDB
    ├── /models                     # User, Case, Evidence, Submission, SkillScores
    ├── /routes                     # Auth, cases, submissions, analytics, AI tools
    ├── /middleware                 # Auth, role protection, audit logger
    └── /services
        ├── aiInvestigationService.js
        ├── aiEvidenceService.js
        ├── skillAnalysisService.js
        └── precedentSearchService.js

Roadmap

 Project architecture & data models
 Core case structure + evidence schema
 AI questioning mode (Witness/Suspect chat)
 Evidence timeline builder UI
 Skill radar chart + analytics dashboard
 Rubric-based AI grading engine
 Instructor mode + classroom tools
 Precedent finder integration
 Peer review system
 Adaptive difficulty engine


Why I'm Building This
Legal reasoning is one of the hardest cognitive skills to teach — and almost no tool makes it interactive at this level. Krino sits at the intersection of AI, education, and systems design. The backend architecture alone (role-based access, audit trails, evidence pipelines, multi-mode AI services) is a serious engineering challenge worth solving.

<div align="center">
Built solo. Designed to be the platform I wish existed for legal-tech learning.
</div>
