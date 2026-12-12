import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({
    error: "Not found",
    path: req.originalUrl,
  });
}

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (error instanceof SyntaxError) {
    res.status(400).json({ error: "Request body contains invalid JSON." });
    return;
  }
  if (error instanceof ZodError) {
    res.status(400).json({
      error: "Invalid request",
      details: error.flatten(),
    });
    return;
  }

  console.error("Unhandled API error", error);
  res.status(500).json({ error: "Internal server error" });
}
