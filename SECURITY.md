# Web security and operational limits

## Controls in the source

- The Express service checks the exact configured browser origin and a custom header for changes, uses Helmet and limits request sizes. The web frontend connects to its own /api path. Production session cookies have the __Host- prefix, Secure, HttpOnly, a one-hour lifetime and SameSite Strict. JWT verification checks issuer, audience, algorithm, expiration and the database session version. Web storage holds a non-secret expiry hint. Successful logout and reset revoke prior sessions.
- New production users and legacy users without a verification date must confirm their mailbox and set a password. Links carry a random 256-bit token in the fragment and expire after 15 minutes. The database stores a keyed digest. New links replace old ones. Consumption is atomic. Email is sent asynchronously. Check delivery logs if links do not arrive. Mail quotas apply.
- Only authorized instructor roles can issue assignments or review their own students. Students see their own work. Treat invitation codes as private. Graded practice uses backend evaluation. Puzzles and user-controlled checkpoints are for self-study.
- Campaign, draft and grade revisions prevent stale overwrites. The server rejects stale writes. The game offers retry, export or the server version. Exports are for reference, with no automatic import. Edited arguments are retained in the browser tab until successful submission or sign-out. Only the latest grade per case feeds analytics. The app does not merge simultaneous edits. The last submitted instructor feedback replaces previous feedback.
- AI inputs and result shapes are checked. Requests have bounded response sizes, no SDK retries, a timeout and server-side context. Text remains untrusted. Generated output may be inaccurate or manipulated. Never use real client facts or use the output to make legal or academic decisions.
- MongoDB counters enforce shared hourly and daily AI request ceilings by account and site, with TTL cleanup. Fixed windows reset at clock boundaries. Failed calls can count. Additional per-process IP limits protect the API. Budget warnings appear in server logs at 80 percent and the first excess. Configure external alerts on those messages, repeated failures, email failures and availability. Set provider-side spend controls. Request counts do not guarantee a currency limit.
- Production progress updates and account deletion use database transactions. The local standalone database uses sequential writes. Deleting a user also deletes their active class submissions and any assignments they own. Test deletion under concurrent requests in staging. Reconcile deleted records after a restore. Set retention for server logs and backups. Limit access to the database, repository and logs.

## Deployment boundaries

No production keys, hosted settings or live data were used in the local checks. The service cannot unpause Atlas or prevent cold starts. Test the proxy and session cookie on your own staging domain before opening registration. Keep the frontend and service together on the same release. Do not enable broad trust of forwarding headers. Do not log recovery links, credentials, submissions or cookies. Production email delivery and external alerts require operator configuration.

The dependency checks are point-in-time npm audit results. Repeat after updates. The checks do not establish absence of security defects. Arrange a separate review before use with sensitive information.

## Reference material

- https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- https://resend.com/docs/api-reference/emails/send-email
- https://vercel.com/docs/routing/rewrites
