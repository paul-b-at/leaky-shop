import type { AddressInfo } from "node:net";
import { createApp } from "../src/app.ts";

// Starts the app on an ephemeral local port, runs fn, then closes the server.
export async function withServer(fn: (baseUrl: string) => Promise<void>): Promise<void> {
  const server = createApp().listen(0, "127.0.0.1");
  await new Promise<void>((resolve) => server.once("listening", () => resolve()));
  const { port } = server.address() as AddressInfo;
  try {
    await fn(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}
