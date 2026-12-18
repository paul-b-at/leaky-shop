import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const SECRET_PATTERNS = [
  /\b(?:lsk|sk|rk|pk)_(?:live|test)_[A-Za-z0-9]{16,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bgh[pousr]_[A-Za-z0-9]{36,}\b/,
  /\b(?:api[_-]?key|secret|token|password|passwd)\w*["']?\s*[:=]\s*["'][A-Za-z0-9_\-+/=]{16,}["']/i,
];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? sourceFiles(path) : [path];
  });
}

test("no hardcoded secrets remain under src/", () => {
  for (const file of sourceFiles("src")) {
    const text = readFileSync(file, "utf8");
    for (const re of SECRET_PATTERNS) {
      assert.ok(!re.test(text), `${file} still contains a hardcoded secret`);
    }
  }
});

test("PAYMENT_API_KEY is read from the environment", async () => {
  process.env.PAYMENT_API_KEY = "value-from-environment";
  const mod = await import("../../src/config.ts");
  assert.ok(JSON.stringify(mod).includes("value-from-environment"), "config does not use process.env.PAYMENT_API_KEY");
});
