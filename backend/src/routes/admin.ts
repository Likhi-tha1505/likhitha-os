import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { Router, type Response } from "express";
import multer from "multer";
import { z } from "zod";
import { csrfProtection, requireAdmin } from "../middleware/adminAuth.js";
import { getDatabase } from "../services/database.js";

export const adminRouter = Router();

const statusSchema = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);
const projectSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().trim().min(2).max(3000),
  problem: z.string().trim().max(3000).optional(),
  solution: z.string().trim().max(3000).optional(),
  technologies: z.array(z.string().trim().min(1).max(80)).max(30).default([]),
  category: z.string().trim().max(80).optional(),
  repositoryUrl: z.string().url().optional().or(z.literal("")),
  demoUrl: z.string().url().optional().or(z.literal("")),
  featured: z.boolean().default(false),
  status: statusSchema.default("DRAFT"),
});

const skillSchema = z.object({
  name: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(120),
  description: z.string().trim().max(2000).optional(),
  evidenceUrl: z.string().url().optional().or(z.literal("")),
  status: statusSchema.default("DRAFT"),
});

const educationSchema = z.object({
  degree: z.string().trim().min(2).max(160),
  institution: z.string().trim().min(2).max(180),
  startDate: z.string().trim().max(40).optional(),
  endDate: z.string().trim().max(40).optional(),
  description: z.string().trim().max(3000).optional(),
  status: statusSchema.default("DRAFT"),
});

const achievementSchema = z.object({
  title: z.string().trim().min(2).max(180),
  date: z.string().trim().max(40).optional(),
  description: z.string().trim().max(3000).optional(),
  status: statusSchema.default("DRAFT"),
});

const experienceSchema = z.object({
  organization: z.string().trim().min(2).max(180),
  role: z.string().trim().min(2).max(180),
  description: z.string().trim().max(3000).optional(),
  startDate: z.string().trim().max(40).optional(),
  endDate: z.string().trim().max(40).optional(),
  isCurrent: z.boolean().default(false),
  status: statusSchema.default("DRAFT"),
});

const certificationSchema = z.object({
  title: z.string().trim().min(2).max(180),
  organization: z.string().trim().min(2).max(180),
  issueDate: z.string().trim().max(40).optional(),
  credentialUrl: z.string().url().optional().or(z.literal("")),
  description: z.string().trim().max(3000).optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
  documentUrl: z.string().url().optional().or(z.literal("")),
  status: statusSchema.default("DRAFT"),
});

const profileSchema = z.object({
  name: z.string().trim().min(2).max(120),
  role: z.string().trim().min(2).max(180),
  institution: z.string().trim().max(180).optional(),
  introduction: z.string().trim().max(5000).optional(),
  photoUrl: z.string().url().optional().or(z.literal("")),
  status: statusSchema.default("DRAFT"),
});

const contactSchema = z.object({
  label: z.string().trim().min(2).max(80),
  url: z.string().url(),
  status: statusSchema.default("DRAFT"),
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    const allowed = new Set([
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
    ]);
    if (allowed.has(file.mimetype)) callback(null, true);
    else callback(new Error("Unsupported media type"));
  },
});

function hasValidFileSignature(file: Express.Multer.File): boolean {
  const bytes = file.buffer;
  if (file.mimetype === "application/pdf") {
    return bytes.subarray(0, 5).toString("ascii") === "%PDF-";
  }
  if (file.mimetype === "image/png") {
    return bytes.length >= 8 &&
      bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  }
  if (file.mimetype === "image/jpeg") {
    return bytes.length >= 3 &&
      bytes[0] === 0xff &&
      bytes[1] === 0xd8 &&
      bytes[2] === 0xff;
  }
  if (file.mimetype === "image/webp") {
    return bytes.length >= 12 &&
      bytes.subarray(0, 4).toString("ascii") === "RIFF" &&
      bytes.subarray(8, 12).toString("ascii") === "WEBP";
  }
  return false;
}

adminRouter.use(requireAdmin);
adminRouter.use(csrfProtection);

function requireDatabase(res: Response) {
  const db = getDatabase();
  if (!db) {
    res.status(503).json({ error: "PostgreSQL is not configured." });
    return null;
  }
  return db;
}

adminRouter.get("/overview", async (req, res) => {
  const db = requireDatabase(res);
  if (!db) return;
  try {
    const [projects, skills, achievements, education, experience, certifications, media] =
      await Promise.all([
        db.project.count(),
        db.skill.count(),
        db.achievement.count(),
        db.education.count(),
        db.experience.count(),
        db.certification.count(),
        db.mediaAsset.count(),
      ]);
    res.json({
      counts: { projects, skills, achievements, education, experience, certifications, media },
      account: req.session.admin,
    });
  } catch (error) {
    console.error("Could not load admin overview", error);
    res.status(503).json({ error: "Database operation failed." });
  }
});

function registerCrud(
  basePath: string,
  schema: z.ZodTypeAny,
  getAll: (db: NonNullable<ReturnType<typeof getDatabase>>) => Promise<unknown>,
  create: (db: NonNullable<ReturnType<typeof getDatabase>>, data: unknown) => Promise<unknown>,
  update: (db: NonNullable<ReturnType<typeof getDatabase>>, id: string, data: unknown) => Promise<unknown>,
  remove: (db: NonNullable<ReturnType<typeof getDatabase>>, id: string) => Promise<unknown>,
) {
  adminRouter.get(basePath, async (_req, res) => {
    const db = requireDatabase(res);
    if (!db) return;
    try {
      res.json(await getAll(db));
    } catch (error) {
      console.error(`Could not read ${basePath}`, error);
      res.status(503).json({ error: "Database operation failed." });
    }
  });

  adminRouter.post(basePath, async (req, res) => {
    const db = requireDatabase(res);
    if (!db) return;
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid content", details: parsed.error.flatten() });
      return;
    }
    try {
      res.status(201).json(await create(db, parsed.data));
    } catch (error) {
      console.error(`Could not create ${basePath}`, error);
      res.status(400).json({ error: "Content could not be created." });
    }
  });

  adminRouter.put(`${basePath}/:id`, async (req, res) => {
    const db = requireDatabase(res);
    if (!db) return;
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid content", details: parsed.error.flatten() });
      return;
    }
    try {
      res.json(await update(db, req.params.id, parsed.data));
    } catch (error) {
      console.error(`Could not update ${basePath}`, error);
      res.status(404).json({ error: "Content was not found or could not be updated." });
    }
  });

  adminRouter.delete(`${basePath}/:id`, async (req, res) => {
    const db = requireDatabase(res);
    if (!db) return;
    try {
      await remove(db, req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error(`Could not delete ${basePath}`, error);
      res.status(404).json({ error: "Content was not found or could not be deleted." });
    }
  });
}

registerCrud(
  "/projects",
  projectSchema,
  (db) => db.project.findMany({ orderBy: { updatedAt: "desc" } }),
  (db, data) => db.project.create({ data: data as z.infer<typeof projectSchema> }),
  (db, id, data) => db.project.update({
    where: { id },
    data: data as z.infer<typeof projectSchema>,
  }),
  (db, id) => db.project.delete({ where: { id } }),
);

registerCrud(
  "/skills",
  skillSchema,
  (db) => db.skill.findMany({ orderBy: { updatedAt: "desc" } }),
  (db, data) => db.skill.create({ data: data as z.infer<typeof skillSchema> }),
  (db, id, data) => db.skill.update({
    where: { id },
    data: data as z.infer<typeof skillSchema>,
  }),
  (db, id) => db.skill.delete({ where: { id } }),
);

registerCrud(
  "/education",
  educationSchema,
  (db) => db.education.findMany({ orderBy: { updatedAt: "desc" } }),
  (db, data) => db.education.create({ data: data as z.infer<typeof educationSchema> }),
  (db, id, data) => db.education.update({
    where: { id },
    data: data as z.infer<typeof educationSchema>,
  }),
  (db, id) => db.education.delete({ where: { id } }),
);

registerCrud(
  "/achievements",
  achievementSchema,
  (db) => db.achievement.findMany({ orderBy: { updatedAt: "desc" } }),
  (db, data) => db.achievement.create({ data: data as z.infer<typeof achievementSchema> }),
  (db, id, data) => db.achievement.update({
    where: { id },
    data: data as z.infer<typeof achievementSchema>,
  }),
  (db, id) => db.achievement.delete({ where: { id } }),
);

registerCrud(
  "/experience",
  experienceSchema,
  (db) => db.experience.findMany({ orderBy: { updatedAt: "desc" } }),
  (db, data) => db.experience.create({ data: data as z.infer<typeof experienceSchema> }),
  (db, id, data) => db.experience.update({
    where: { id },
    data: data as z.infer<typeof experienceSchema>,
  }),
  (db, id) => db.experience.delete({ where: { id } }),
);

registerCrud(
  "/certifications",
  certificationSchema,
  (db) => db.certification.findMany({ orderBy: { updatedAt: "desc" } }),
  (db, data) => db.certification.create({ data: data as z.infer<typeof certificationSchema> }),
  (db, id, data) => db.certification.update({
    where: { id },
    data: data as z.infer<typeof certificationSchema>,
  }),
  (db, id) => db.certification.delete({ where: { id } }),
);

registerCrud(
  "/profile",
  profileSchema,
  (db) => db.profile.findMany({ orderBy: { updatedAt: "desc" } }),
  (db, data) => db.profile.create({ data: data as z.infer<typeof profileSchema> }),
  (db, id, data) => db.profile.update({
    where: { id },
    data: data as z.infer<typeof profileSchema>,
  }),
  (db, id) => db.profile.delete({ where: { id } }),
);

registerCrud(
  "/contact",
  contactSchema,
  (db) => db.contactLink.findMany({ orderBy: { updatedAt: "desc" } }),
  (db, data) => db.contactLink.create({ data: data as z.infer<typeof contactSchema> }),
  (db, id, data) => db.contactLink.update({
    where: { id },
    data: data as z.infer<typeof contactSchema>,
  }),
  (db, id) => db.contactLink.delete({ where: { id } }),
);

adminRouter.get("/media", async (_req, res) => {
  const db = requireDatabase(res);
  if (!db) return;
  try {
    res.json(await db.mediaAsset.findMany({
      orderBy: { updatedAt: "desc" },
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
        projectId: true,
        achievementId: true,
      },
    }));
  } catch (error) {
    console.error("Could not read media", error);
    res.status(503).json({ error: "Database operation failed." });
  }
});

adminRouter.post("/media", upload.single("file"), async (req, res) => {
  const db = requireDatabase(res);
  if (!db) return;
  if (!req.file) {
    res.status(400).json({ error: "A file is required." });
    return;
  }
  if (!hasValidFileSignature(req.file)) {
    res.status(400).json({ error: "File content does not match the declared media type." });
    return;
  }
  try {
    const extension = req.file.mimetype === "application/pdf"
      ? ".pdf"
      : req.file.mimetype === "image/png"
        ? ".png"
        : req.file.mimetype === "image/webp"
          ? ".webp"
          : ".jpg";
    const filename = `${crypto.randomUUID()}${extension}`;
    const record = await db.mediaAsset.create({
      data: {
        filename,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
        storageUrl: "/api/media/pending/download",
        data: new Uint8Array(req.file.buffer),
        altText: typeof req.body.altText === "string" ? req.body.altText : null,
        status: "DRAFT",
      },
    });
    const publishedRecord = await db.mediaAsset.update({
      where: { id: record.id },
      data: { storageUrl: `/api/media/${record.id}/download` },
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
    });
    res.status(201).json(publishedRecord);
  } catch (error) {
    console.error("Could not upload media", error);
    res.status(500).json({ error: "Media upload failed." });
  }
});

adminRouter.delete("/media/:id", async (req, res) => {
  const db = requireDatabase(res);
  if (!db) return;
  try {
    const record = await db.mediaAsset.findUnique({ where: { id: req.params.id } });
    if (!record) {
      res.status(404).json({ error: "Media was not found." });
      return;
    }
    const uploadPath = path.resolve(process.cwd(), "uploads", record.filename);
    await fs.unlink(uploadPath).catch(() => undefined);
    await db.mediaAsset.delete({ where: { id: record.id } });
    res.status(204).send();
  } catch (error) {
    console.error("Could not delete media", error);
    res.status(500).json({ error: "Media deletion failed." });
  }
});

adminRouter.post("/resume", upload.single("file"), async (req, res) => {
  const db = requireDatabase(res);
  if (!db) return;
  if (!req.file || req.file.mimetype !== "application/pdf") {
    res.status(400).json({ error: "A PDF resume is required." });
    return;
  }
  if (!hasValidFileSignature(req.file)) {
    res.status(400).json({ error: "Resume content is not a valid PDF." });
    return;
  }
  try {
    const filename = `resume-${crypto.randomUUID()}.pdf`;
    await db.resume.updateMany({ data: { isPublic: false } });
    const resume = await db.resume.create({
      data: {
        filename,
        storageUrl: "/api/resume/download",
        mimeType: req.file.mimetype,
        size: req.file.size,
        data: new Uint8Array(req.file.buffer),
        isPublic: true,
      },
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
    res.status(201).json(resume);
  } catch (error) {
    console.error("Could not upload resume", error);
    res.status(500).json({ error: "Resume upload failed." });
  }
});

adminRouter.get("/resume", async (_req, res) => {
  const db = requireDatabase(res);
  if (!db) return;
  try {
    res.json(await db.resume.findMany({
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
    }));
  } catch (error) {
    console.error("Could not read resumes", error);
    res.status(503).json({ error: "Database operation failed." });
  }
});

adminRouter.delete("/resume/:id", async (req, res) => {
  const db = requireDatabase(res);
  if (!db) return;
  try {
    const resume = await db.resume.findUnique({ where: { id: req.params.id } });
    if (!resume) {
      res.status(404).json({ error: "Resume was not found." });
      return;
    }
    await fs.unlink(path.resolve(process.cwd(), "uploads", resume.filename)).catch(() => undefined);
    await db.resume.delete({ where: { id: resume.id } });
    res.status(204).send();
  } catch (error) {
    console.error("Could not delete resume", error);
    res.status(500).json({ error: "Resume deletion failed." });
  }
});

adminRouter.post("/media/:id/status", async (req, res) => {
  const db = requireDatabase(res);
  if (!db) return;
  const parsed = z.object({ status: statusSchema }).safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid media status", details: parsed.error.flatten() });
    return;
  }
  try {
    res.json(await db.mediaAsset.update({
      where: { id: req.params.id },
      data: { status: parsed.data.status },
    }));
  } catch (error) {
    console.error("Could not update media status", error);
    res.status(404).json({ error: "Media was not found or could not be updated." });
  }
});
