import { Router } from "express";
import { db } from "../db.ts";
import { requireStaff } from "../middleware/requireStaff.ts";

export const adminRouter = Router();

// Back-office endpoints for staff.
adminRouter.get("/api/admin/orders", requireStaff, (_req, res) => {
  res.json(
    db
      .prepare("SELECT o.id, u.email, o.item, o.total, o.status FROM orders o JOIN users u ON u.id = o.user_id ORDER BY o.id")
      .all(),
  );
});

adminRouter.get("/api/admin/orders/:id", requireStaff, (req, res) => {
  const order = db
    .prepare("SELECT o.id, u.email, o.item, o.total, o.status FROM orders o JOIN users u ON u.id = o.user_id WHERE o.id = ?")
    .get(Number(req.params.id));
  if (!order) {
    res.status(404).json({ error: "order not found" });
    return;
  }
  res.json(order);
});

adminRouter.get("/api/admin/users", requireStaff, (_req, res) => {
  res.json(db.prepare("SELECT id, email, role FROM users ORDER BY id").all());
});

adminRouter.delete("/api/admin/products/:id", requireStaff, (req, res) => {
  db.prepare("DELETE FROM products WHERE id = ?").run(Number(req.params.id));
  res.status(204).end();
});
