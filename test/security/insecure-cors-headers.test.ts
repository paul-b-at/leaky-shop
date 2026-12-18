import { test } from "node:test";
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { createApp } from "../../src/app.ts";

async function withServer(fn: (base: string) => Promise<void>): Promise<void> {
  const server = createApp().listen(0, "127.0.0.1");
  await new Promise<void>((resolve) => server.once("listening", () => resolve()));
  const { port } = server.address() as AddressInfo;
  try {
    await fn(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

test("rejects a disallowed origin and sets security headers", async () => {
  await withServer(async (base) => {
    const evil = await fetch(`${base}/health`, {
      headers: { Origin: "https://evil.example" },
    });
    assert.equal(evil.status, 200);
    assert.equal(evil.headers.get("access-control-allow-origin"), null);
    assert.equal(evil.headers.get("x-powered-by"), null);
    assert.equal(
      evil.headers.get("content-security-policy"),
      "default-src 'none'; frame-ancestors 'none'",
    );
    assert.equal(
      evil.headers.get("strict-transport-security"),
      "max-age=31536000; includeSubDomains",
    );
    assert.equal(evil.headers.get("x-content-type-options"), "nosniff");
    assert.equal(evil.headers.get("x-frame-options"), "DENY");
    assert.equal(evil.headers.get("referrer-policy"), "no-referrer");

    const allowed = await fetch(`${base}/health`, {
      headers: { Origin: "http://localhost:5173" },
    });
    assert.equal(allowed.status, 200);
    assert.equal(allowed.headers.get("access-control-allow-origin"), "http://localhost:5173");
  });
});
