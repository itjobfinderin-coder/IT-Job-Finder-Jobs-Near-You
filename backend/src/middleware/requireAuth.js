import jwt from "jsonwebtoken";

// Verifies the Bearer JWT issued by /api/auth/login and exposes { id, role } on req.auth.
export function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.auth = { id: payload.id, role: payload.role };
    return next();
  } catch {
    return res.status(401).json({ message: "Session expired. Please log in again." });
  }
}

// Must run after requireAuth.
export function requireRole(role) {
  return (req, res, next) => {
    if (req.auth?.role !== role) {
      return res.status(403).json({ message: "You do not have access to this resource" });
    }
    return next();
  };
}
