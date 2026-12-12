import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../app.js";
import { isAllowlisted } from "../middleware/adminAuth.js";

describe("API foundation", () => {
  it("returns a successful health response", async () => {
    const response = await request(createApp()).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      status: "ok",
      service: "likhitha-os-api",
    });
  });

  it("returns JSON for unknown routes", async () => {
    const response = await request(createApp()).get("/api/missing");

    expect(response.status).toBe(404);
    expect(response.body).toMatchObject({
      error: "Not found",
      path: "/api/missing",
    });
  });

  it("returns published public portfolio profile data", async () => {
    const response = await request(createApp()).get("/api/profile");

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      name: "Sai Likhitha",
      status: "PUBLISHED",
    });
  });

  it("does not expose a fake admin authorization", async () => {
    const response = await request(createApp()).post("/api/admin/projects").send({});

    expect(response.status).toBe(401);
    expect(response.body.error).toContain("authentication");
  });

  it("rejects administrator login without Google configuration", async () => {
    const response = await request(createApp())
      .post("/auth/admin/login")
      .send({ idToken: "test-token" });

    expect(response.status).toBe(503);
  });

  it("rejects unauthenticated administrator session access", async () => {
    const response = await request(createApp()).get("/auth/admin/session");

    expect(response.status).toBe(401);
  });

  it("answers grounded portfolio questions without an API key", async () => {
    const response = await request(createApp())
      .post("/api/assistant/chat")
      .send({ message: "What skills does Sai Likhitha have?" });

    expect(response.status).toBe(200);
    expect(response.body.source).toBe("grounded-fallback");
    expect(response.body.answer).toContain("Python");
    expect(response.body.suggestion).toBe("skills");
  });

  it("rejects short LIKHI Bot messages", async () => {
    const response = await request(createApp())
      .post("/api/assistant/chat")
      .send({ message: "?" });

    expect(response.status).toBe(400);
    expect(response.body.error).toContain("2");
  });

  it("grants only the two exact normalized admin emails", () => {
    expect(isAllowlisted("sailikhithadonkina.1505@gmail.com")).toBe(true);
    expect(isAllowlisted(" SaiLikhithaDonkina.1505@Gmail.com ")).toBe(true);
    expect(isAllowlisted("donkinasailikhitha.1505@gmail.com")).toBe(true);
    expect(isAllowlisted("someone@example.com")).toBe(false);
    expect(isAllowlisted("sailithadonkina.1505@gmail.com")).toBe(false);
    expect(isAllowlisted("donkinasailikhitha@gmail.com")).toBe(false);
  });

  it("rejects unauthenticated project CRUD attempts", async () => {
    const response = await request(createApp())
      .post("/api/admin/projects")
      .send({});

    expect(response.status).toBe(401);
  });

  it("keeps public resume unavailable when database is not configured", async () => {
    const response = await request(createApp()).get("/api/resume");

    expect(response.status).toBe(404);
  });
});
