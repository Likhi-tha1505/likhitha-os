import { Router } from "express";
import { z } from "zod";
import fs from "node:fs";
import path from "node:path";
import { getDatabase } from "../services/database.js";

export const publicPortfolioRouter = Router();

const profile = {
  name: "Sai Likhitha",
  role: "B.Tech Artificial Intelligence and Data Science student",
  institution: "Vishnu Institute of Technology, Bhimavaram",
  status: "PUBLISHED",
};

const projects = [
  {
    title: "EUNOIA",
    status: "PUBLISHED",
    description: "Emotional-support and regret-sharing platform.",
  },
];

const skills = [
  { name: "Python", category: "Programming", status: "PUBLISHED" },
  { name: "Java", category: "Programming", status: "PUBLISHED" },
  { name: "SQL", category: "Programming", status: "PUBLISHED" },
  { name: "HTML", category: "Web development", status: "PUBLISHED" },
  { name: "CSS", category: "Web development", status: "PUBLISHED" },
  { name: "JavaScript", category: "Web development", status: "PUBLISHED" },
];

const education = [
  {
    degree: "B.Tech - Artificial Intelligence and Data Science",
    institution: "Vishnu Institute of Technology, Bhimavaram",
    status: "PUBLISHED",
  },
];

const contact = [
  {
    label: "GitHub",
    url: "https://github.com/Likhi-tha1505",
  },
];

publicPortfolioRouter.get("/profile", (_req, res) => {
  void (async () => {
    const db = getDatabase();
    if (!db) {
      res.json(profile);
      return;
    }
    try {
      const published = await db.profile.findFirst({
        where: { status: "PUBLISHED" },
        orderBy: { updatedAt: "desc" },
      });
      res.json(published ?? profile);
    } catch (error) {
      console.error("Could not read published profile", error);
      res.status(503).json({ error: "Portfolio database unavailable." });
    }
  })();
});

publicPortfolioRouter.get("/projects", (_req, res) => {
  void (async () => {
    const db = getDatabase();
    if (!db) {
      res.json(projects);
      return;
    }
    try {
      const published = await db.project.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { createdAt: "desc" },
        include: {
          media: {
            where: { status: "PUBLISHED" },
            select: {
              id: true,
              filename: true,
              originalName: true,
              mimeType: true,
              size: true,
              storageUrl: true,
              altText: true,
              status: true,
            },
          },
        },
      });
      res.json(published);
    } catch (error) {
      console.error("Could not read published projects", error);
      res.status(503).json({ error: "Portfolio database unavailable." });
    }
  })();
});

publicPortfolioRouter.get("/skills", (_req, res) => {
  void (async () => {
    const db = getDatabase();
    if (!db) {
      res.json(skills);
      return;
    }
    try {
      res.json(await db.skill.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { category: "asc" },
      }));
    } catch (error) {
      console.error("Could not read published skills", error);
      res.status(503).json({ error: "Portfolio database unavailable." });
    }
  })();
});

publicPortfolioRouter.get("/achievements", (_req, res) => {
  void (async () => {
    const db = getDatabase();
    if (!db) {
      res.json([]);
      return;
    }
    try {
      res.json(await db.achievement.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { createdAt: "desc" },
      }));
    } catch (error) {
      console.error("Could not read published achievements", error);
      res.status(503).json({ error: "Portfolio database unavailable." });
    }
  })();
});

publicPortfolioRouter.get("/education", (_req, res) => {
  void (async () => {
    const db = getDatabase();
    if (!db) {
      res.json(education);
      return;
    }
    try {
      res.json(await db.education.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { createdAt: "desc" },
      }));
    } catch (error) {
      console.error("Could not read published education", error);
      res.status(503).json({ error: "Portfolio database unavailable." });
    }
  })();
});

publicPortfolioRouter.get("/contact", (_req, res) => {
  void (async () => {
    const db = getDatabase();
    if (!db) {
      res.json(contact);
      return;
    }
    try {
      res.json(await db.contactLink.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { label: "asc" },
      }));
    } catch (error) {
      console.error("Could not read published contact links", error);
      res.status(503).json({ error: "Portfolio database unavailable." });
    }
  })();
});

publicPortfolioRouter.get("/media", (_req, res) => {
  void (async () => {
    const db = getDatabase();
    if (!db) {
      res.json([]);
      return;
    }
    try {
      res.json(await db.mediaAsset.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          filename: true,
          originalName: true,
          mimeType: true,
          size: true,
          storageUrl: true,
          altText: true,
          status: true,
          createdAt: true,
          updatedAt: true,
        },
      }));
    } catch (error) {
      console.error("Could not read published media", error);
      res.status(503).json({ error: "Portfolio database unavailable." });
    }
  })();
});

publicPortfolioRouter.get("/experience", (_req, res) => {
  void (async () => {
    const db = getDatabase();
    if (!db) {
      res.json([]);
      return;
    }
    try {
      res.json(await db.experience.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { createdAt: "desc" },
      }));
    } catch (error) {
      console.error("Could not read published experience", error);
      res.status(503).json({ error: "Portfolio database unavailable." });
    }
  })();
});

publicPortfolioRouter.get("/certifications", (_req, res) => {
  void (async () => {
    const db = getDatabase();
    if (!db) {
      res.json([]);
      return;
    }
    try {
      res.json(await db.certification.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { createdAt: "desc" },
      }));
    } catch (error) {
      console.error("Could not read published certifications", error);
      res.status(503).json({ error: "Portfolio database unavailable." });
    }
  })();
});

publicPortfolioRouter.get("/resume", async (_req, res) => {
  const db = getDatabase();
  if (!db) {
    res.status(404).json({ error: "No published resume is configured." });
    return;
  }
  try {
    const resume = await db.resume.findFirst({
      where: { isPublic: true },
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        filename: true,
        storageUrl: true,
        mimeType: true,
        size: true,
        isPublic: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    if (!resume) {
      res.status(404).json({ error: "No published resume is configured." });
      return;
    }
    res.json({ ...resume, storageUrl: "/api/resume/download" });
  } catch (error) {
    console.error("Could not read public resume", error);
    res.status(503).json({ error: "Portfolio database unavailable." });
  }
});

publicPortfolioRouter.get("/resume/download", async (_req, res) => {
  const db = getDatabase();
  if (!db) {
    res.status(404).json({ error: "No published resume is configured." });
    return;
  }
  try {
    const resume = await db.resume.findFirst({
      where: { isPublic: true },
      orderBy: { updatedAt: "desc" },
    });
    if (!resume) {
      res.status(404).json({ error: "No published resume is configured." });
      return;
    }
    if (resume.data) {
      res.setHeader("Content-Type", resume.mimeType);
      res.setHeader("Content-Disposition", `attachment; filename="${resume.filename}"`);
      res.send(Buffer.from(resume.data));
      return;
    }
    const filePath = path.resolve(process.cwd(), "uploads", resume.filename);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: "Published resume file is unavailable." });
      return;
    }
    res.download(filePath, resume.filename);
  } catch (error) {
    console.error("Could not download public resume", error);
    res.status(503).json({ error: "Portfolio database unavailable." });
  }
});

publicPortfolioRouter.get("/media/:id/download", async (req, res) => {
  const db = getDatabase();
  if (!db) {
    res.status(404).json({ error: "Published media is unavailable." });
    return;
  }
  try {
    const media = await db.mediaAsset.findFirst({
      where: { id: req.params.id, status: "PUBLISHED" },
    });
    if (!media) {
      res.status(404).json({ error: "Published media was not found." });
      return;
    }
    if (media.data) {
      res.setHeader("Content-Type", media.mimeType);
      res.send(Buffer.from(media.data));
      return;
    }
    const filePath = path.resolve(process.cwd(), "uploads", media.filename);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: "Media file is unavailable." });
      return;
    }
    res.sendFile(filePath);
  } catch (error) {
    console.error("Could not download published media", error);
    res.status(503).json({ error: "Portfolio database unavailable." });
  }
});

export const projectCreateSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().trim().min(2).max(3000),
  problem: z.string().trim().max(3000).optional(),
  solution: z.string().trim().max(3000).optional(),
  technologies: z.array(z.string().trim().min(1).max(80)).max(30).default([]),
  repositoryUrl: z.string().url().optional(),
  demoUrl: z.string().url().optional(),
  category: z.string().trim().max(80).optional(),
  featured: z.boolean().default(false),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
});
