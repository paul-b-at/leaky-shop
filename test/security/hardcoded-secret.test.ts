import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const secretPatterns = [
  /\b(?:lsk|sk|rk|pk)_(?:live|test)_[A-Za-z0-9]{16,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bgh[pousr]_[A-Za-z0-9]{36,}\b/,
  /\b(?:api[_-]?key|secret|token|password|passwd)\w*["']?\s*[:=]\s*["'][A-Za-z0-9_\-+/=]{16,}["']/i,
];

test("source under src/ contains no hardcoded secrets", () => {
  const srcDir = fileURLToPath(new URL("../../src", import.meta.url));
  const files = readdirSync(srcDir, { recursive: true, encoding: "utf8" });
  for (const file of files) {
    const path = fileURLToPath(new URL(`../../src/${file}`, import.meta.url));
    let text: string;
    try {
      text = readFileSync(path, "utf8");
    } catch {
      continue;
    }
    for (const pattern of secretPatterns) {
      assert.equal(pattern.test(text), false, `${file} matches ${pattern}`);
    }
  }
});

test("paymentApiKey comes from PAYMENT_API_KEY", async () => {
  process.env.PAYMENT_API_KEY = "value-from-env";
  const { config } = await import("../../src/config.ts");
  assert.equal(config.paymentApiKey, "value-from-env");
});
