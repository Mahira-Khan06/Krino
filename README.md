<p align="center"><img src="frontend/src/assets/brand.webp" width="96" alt="Krino logo"></p>

<h1 align="center"><samp>◆ K R I N O ◆</samp></h1>

<p align="center">
  <a href="https://krino-law.vercel.app/"><strong>▶ OPEN LIVE DEMO</strong></a>
  &nbsp; ◆ &nbsp; <a href="#setup">Setup</a>
  &nbsp; ◆ &nbsp; <a href="#folder-structure">Structure</a>
  &nbsp; ◆ &nbsp; <a href="#security">Security</a>
</p>

## What is Krino?

Krino is a full-stack legal training platform that turns written legal reasoning into structured, measurable feedback. Students argue a case, and each answer is assessed on the four parts of the **IRAC** method (Issue, Rule, Application, Conclusion). Instructors run classrooms with assignments, deadlines and private reviews, while learners track how their skills change over time.

It is built as a **React 18** client and an **Express 5** REST API backed by **MongoDB**, with OpenAI handling assessment. The engineering focus is on keeping data correct and costs controlled when things go wrong:

- **Validated AI output:** model responses are checked by the API, which calculates the final score itself. The private grading rubric is never sent to the client.
- **Optimistic concurrency:** revision checks reject stale writes with `409 Conflict`, so one tab cannot silently overwrite another. Drafts and grades are versioned separately.
- **Atomic operations:** a single conditional update prevents duplicate or late classroom submissions.
- **Shared rate limiting:** MongoDB counters cap AI usage per user and across the service. A concurrency test confirms that eight simultaneous requests for three slots admit exactly three.
- **Secure sessions:** `HttpOnly` JWT cookies, server-side revocation, and single-use, expiring email tokens protect accounts.

The frontend uses Canvas, Shadow DOM and Web Audio for an immersive courtroom experience. The app is deployed on **Vercel** and **Render** with **MongoDB Atlas**, and is covered by API integration tests and Playwright browser tests.

## Features

- ⚖️ **AI assessment:** scores Issue, Rule, Application and Conclusion (IRAC) separately. The API validates the response and calculates the final score.
- 🔄 **Progress sync:** saves work across devices. A conflicting edit returns `409 Conflict`, and the unsynced copy can be exported.
- 🏛️ **Classrooms:** join by invitation code, submit once before the deadline and receive private instructor feedback.
- 📊 **Analytics:** skill averages, weekly scores and weekday activity from graded submissions.
- 👤 **Accounts:** email verification, password recovery, revocable sessions and account deletion.
- 🚦 **Usage limits:** per-IP throttling and shared hourly and daily AI quotas.

## Tech stack

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React 18, React Router 7, Chart.js | Routing, forms, progress charts |
| Rendering | Canvas, Shadow DOM, Web Audio | Animation, isolated styles, sound |
| Build | esbuild | Minified, hashed assets |
| API | Node.js, Express 5, Zod | REST routing and validation |
| Database | MongoDB, Mongoose | Indexes, revision checks, transactions |
| Auth | bcryptjs, JWT | Password hashing, sessions |
| AI and email | OpenAI, Resend | Feedback and account email |
| Testing | Node.js test runner, Playwright, Chromium | API and browser tests |
| Hosting | Vercel, Render, MongoDB Atlas | Frontend, backend, database |

## Architecture

```mermaid
flowchart LR
    A["React client"] -->|HTTPS| B["Vercel"]
    B -->|/api/*| C["Express on Render"]
    C -->|Mongoose| D[("MongoDB Atlas")]
    C -->|Assessment| E["OpenAI"]
    C -->|Account email| F["Resend"]
    classDef navy fill:#101a30,stroke:#e6ac57,color:#ffdd98
    classDef teal fill:#102b30,stroke:#70cbbb,color:#bdf4df
    class A,B,C navy
    class D,E,F teal
```

Vercel serves the frontend and forwards `/api/*` to Render, so the browser uses one origin for the app and its session cookie. Only the backend holds database and provider credentials.

## Folder structure

```text
krino/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js              # HTTP client and retries
│   │   └── assets/
│   │       └── brand.webp             # Logo
│   └── package.json
├── backend/
│   ├── models/
│   │   └── CaseProgress.js            # Progress schema
│   ├── routes/
│   │   ├── campaign.js                # Checkpoints
│   │   ├── case.routes.js             # Cases and evaluation
│   │   └── class.js                   # Classrooms
│   ├── services/
│   │   └── revisions.js               # Revision write logic
│   ├── test/
│   │   └── integration.test.js        # API tests
│   ├── .env.production.example
│   └── package.json
├── checks/
│   ├── README.md                      # Browser and recovery tests
│   └── results.txt
├── local.mjs                          # Local launcher
├── connect.mjs                        # Connects Vercel to Render
├── Start-Krino.cmd                    # Windows launcher
├── DEPLOY.md
├── SECURITY.md
└── README.md
```

## Setup

Install Node.js 24 with npm, then start MongoDB Community Server on `127.0.0.1:27017`. From the repository root, run:

```bash
node local.mjs
```

Open `http://127.0.0.1:3000`. On Windows, you can double-click [Start-Krino.cmd](Start-Krino.cmd).

The launcher installs missing dependencies, seeds `krino_academy_local`, builds the frontend and starts the server. Local accounts skip email verification. Set `KRINO_LOCAL_AI_KEY` to enable paid AI calls. See [.env.production.example](backend/.env.production.example) for production variables and [DEPLOY.md](DEPLOY.md) for deployment.

## Design notes

- **Concurrent saves:** an update must match the expected revision, so a stale tab cannot overwrite newer work.
- **Duplicate submissions:** one conditional update checks enrollment, deadline and prior submission together.
- **AI costs:** atomic MongoDB counters enforce shared quotas, and a TTL index removes expired records. Fixed windows can still allow bursts at a boundary.
- **Retries:** eligible reads retry up to twice. Submissions are never replayed automatically.

## Security

- 🔐 Passwords are hashed with bcrypt (cost 12).
- 🍪 Production sessions use one-hour JWTs in `Secure`, `HttpOnly`, `SameSite=Strict` cookies.
- ♻️ A session version check lets sign-out and password reset revoke old tokens.
- ⏱️ Verification and recovery links are single-use and expire after 15 minutes.
- 🛡️ Express enforces origin checks, security headers and a 48 KiB JSON body limit.
- 🤖 AI requests send submitted text to OpenAI. Use fictional material and verify the feedback.

See [SECURITY.md](SECURITY.md) for operational limits and production checks.

---

<p align="center"><code>KRINO ◆ NIGHT COURT</code> &nbsp; Developed by <strong>Mahira Khan</strong></p>
