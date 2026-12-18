import express from "express";
import cors from "cors";
import { productsRouter } from "./routes/products.ts";
import { adminRouter } from "./routes/admin.ts";
import { allowedOrigins, securityHeaders } from "./middleware/securityHeaders.ts";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(securityHeaders);
  app.use(cors({ origin: allowedOrigins }));
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use(productsRouter);
  app.use(adminRouter);
  return app;
}
