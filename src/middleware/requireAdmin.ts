import { timingSafeEqual } from "node:crypto";
import type { Request, Response, NextFunction } from "express";

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const adminToken = process.env.ADMIN_TOKEN;
  const header = req.header("authorization");

  if (!adminToken || !header || !header.startsWith("Bearer ")) {
    res.status(401).json({ error: "authentication required" });
    return;
  }

  const token = header.slice("Bearer ".length);
  const provided = Buffer.from(token);
  const expected = Buffer.from(adminToken);

  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) {
    res.status(403).json({ error: "forbidden" });
    return;
  }

  next();
}
