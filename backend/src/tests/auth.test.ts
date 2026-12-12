import request from "supertest";
import { OAuth2Client } from "google-auth-library";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { env } from "../config/env.js";
import { createApp } from "../app.js";

describe("Admin and Viewer RBAC security", () => {
  const originalGoogleClientId = env.GOOGLE_CLIENT_ID;
  const originalSessionSecret = env.SESSION_SECRET;
  const originalAdminEmails = env.ADMIN_EMAILS;

  beforeEach(() => {
    env.GOOGLE_CLIENT_ID = "test-google-client-id.apps.googleusercontent.com";
    env.SESSION_SECRET = "test-session-secret-that-is-at-least-32-chars-long";
    env.ADMIN_EMAILS =
      "sailikhithadonkina.1505@gmail.com,donkinasailikhitha.1505@gmail.com";
  });

  afterEach(() => {
    vi.restoreAllMocks();
    env.GOOGLE_CLIENT_ID = originalGoogleClientId;
    env.SESSION_SECRET = originalSessionSecret;
    env.ADMIN_EMAILS = originalAdminEmails;
  });

  function mockGoogleToken(payload: {
    email: string;
    email_verified: boolean;
    name?: string;
    sub?: string;
  }) {
    vi.spyOn(OAuth2Client.prototype, "verifyIdToken").mockResolvedValue({
      getPayload: () => ({
        sub: payload.sub ?? "google-sub-123",
        email: payload.email,
        email_verified: payload.email_verified,
        name: payload.name ?? "Test User",
      }),
    } as never);
  }

  it("grants ADMIN privileges to Admin 1 (sailikhithadonkina.1505@gmail.com)", async () => {
    mockGoogleToken({
      email: "sailikhithadonkina.1505@gmail.com",
      email_verified: true,
      name: "Sai Likhitha",
    });

    const agent = request.agent(createApp());
    const login = await agent
      .post("/auth/admin/login")
      .send({ idToken: "valid-token-admin-1" });

    expect(login.status).toBe(200);
    expect(login.body).toMatchObject({
      authenticated: true,
      role: "ADMIN",
      email: "sailikhithadonkina.1505@gmail.com",
    });

    const sessionRes = await agent.get("/auth/admin/session");
    expect(sessionRes.status).toBe(200);
    expect(sessionRes.body.role).toBe("ADMIN");

    // Passes requireAdmin (returns 503 only because DATABASE_URL is unset in unit tests)
    const overviewRes = await agent.get("/api/admin/overview");
    expect(overviewRes.status).toBe(503);
  });

  it("grants identical ADMIN privileges to Admin 2 with case-insensitive normalization", async () => {
    mockGoogleToken({
      email: "DonkinaSaiLikhitha.1505@Gmail.com",
      email_verified: true,
      name: "Sai Likhitha Admin 2",
    });

    const agent = request.agent(createApp());
    const login = await agent
      .post("/auth/admin/login")
      .send({ idToken: "valid-token-admin-2" });

    expect(login.status).toBe(200);
    expect(login.body).toMatchObject({
      authenticated: true,
      role: "ADMIN",
      email: "donkinasailikhitha.1505@gmail.com",
    });

    const overviewRes = await agent.get("/api/admin/overview");
    expect(overviewRes.status).toBe(503);
  });

  it("assigns VIEWER role to non-allowlisted users and blocks admin APIs with HTTP 403", async () => {
    mockGoogleToken({
      email: "recruiter@example.com",
      email_verified: true,
      name: "Recruiter",
    });

    const agent = request.agent(createApp());
    const login = await agent
      .post("/auth/admin/login")
      .send({ idToken: "valid-token-viewer" });

    expect(login.status).toBe(200);
    expect(login.body).toMatchObject({
      authenticated: true,
      role: "VIEWER",
      email: "recruiter@example.com",
    });

    const sessionRes = await agent.get("/auth/admin/session");
    expect(sessionRes.status).toBe(200);
    expect(sessionRes.body.role).toBe("VIEWER");

    const overviewRes = await agent.get("/api/admin/overview");
    expect(overviewRes.status).toBe(403);

    const createProjectRes = await agent
      .post("/api/admin/projects")
      .send({ title: "Unauthorized" });
    expect(createProjectRes.status).toBe(403);

    const csrfRes = await agent.get("/auth/admin/csrf");
    expect(csrfRes.status).toBe(200);
    const logoutRes = await agent
      .post("/auth/admin/logout")
      .set("X-CSRF-Token", csrfRes.body.csrfToken);
    expect(logoutRes.status).toBe(200);
    expect(logoutRes.body.authenticated).toBe(false);
  });

  it("rejects unverified Google email tokens with HTTP 401", async () => {
    mockGoogleToken({
      email: "sailikhithadonkina.1505@gmail.com",
      email_verified: false,
    });

    const response = await request(createApp())
      .post("/auth/admin/login")
      .send({ idToken: "unverified-email-token" });

    expect(response.status).toBe(401);
  });

  it("requires a valid CSRF token for mutating admin requests", async () => {
    mockGoogleToken({
      email: "sailikhithadonkina.1505@gmail.com",
      email_verified: true,
    });

    const agent = request.agent(createApp());
    await agent.post("/auth/admin/login").send({ idToken: "valid-token" });

    const missingCsrf = await agent
      .post("/api/admin/projects")
      .send({ title: "Test", slug: "test", description: "Test description" });

    expect(missingCsrf.status).toBe(403);
    expect(missingCsrf.body.error).toContain("CSRF");
  });
});
