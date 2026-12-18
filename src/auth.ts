import type { Request } from "express";
import { db } from "./db.ts";

export interface CurrentUser {
  id: number;
  email: string;
  role: "staff" | "customer";
}

// The signed-in user for "Authorization: Bearer <token>", or undefined for a guest.
export function currentUser(req: Request): CurrentUser | undefined {
  const header = req.get("authorization") ?? "";
  if (!header.startsWith("Bearer ")) return undefined;
  const bearer = header.slice("Bearer ".length).trim();
  if (!bearer) return undefined;
  return db.prepare("SELECT id, email, role FROM users WHERE token = ?").get(bearer) as CurrentUser | undefined;
}
