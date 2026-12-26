export const production = () => process.env.NODE_ENV === "production";
export const name = () => (production() ? "__Host-krino" : "krino_dev");
export const flags = () => ({
  httpOnly: true,
  sameSite: "strict",
  secure: production(),
  path: "/",
});
export const cookie = (req) =>
  (req.headers.cookie || "")
    .split(/;\s*/)
    .find((x) => x.startsWith(name() + "="))
    ?.slice(name().length + 1);
export const clear = (res) => res.clearCookie(name(), flags());
