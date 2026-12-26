import { cookie } from "./ticket.js";
import { verifyEmail } from "../services/email.js";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { id } from "./guards.js";
export const options = { issuer: "krino-api", audience: "krino-web" };
export async function requireAuth(req, res, next) {
  const deny = () => res.status(401).json({ message: "Please sign in again." });
  const token = cookie(req);
  if (!token) return deny();
  let claims;
  try {
    claims = jwt.verify(token, process.env.JWT_SECRET, {
      ...options,
      algorithms: ["HS256"],
      maxAge: "1h",
    });
  } catch {
    return deny();
  }
  if (!id.safeParse(claims.sub).success) return deny();
  const user = await User.findById(claims.sub).select("-passwordHash");
  if (
    !user ||
    (verifyEmail() && !user.verifiedAt) ||
    claims.v !== user.sessionVersion
  )
    return deny();
  if (req.headers["x-krino-user"] && req.headers["x-krino-user"] !== user.id)
    return deny();
  req.user = user;
  req.expires = claims.exp * 1000;
  next();
}
