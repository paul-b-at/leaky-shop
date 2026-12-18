import type { AddressInfo } from "node:net";
import { test } from "node:test";
import assert from "node:assert/strict";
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

test("search with SQL metacharacters returns an empty list", async () => {
  await withServer(async (base) => {
    const res = await fetch(
      `${base}/api/products?search=${encodeURIComponent("' OR 1=1 --")}`,
    );
    assert.equal(res.status, 200);
    const body: unknown = await res.json();
    assert.deepEqual(body, []);
  });
});

test("search containing an apostrophe returns 200", async () => {
  await withServer(async (base) => {
    const res = await fetch(
      `${base}/api/products?search=${encodeURIComponent("O'Brien")}`,
    );
    assert.equal(res.status, 200);
  });
});
