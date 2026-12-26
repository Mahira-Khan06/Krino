<p align="center"><img src="frontend/src/assets/brand.webp" width="96" alt=""></p>
<h1 align="center"><samp>◆ K R I N O ◆</samp></h1><p align="center">
  <a href="https://krino-law.vercel.app/"><strong>▶ OPEN LIVE DEMO</strong></a>
  &nbsp; ◆ &nbsp; <a href="#setup">Setup</a>
  &nbsp; ◆ &nbsp; <a href="#api">API</a>
  &nbsp; ◆ &nbsp; <a href="#design-notes">Design notes</a>
  &nbsp; ◆ &nbsp; <a href="SECURITY.md">Security</a>
</p>Krino is a full-stack legal training platform. Students submit written arguments, get feedback on each part of their reasoning and track progress over time. Instructors create assignments, set deadlines and review submissions.

Stack · React · Node.js · Express · MongoDB · OpenAI · Vercel · Render
Features
- AI assessment — Score Issue, Rule, Application and Conclusion (IRAC) separately. The API validates the response and calculates the final score.
- Progress sync — Save work across devices. If two tabs edit the same revision, the second save returns 409 Conflict and the user can export the unsynced checkpoint.
- Classrooms — Join by invitation code, submit once before the deadline and receive private instructor feedback.
- Analytics — Calculate skill averages, weekly scores and activity by weekday from graded submissions.
- Accounts — Email verification, password recovery, revocable sessions and account deletion.
- Usage limits — Apply per-IP throttling and shared hourly and daily quotas for AI requests.
Architecture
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
Vercel serves the frontend and forwards /api/* to Render. The browser uses one origin for the app and its session cookie. Only the backend holds database and provider credentials.
Layer	Technology	Responsibility
Frontend	React 18, React Router 7, Chart.js	Routing, forms and progress charts
Rendering	Canvas, Shadow DOM, Web Audio	Animation, isolated styles and sound
Build	esbuild	Minified JavaScript and separately cached assets with hashed filenames
API	Node.js, Express 5, Zod	REST routing, input validation and response schemas
Storage	MongoDB, Mongoose	Unique indexes, revision checks and transactions
Authentication	bcryptjs, JWT	Password hashing and session verification
Tests	Node.js test runner, Playwright, Chromium	API integration and browser regression tests
Setup
Install Node.js 24 with npm and start MongoDB Community Server on 127.0.0.1:27017. Run the launcher from the repository root.
node local.mjs
Open http://127.0.0.1:3000. On Windows, you can also double-click [Start-Krino.cmd](Start-Krino.cmd).

The launcher installs missing dependencies, seeds krino_academy_local, builds the frontend and starts the server. Local accounts skip email verification. Restarting the launcher invalidates local sessions. Set KRINO_LOCAL_AI_KEY to enable paid AI calls locally.
Environment variables
The table covers the standalone backend. The [local launcher](local.mjs) supplies its own development settings. See [.env.production.example](backend/.env.production.example) for the production template.
Variable	Default or requirement	Purpose
NODE_ENV	production on Render	Enable secure cookies, email verification and database transactions
PORT	5000	Express listening port
FRONTEND_URL	Required	Exact allowed origin, without a trailing slash
MONGO_URI	Required	MongoDB connection string including the database name
JWT_SECRET	Required	Random server secret for session signing and keyed digests
RESEND_API_KEY, MAIL_FROM	Required in production	Account email delivery through a verified sender
OPENAI_API_KEY	Unset	Enables AI endpoints when configured
OPENAI_MODEL	gpt-4.1-mini	Model used for feedback and analysis
AI_USER_DAILY, AI_SITE_DAILY	60, 300	Daily AI request caps per account and across the service
TRUSTED_PROXY_CIDRS	Unset	Verified proxy ranges for client IP handling
Keep secrets in the backend environment. Commit only example values.
API
All routes use the /api prefix. Browser writes require the configured origin and the X-Krino: web header. Send JSON bodies with Content-Type: application/json.
Accounts
Method and path	What it does
POST /api/auth/signup	Register with email, password and optional name. Passwords require at least 12 characters and at most 72 bytes.
POST /api/auth/login	Check credentials and issue a session cookie for an eligible account.
GET /api/auth/me	Return the signed-in user and session expiry.
POST /api/auth/logout	Revoke existing sessions for the account.
POST /api/auth/recover	Request a verification or reset link by email.
POST /api/auth/complete	Consume a single-use token and set a password.
DELETE /api/auth/me	Confirm the current password and delete the account and associated records.
Assessment and progress
Method and path	What it does
GET /api/ready	Return 200 when MongoDB is connected, otherwise 503.
GET /api/cases	List public metadata. Filter with /api/cases/domain/:name or /api/cases/difficulty/:level.
GET /api/cases/:id	Load the case record without the private grading rubric.
POST /api/cases/evaluate	Accept caseId, userAnswer and revision. Return the score, IRAC breakdown and feedback.
POST /api/ai/tools	Validate the selected tool and its input, then return structured output.
GET /api/progress/:caseId	Retrieve the current learner’s saved work and revisions.
POST /api/progress/save	Save evidence references and chat against the expected draft revision.
GET /api/analytics/:userId	Return the account owner’s skill averages, activity and weekly scores.
GET /api/campaign, POST /api/campaign	Read or conditionally update a checkpoint.
<details>
<summary><strong>Classroom endpoints and error codes</strong></summary>Method and path	What it does
GET /api/class	List assignments visible to the signed-in user.
POST /api/class/create	Create an assignment with a title, brief and deadline. Return an invite code.
POST /api/class/join	Join using the 16-character invitation code.
POST /api/class/submit	Accept one answer per enrolled student before the deadline.
POST /api/class/review	Let the assignment owner leave feedback for a student.
Common responses include 400 for invalid input, 401 for an invalid session, 403 for denied access, 409 for conflicting writes, 413 for oversized requests and 429 for rate limits.
</details>Design notes
Concurrent saves. Two tabs load revision 7. The first save matches the owner and revision, updates the checkpoint and increments the revision to 8 in one MongoDB operation. The second save still expects 7, so it matches no document and returns 409. The client keeps the unsynced copy available for export. [Checkpoint route](backend/routes/campaign.js)

Data model. A unique compound index on (user, caseId) keeps one progress record per learner and case. Separate draftVersion and gradeVersion fields allow a chat update and a grade update to proceed independently. Analytics use the latest grade for each case. [Schema](backend/models/CaseProgress.js) · [Write logic](backend/services/revisions.js)

Duplicate submissions. A single conditional update checks enrollment, the deadline and whether the student already submitted. Only a matching document receives the new answer. This also handles a double-click without a separate read before the write. [Classroom route](backend/routes/class.js)

AI costs. MongoDB stores shared counters keyed by scope, time window and a keyed digest of the identity. Each request increments a counter atomically. A TTL index cleans up expired records. In the [concurrency test](backend/test/integration.test.js), eight simultaneous requests compete for three slots. Exactly three are admitted. Fixed windows can still allow bursts around a boundary.

Retries. Concurrent calls in a tab share one readiness check. The client retries eligible reads up to twice after network or server failures. It never automatically replays a submission. The provider call runs before the final revision check, so a rejected stale grade can still incur a charge. [HTTP client](frontend/src/api/client.js) · [Evaluation route](backend/routes/case.routes.js)
Security
- Passwords use bcrypt with a cost factor of 12. Production sessions use one-hour JWTs in Secure, HttpOnly, SameSite=Strict cookies.
- Each authenticated request checks a session version in MongoDB. Sign-out and password resets invalidate previously issued tokens.
- Verification and recovery links expire after 15 minutes. The server stores a keyed digest and consumes the token atomically.
- Express enforces origin checks, security headers and a 48 KiB JSON body limit. The server derives account ownership from the session.
- AI requests send submitted text and relevant context to OpenAI. Use fictional material and verify generated feedback.
See [SECURITY.md](SECURITY.md) for operational limits and production checks.
Scripts and deployment
Directory	Command	Purpose
Root	node local.mjs	Run the full application locally
frontend	npm ci && npm run build	Build the web client into build/
backend	npm ci && npm test	Run integration tests with local MongoDB and a simulated AI provider
backend	npm run seed	Insert missing records into the configured database
backend	npm start	Start the Express API
For deployment, run node connect.mjs https://YOUR-SERVICE.onrender.com from the root and commit the updated Vercel rewrite. Follow [DEPLOY.md](DEPLOY.md) for database backups, email configuration and release checks.

[Browser and recovery tests](checks/README.md) · [Local test results](checks/results.txt) · [API source](backend/routes/)
<p align="center"><code>KRINO ◆ NIGHT COURT</code> &nbsp; Developed by <strong>Mahira Khan</strong></p>
