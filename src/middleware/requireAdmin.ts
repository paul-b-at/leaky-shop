import { timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const expected = process.env.ADMIN_TOKEN;
  const header = req.header("authorization");
  if (!expected || !header || !header.startsWith("Bearer ")) {
    res.status(401).json({ error: "authentication required" });
    return;
  }
  const token = header.slice("Bearer ".length);
  const provided = Buffer.from(token);
  const required = Buffer.from(expected);
  if (provided.length !== required.length || !timingSafeEqual(provided, required)) {
    res.status(403).json({ error: "forbidden" });
    return;
  }
  next();
}
