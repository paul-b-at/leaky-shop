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

test("my orders require signing in", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/api/me/orders`);
    assert.equal(res.status, 401);
  });
});

test("a signed-in customer sees only their own orders", async () => {
  await withServer(async (base) => {
    // bob@leaky.shop: a synthetic demo account seeded in src/db.ts.
    const res = await fetch(`${base}/api/me/orders`, { headers: { Authorization: "Bearer demo-customer-bob" } });
    assert.equal(res.status, 200);
    const items = ((await res.json()) as { item: string }[]).map((o) => o.item);
    assert.deepEqual(items, ["Rubber Duck", "Coffee Mug"]);
  });
});
