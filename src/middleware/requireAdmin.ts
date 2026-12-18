import { timingSafeEqual } from "node:crypto";
import type { Request, Response, NextFunction } from "express";

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const expected = process.env.ADMIN_TOKEN ?? "";
  const header = req.header("authorization") ?? "";
  const match = /^Bearer (.+)$/.exec(header);
  const token = match?.[1] ?? "";

  if (expected.length === 0 || token.length === 0) {
    res.status(401).json({ error: "authentication required" });
    return;
  }

  const expectedBuf = Buffer.from(expected);
  const tokenBuf = Buffer.from(token);
  if (expectedBuf.length !== tokenBuf.length || !timingSafeEqual(expectedBuf, tokenBuf)) {
    res.status(403).json({ error: "forbidden" });
    return;
  }

  next();
}
