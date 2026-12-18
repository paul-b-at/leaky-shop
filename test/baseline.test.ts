import { test } from "node:test";
import assert from "node:assert/strict";
import { withServer } from "./helpers.ts";

test("health check responds", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/health`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });
  });
});

test("product list shows only visible products", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/api/products`);
    assert.equal(res.status, 200);
    const names = ((await res.json()) as { name: string }[]).map((p) => p.name);
    assert.deepEqual(names, ["Rubber Duck", "Coffee Mug", "Sticker Pack"]);
  });
});

test("product search filters by name", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/api/products?search=duck`);
    assert.equal(res.status, 200);
    const names = ((await res.json()) as { name: string }[]).map((p) => p.name);
    assert.deepEqual(names, ["Rubber Duck"]);
  });
});
