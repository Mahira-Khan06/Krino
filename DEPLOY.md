# Deploy Krino on Vercel, Render and Atlas

## 1. Prepare a branch

Back up the existing repository. Use a private branch or staging project first. Put frontend, backend, checks and the root files directly at repository root. Keep .gitignore. Do not merge old generated files, keys or dependency folders into the new source. Never put private values in frontend. Rotate any previously published secrets.

From the extracted root run the following once, substituting your actual public Render origin.

```sh
node connect.mjs https://YOUR-SERVICE.onrender.com
```

Commit the resulting frontend/vercel.json. You can instead replace just replace-me.invalid with your API hostname there. Keep /api/:path* unchanged. The browser now uses same-origin /api through Vercel. Remove obsolete REACT_APP_API_URL overrides. The old api-settings.json file is unused. The exact hostname may be public. Never paste an Atlas URL here.

## 2. Render

Use backend as root, Node 24, build `npm ci --omit=dev`, start `npm start`, health endpoint /api/ready. Use backend/.env.production.example for variable names. Enter actual values only in Render.

| Variable | Set on Render |
|---|---|
| NODE_ENV | production |
| FRONTEND_URL | https://krino-law.vercel.app if still correct, no trailing slash |
| MONGO_URI | Your TLS Atlas URI with the intended database name. Use a dedicated account with access to that database only. Production writes and deletion use transactions. |
| JWT_SECRET | Unique random secret generated locally. Run the command below and store its output privately. |
| RESEND_API_KEY | Key for sending account verification and recovery links |
| MAIL_FROM | Address on your verified Resend sender domain. Disable click tracking for these emails and test that the URL fragment arrives intact. |
| OPENAI_API_KEY | Leave blank to disable paid AI. AI demonstrations and the game still work. |
| OPENAI_MODEL | A model available to your project that accepts the existing JSON chat requests |
| AI_SITE_DAILY / AI_USER_DAILY | Defaults of 300 and 60 requests. Set lower values for a pilot. Zero blocks use. |
| TRUSTED_PROXY_CIDRS | Leave empty until you verify your proxy chain. Configure only vetted ranges with forwarded client address handling. |

```sh
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64'))"
```

The production server requires email configuration and a secure frontend origin. It rejects missing email configuration on startup. Existing accounts without a verification date will need an email link to confirm ownership and set a password. Check legacy mixed-case email duplicates and working addresses before rollout. Accounts use a one-hour session. Login, password reset and logout should be tested on the real domain.

## 3. Protect and update the database

Restrict network access to the backend. Take an Atlas snapshot before migration, confirm retention and test recovery to an isolated cluster. Never test restores on live data. Verify the user email and user/case uniqueness indexes and the new TTL and assignment indexes. Use a staging copy for testing.

Run `npm run seed` once in backend against the intended database. The seeder adds missing cases including both new investigations and missing cards. It preserves matching case titles. If your original two stub cases still have at most one exhibit, inspect them before the optional `npm run seed -- --complete-stubs`. This replaces their evidence, witnesses and grading rubric. Skip this option for customized versions.

New accounts are students. After verifying an instructor’s identity, a database operator can set that specific verified user’s role to instructor and increment sessionVersion, then have them sign in again. Do not grant public role selection.

## 4. Vercel and launch verification

Use frontend as root, Node 24, npm ci, npm run build, output build. Publish the web client and matching server together. Do not mix versions. Use a different Render service, email credentials and Atlas database for staging.

1. Visit /api/ready through the Vercel domain. Expect {"ready":true}. If the backend sleeps, the client checks readiness with a bounded wait. Hosting outages or paused clusters still require operator action.
2. Sign up with a test address. Confirm delivery, verify the link, sign in, refresh and test sign-out and password reset. Check the secure HTTP-only cookie on the frontend domain. Verify the proxy preserves Origin, Cookie and Set-Cookie. Never paste cookie values into logs or tickets.
3. Check that separate users have separate records and rate limits. Watch for a shared proxy IP causing widespread 429 responses. Confirm the allowlisted frontend and deployment headers.
4. Play an investigation. Refresh after solving a room and verify saved progress. Check a classroom with two accounts. Test one fictional AI request with a small spending allowance.
5. Review provider limits, alerts, data use disclosures, deletion and retention before inviting users. If a release fails, switch both services back together and review migrations before restoring any data.
