import express from "express";
import cors from "cors";
import { productsRouter } from "./routes/products.ts";
import { adminRouter } from "./routes/admin.ts";
import { accountRouter } from "./routes/account.ts";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use(productsRouter);
  app.use(accountRouter);
  app.use(adminRouter);
  return app;
}
