import mongoose from "mongoose";
import { Class } from "./class.js";
import { name as cookieName, flags, clear } from "../middleware/ticket.js";
import { quota, fingerprint } from "../middleware/usage.js";
import { send, verifyEmail } from "../services/email.js";
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import User from "../models/User.js";
import Progress from "../models/CaseProgress.js";
import Analytics from "../models/UserAnalytics.js";
import { requireAuth, options } from "../middleware/auth.js";
import { limit, check } from "../middleware/guards.js";
const router = express.Router();
const credentials = z.strictObject({
  email: z.string().trim().max(254).email(),
  password: z.string().min(1).max(256),
});
const registration = credentials.extend({
  name: z.string().trim().max(80).optional(),
  password: z
    .string()
    .min(12)
    .refine((s) => Buffer.byteLength(s) <= 72),
});
const dummy = bcrypt.hashSync("no account", 12);
const publicUser = ({ _id: id, name, email, role, createdAt }) => ({
  id,
  name,
  email,
  role,
  createdAt,
});
function session(res, user) {
  const token = jwt.sign({ v: user.sessionVersion }, process.env.JWT_SECRET, {
    ...options,
    subject: String(user._id),
    algorithm: "HS256",
    expiresIn: "1h",
  });
  res.cookie(cookieName(), token, { ...flags(), maxAge: 3600000 });
  res.json({
    success: true,
    data: { expires: Date.now() + 3600000, user: publicUser(user) },
  });
}
router.post(
  "/signup",
  limit(5, 900000),
  check(registration),
  quota("signup", (r) => r.ip, 10, 900000),
  async (req, res) => {
    const { name, email, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 12);
    const normalized = email.toLowerCase();
    if (
      await User.exists({ email: normalized }).collation({
        locale: "en",
        strength: 2,
      })
    )
      return verifyEmail()
        ? res.json({ data: { verify: true } })
        : res
            .status(409)
            .json({ message: "Cannot create account with these details." });
    const user = await User.create({ name, email: normalized, passwordHash });
    if (verifyEmail()) {
      send(user, "verify");
      return res.json({ data: { verify: true } });
    }
    session(res, user);
  },
);
router.post(
  "/login",
  limit(10, 900000),
  check(credentials),
  quota("login", (r) => r.body.email.toLowerCase(), 12, 900000),
  async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() }).collation({
      locale: "en",
      strength: 2,
    });
    const ok = await bcrypt.compare(password, user?.passwordHash || dummy);
    if (!user || !ok)
      return res.status(401).json({ message: "Invalid credentials" });
    if (verifyEmail() && !user.verifiedAt) {
      send(user, "verify");
      return res.json({ data: { verify: true } });
    }
    session(res, user);
  },
);
router.get("/me", requireAuth, (req, res) =>
  res.json({ data: { ...publicUser(req.user), expires: req.expires } }),
);
router.post("/logout", requireAuth, async (req, res) => {
  await User.updateOne({ _id: req.user._id }, { $inc: { sessionVersion: 1 } });
  clear(res);
  res.json({ success: true });
});
router.delete(
  "/me",
  limit(5, 900000),
  requireAuth,
  check(z.strictObject({ password: credentials.shape.password })),
  async (req, res) => {
    const user = await User.findById(req.user._id);
    if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash)))
      return res.status(403).json({ message: "Check password" });
    async function remove(session) {
      const opts = session ? { session } : {};
      const deleted = await User.deleteOne(
        { _id: user._id, passwordHash: user.passwordHash },
        opts,
      );
      if (!deleted.deletedCount) throw Error("Account changed");
      await Class.deleteMany({ owner: user.id }, opts);
      await Class.updateMany(
        { students: user.id },
        { $pull: { students: user.id, work: { student: user.id } } },
        opts,
      );
      await Progress.deleteMany({ user: user._id }, opts);
      await Analytics.deleteMany({ userId: user.id }, opts);
    }
    if (
      process.env.NODE_ENV === "production" ||
      process.env.DB_TRANSACTIONS === "true"
    )
      await mongoose.connection.transaction(remove);
    else await remove();
    clear(res);
    res.json({ success: true });
  },
);
router.post(
  "/recover",
  limit(6, 900000),
  check(z.strictObject({ email: credentials.shape.email })),
  quota("recover", (r) => r.ip, 10, 900000),
  async (req, res) => {
    if (!verifyEmail() && !process.env.RESEND_API_KEY)
      return res
        .status(503)
        .json({ message: "Email delivery is disabled locally." });
    const user = await User.findOne({
      email: req.body.email.toLowerCase(),
    }).collation({ locale: "en", strength: 2 });
    if (user) send(user, user.verifiedAt ? "reset" : "verify");
    res.json({ success: true });
  },
);
router.post(
  "/complete",
  limit(10, 900000),
  check(
    z.strictObject({
      token: z.string().regex(/^[a-f0-9]{64}$/),
      password: registration.shape.password,
    }),
  ),
  async (req, res) => {
    const hash = fingerprint(req.body.token);
    const passwordHash = await bcrypt.hash(req.body.password, 12);
    const u = await User.findOneAndUpdate(
      { "mailTask.hash": hash, "mailTask.until": { $gt: new Date() } },
      {
        $unset: { mailTask: 1 },
        $set: { verifiedAt: new Date(), passwordHash },
        $inc: { sessionVersion: 1 },
      },
    );
    if (!u)
      return res
        .status(400)
        .json({
          message: "Link expired or already used. Request a new email.",
        });
    clear(res);
    res.json({ success: true });
  },
);
export default router;
