import assert from "node:assert/strict";
import test from "node:test";

import {
  LiquidGlass,
  LiquidGlassButton,
  LiquidGlassCard,
  clampNumber,
  sanitizeURL,
} from "../src/liquid-glass.js";

test("the module imports in a server environment", () => {
  assert.equal(typeof LiquidGlass, "function");
  assert.equal(typeof LiquidGlassCard, "function");
  assert.equal(typeof LiquidGlassButton, "function");
});

test("sanitizeURL preserves common safe links", () => {
  assert.equal(sanitizeURL("/projects/one"), "/projects/one");
  assert.equal(sanitizeURL("#details"), "#details");
  assert.equal(sanitizeURL("https://example.com"), "https://example.com");
  assert.equal(
    sanitizeURL("mailto:hello@example.com"),
    "mailto:hello@example.com",
  );
  assert.equal(sanitizeURL("tel:+123456789"), "tel:+123456789");
});

test("sanitizeURL rejects executable and embedded-data protocols", () => {
  assert.equal(sanitizeURL("javascript:alert(1)"), "#");
  assert.equal(sanitizeURL("java\nscript:alert(1)"), "#");
  assert.equal(sanitizeURL("data:text/html,<script>alert(1)</script>"), "#");
  assert.equal(sanitizeURL("vbscript:msgbox(1)"), "#");
});

test("clampNumber supplies a fallback and enforces bounds", () => {
  assert.equal(clampNumber("18", 12, 0, 32), 18);
  assert.equal(clampNumber("100", 12, 0, 32), 32);
  assert.equal(clampNumber("-8", 12, 0, 32), 0);
  assert.equal(clampNumber("not-a-number", 12, 0, 32), 12);
  assert.equal(clampNumber("Infinity", 12, 0, 32), 12);
});
