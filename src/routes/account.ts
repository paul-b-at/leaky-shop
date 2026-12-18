import { Router } from "express";
import { currentUser } from "../auth.ts";
import { db } from "../db.ts";

export const accountRouter = Router();

// The signed-in customer's own orders.
accountRouter.get("/api/me/orders", (req, res) => {
  const user = currentUser(req);
  if (!user) {
    res.status(401).json({ error: "sign in required" });
    return;
  }
  res.json(db.prepare("SELECT id, item, total, status FROM orders WHERE user_id = ? ORDER BY id").all(user.id));
});
