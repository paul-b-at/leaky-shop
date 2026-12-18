import type { AddressInfo } from "node:net";
import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../../src/app.ts";

process.env.ADMIN_TOKEN = "test-admin-token";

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

test("rejects requests without a token (401)", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/api/admin/users`);
    assert.equal(res.status, 401);
    const body = (await res.json()) as { error: string };
    assert.deepEqual(body, { error: "authentication required" });
  });
});

test("rejects requests with a wrong token (403)", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/api/admin/users`, {
      headers: { Authorization: "Bearer wrong-token" },
    });
    assert.equal(res.status, 403);
    const body = (await res.json()) as { error: string };
    assert.deepEqual(body, { error: "forbidden" });
  });
});

test("allows requests with the right token (200)", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/api/admin/users`, {
      headers: { Authorization: "Bearer test-admin-token" },
    });
    assert.equal(res.status, 200);
    const body = (await res.json()) as unknown[];
    assert.ok(Array.isArray(body));
  });
});
