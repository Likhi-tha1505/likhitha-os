import "express-session";

declare module "express-session" {
  interface SessionData {
    admin?: {
      email: string;
      name: string | null;
      subject: string;
      expiresAt: number;
      role: "ADMIN" | "VIEWER";
    };
  }
}
