import type { NextFunction, Request, Response } from "express";
import { currentUser } from "../auth.ts";

// Staff-only guard for the back-office routes.
export function requireStaff(req: Request, res: Response, next: NextFunction): void {
  const user = currentUser(req);
  if (!user) {
    res.status(401).json({ error: "authentication required" });
    return;
  }
  if (user.role !== "staff") {
    res.status(403).json({ error: "forbidden" });
    return;
  }
  next();
}
