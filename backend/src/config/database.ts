import { env } from "./env.js";

export function isDatabaseConfigured(): boolean {
  return Boolean(env.DATABASE_URL);
}
