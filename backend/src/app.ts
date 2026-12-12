import cors from "cors";
import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";
import crypto from "node:crypto";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { healthRouter } from "./routes/health.js";
import { publicPortfolioRouter } from "./routes/publicPortfolio.js";
import { adminRouter } from "./routes/admin.js";
import { adminAuthRouter } from "./routes/adminAuth.js";
import { assistantRouter } from "./routes/assistant.js";
import { PgSessionStore } from "./services/sessionStore.js";

export function createApp() {
  const app = express();
  if (env.NODE_ENV === "production" && !env.SESSION_SECRET) {
    throw new Error("SESSION_SECRET is required in production.");
  }
  const developmentSessionSecret =
    env.SESSION_SECRET ?? crypto.randomBytes(32).toString("hex");
  const sessionStore =
    env.DATABASE_URL && env.NODE_ENV !== "test"
      ? new PgSessionStore(env.DATABASE_URL)
      : undefined;

  app.set("trust proxy", 1);
  app.disable("x-powered-by");
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    }),
  );
  app.use(
    cors({
      origin: env.FRONTEND_URL,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: "1mb" }));
  app.use(cookieParser());
  app.use(
    session({
      name: "likhitha.admin",
      store: sessionStore,
      secret: developmentSessionSecret,
      resave: false,
      saveUninitialized: false,
      proxy: true,
      cookie: {
        httpOnly: true,
        secure: env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: env.SESSION_TTL_MS,
      },
    }),
  );
  app.use(
    rateLimit({
      windowMs: 60_000,
      limit: 100,
      standardHeaders: "draft-8",
      legacyHeaders: false,
    }),
  );

  app.use("/api/health", healthRouter);
  app.use("/api", publicPortfolioRouter);
  app.use("/api/admin", adminRouter);
  app.use("/auth/admin", adminAuthRouter);
  app.use("/api/assistant", assistantRouter);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
