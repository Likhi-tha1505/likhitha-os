import crypto from "node:crypto";
import { Router } from "express";
import { env } from "../config/env.js";
import {
  csrfProtection,
  requireAuthenticated,
  requireAdmin,
  verifyGoogleIdentity,
} from "../middleware/adminAuth.js";

export const adminAuthRouter = Router();

adminAuthRouter.post("/login", verifyGoogleIdentity);

adminAuthRouter.get("/session", requireAuthenticated, (req, res) => {
  res.json({
    authenticated: true,
    email: req.session.admin?.email,
    expiresAt: req.session.admin?.expiresAt,
    role: req.session.admin?.role ?? "VIEWER",
  });
});

adminAuthRouter.post("/logout", requireAuthenticated, csrfProtection, (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      res.status(500).json({ error: "Could not end the administrator session." });
      return;
    }
    res.clearCookie("likhitha.admin");
    res.clearCookie("likhitha.csrf");
    res.json({ authenticated: false });
  });
});

adminAuthRouter.get("/csrf", requireAuthenticated, (req, res) => {
  const token = crypto.randomBytes(32).toString("hex");
  res.cookie("likhitha.csrf", token, {
    httpOnly: false,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: env.SESSION_TTL_MS,
  });
  res.json({ csrfToken: token });
});
