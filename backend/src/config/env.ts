import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3000),
  FRONTEND_URL: z.string().url().default("http://localhost:5173"),
  DATABASE_URL: z.string().optional(),
  ADMIN_EMAILS: z.string().default(
    "sailikhithadonkina.1505@gmail.com,donkinasailikhitha.1505@gmail.com",
  ),
  GOOGLE_CLIENT_ID: z.string().optional(),
  SESSION_SECRET: z.string().min(32).optional(),
  SESSION_TTL_MS: z.coerce.number().int().positive().default(8 * 60 * 60 * 1000),
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_MODEL: z.string().default("gpt-4o-mini"),
});

export const env = envSchema.parse(process.env);
