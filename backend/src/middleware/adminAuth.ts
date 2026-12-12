import crypto from "node:crypto";
import type { NextFunction, Request, RequestHandler, Response } from "express";
import { OAuth2Client } from "google-auth-library";
import { env } from "../config/env.js";
import { getDatabase } from "../services/database.js";

const googleClient = new OAuth2Client();

export function isAllowlisted(email: string): boolean {
  const normalizedEmail = email.trim().toLowerCase();
  return (env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
    .includes(normalizedEmail);
}

export function requireAuthenticated(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const admin = req.session.admin;
  if (!admin || admin.expiresAt <= Date.now()) {
    res.status(401).json({ error: "Authentication required." });
    return;
  }
  next();
}

export function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const admin = req.session.admin;
  if (
    !admin ||
    admin.expiresAt <= Date.now()
  ) {
    res.status(401).json({ error: "Administrator authentication required." });
    return;
  }
  if (admin.role !== "ADMIN" || !isAllowlisted(admin.email)) {
    res.status(403).json({ error: "Administrator privileges are required." });
    return;
  }
  next();
}

export function csrfProtection(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (!["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    const header = req.get("x-csrf-token");
    const cookie = req.cookies?.["likhitha.csrf"];
    const headerBuffer = header ? Buffer.from(header) : null;
    const cookieBuffer = cookie ? Buffer.from(cookie) : null;
    if (
      !headerBuffer ||
      !cookieBuffer ||
      headerBuffer.length !== cookieBuffer.length ||
      !crypto.timingSafeEqual(headerBuffer, cookieBuffer)
    ) {
      res.status(403).json({ error: "Invalid CSRF token." });
      return;
    }
  }
  next();
}

export async function verifyGoogleIdentity(
  req: Request,
  res: Response,
): Promise<void> {
  const token = typeof req.body?.idToken === "string" ? req.body.idToken : null;
  if (!env.GOOGLE_CLIENT_ID || !env.SESSION_SECRET) {
    res.status(503).json({
      error: "Google administrator identity is not configured.",
    });
    return;
  }
  if (!token) {
    res.status(400).json({ error: "Google identity token is required." });
    return;
  }

  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    if (!payload?.email || payload.email_verified !== true) {
      res.status(401).json({ error: "A verified Google email is required." });
      return;
    }
    const email = payload.email.toLowerCase();
    const role = isAllowlisted(email) ? "ADMIN" : "VIEWER";

    if (role === "ADMIN") {
      const db = getDatabase();
      if (db) {
        try {
          await db.adminUser.upsert({
            where: { email },
            create: { email, name: payload.name ?? null, active: true },
            update: { name: payload.name ?? null, active: true },
          });
        } catch (error) {
          console.error("Could not synchronize administrator account", error);
        }
      }
    }

    req.session.regenerate((regenerateError) => {
      if (regenerateError) {
        res.status(500).json({ error: "Could not create an administrator session." });
        return;
      }
      req.session.admin = {
        email,
        name: payload.name ?? null,
        subject: payload.sub,
        expiresAt: Date.now() + env.SESSION_TTL_MS,
        role,
      };
      req.session.save((saveError) => {
        if (saveError) {
          res.status(500).json({ error: "Could not save the administrator session." });
          return;
        }
        res.json({
          authenticated: true,
          expiresAt: req.session.admin?.expiresAt,
          role,
          email,
        });
      });
    });
  } catch {
    res.status(401).json({ error: "The Google identity token is invalid or expired." });
  }
}
