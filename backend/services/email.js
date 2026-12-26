import { randomBytes } from "node:crypto";
import { charge, fingerprint } from "../middleware/usage.js";
import User from "../models/User.js";
export const verifyEmail = () =>
  process.env.NODE_ENV === "production" || process.env.VERIFY_EMAIL === "true";
export async function issue(user, purpose) {
  if (
    !(await charge("mail-address", user.email, 4, 3600000)) ||
    !(await charge("mail-total", 1, 100))
  )
    return;
  const token = randomBytes(32).toString("hex");
  const task = {
    hash: fingerprint(token),
    until: new Date(Date.now() + 15 * 60000),
    purpose,
  };
  const updated = await User.updateOne(
    {
      _id: user.id,
      sessionVersion:
        user.sessionVersion === 0 ? { $in: [null, 0] } : user.sessionVersion,
    },
    { $set: { mailTask: task } },
  );
  if (!updated.matchedCount) return;
  const url = process.env.FRONTEND_URL + "/recover#" + token;
  const subject =
    purpose === "verify"
      ? "Verify your Krino email"
      : "Reset your Krino password";
  const message = {
    from: process.env.MAIL_FROM,
    to: [user.email],
    subject,
    text:
      subject +
      " and set your password within 15 minutes.\n" +
      url +
      "\nIf you did not request this, ignore this email.",
  };
  if (process.env.NODE_ENV === "test" && process.env.MOCK_MAIL === "true") {
    outbox.push(message);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + process.env.RESEND_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(message),
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!res.ok) throw Error("Email failed");
}
export const outbox = [];
export function send(user, purpose) {
  issue(user, purpose).catch(() =>
    console.error("Account email delivery failed"),
  );
}
