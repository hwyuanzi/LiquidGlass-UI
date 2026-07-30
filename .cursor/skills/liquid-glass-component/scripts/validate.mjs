#!/usr/bin/env node
/**
 * LiquidGlass project-invariant validator.
 *
 * Enforces the conventions described in SKILL.md so new or edited components
 * stay consistent. Exits non-zero (and prints actionable messages) on failure.
 *
 * Usage:
 *   node .cursor/skills/liquid-glass-component/scripts/validate.mjs
 */

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const SCRIPT_ROOT = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../../../..",
);
const REQUIRED = [
  "src/liquid-glass.js",
  "src/liquid-glass.css",
  "src/liquid-glass.d.ts",
  "examples/index.html",
  "skills/liquid-glass-ui/SKILL.md",
  "skills/liquid-glass-ui/agents/openai.yaml",
  "README.md",
  "package.json",
];
const ROOT = [process.cwd(), SCRIPT_ROOT].find((candidate) =>
  REQUIRED.every((file) => existsSync(resolve(candidate, file))),
);

if (!ROOT) {
  console.error(
    "✗ LiquidGlass project root not found. Run this command from the repository root.",
  );
  process.exit(1);
}

const read = (rel) => readFileSync(resolve(ROOT, rel), "utf8");

const problems = [];
const fail = (msg) => problems.push(msg);
let defines = [];

// --- Required assets --------------------------------------------------------
for (const f of REQUIRED) {
  if (!existsSync(resolve(ROOT, f))) fail(`Missing required file: ${f}`);
}
if (problems.length) {
  report();
}

const js = read("src/liquid-glass.js");
const css = read("src/liquid-glass.css");
const readme = read("README.md");
const demo = read("examples/index.html");
const pkg = JSON.parse(read("package.json"));
const skill = read("skills/liquid-glass-ui/SKILL.md");
const skillUi = read("skills/liquid-glass-ui/agents/openai.yaml");

// --- The engine must export the base class ---------------------------------
if (!/export\s*\{[^}]*LiquidGlassElement/.test(js)) {
  fail("src/liquid-glass.js must export LiquidGlassElement.");
}

// --- Refraction must stay a smooth edge-lens, never noise ------------------
if (/feTurbulence|fractalNoise/.test(js)) {
  fail(
    "Refraction must be a smooth edge-lens. Remove feTurbulence/fractalNoise " +
      "(it reads as blotchy water stains).",
  );
}

if (!/sanitizeURL\(/.test(js) || !/SAFE_URL_PROTOCOLS/.test(js)) {
  fail("URL-bearing component attributes must pass through sanitizeURL().");
}

if (
  !/typeof globalThis\.customElements/.test(js) ||
  !/HTMLElementBase/.test(js)
) {
  fail("The module must remain safe to import during server-side rendering.");
}

// --- Keep interaction restrained: no cursor tracking / tilt ----------------
for (const banned of [
  "pointermove",
  "--lg-mx",
  "--lg-my",
  "rotateX",
  "rotateY",
]) {
  if (js.includes(banned)) {
    fail(
      `Found "${banned}" in the engine. Keep the material restrained: no ` +
        "cursor tracking, glare-follows-mouse, or 3D tilt.",
    );
  }
}

if (/will-change\s*:/.test(js) || /will-change\s*:/.test(css)) {
  fail(
    "Do not keep LiquidGlass surfaces permanently promoted with will-change.",
  );
}

// --- Every defined element must be guarded + present in README -------------
defines = [...js.matchAll(/customElements\.define\(\s*"([^"]+)"/g)].map(
  (m) => m[1],
);
const guards = (js.match(/customElements\.get\(/g) || []).length;
if (defines.length === 0) fail("No custom elements are registered.");
if (guards < defines.length) {
  fail(
    `Each customElements.define must be guarded by customElements.get(...). ` +
      `Found ${defines.length} define(s) but only ${guards} guard(s).`,
  );
}
for (const tag of defines) {
  if (!readme.includes(tag)) {
    fail(`Element <${tag}> is registered but not documented in README.md.`);
  }
  if (!demo.includes(tag)) {
    fail(`Element <${tag}> is not demonstrated in examples/index.html.`);
  }
}

// --- Tokens sanity ----------------------------------------------------------
if (!/--lg-fill\s*:/.test(css)) {
  fail("src/liquid-glass.css must define the --lg-fill token.");
}
for (const fallback of [
  "prefers-reduced-motion",
  "prefers-reduced-transparency",
  "prefers-contrast",
  "forced-colors",
]) {
  if (!css.includes(fallback) && !js.includes(fallback)) {
    fail(`Missing accessibility fallback: ${fallback}.`);
  }
}

if (pkg.name !== "@hwyuanzi/liquid-glass-ui") {
  fail(
    "package.json must use the unambiguous @hwyuanzi/liquid-glass-ui scope.",
  );
}
if (!pkg.sideEffects?.some((entry) => entry.endsWith(".css"))) {
  fail("package.json sideEffects must preserve the CSS entry.");
}
if (
  !skill.includes("assets/starter.html") ||
  !skill.includes("verify-install.mjs")
) {
  fail("The installable skill must route agents to its starter and verifier.");
}
if (!/^---\nname: liquid-glass-ui\ndescription: .+\n---/s.test(skill)) {
  fail(
    "The installable Skill requires valid name and description frontmatter.",
  );
}
if (skill.includes("TODO")) {
  fail("The installable Skill still contains a TODO placeholder.");
}
if (!skillUi.includes("$liquid-glass-ui")) {
  fail("agents/openai.yaml default_prompt must invoke $liquid-glass-ui.");
}

report();

function report() {
  if (problems.length === 0) {
    console.log(`✓ LiquidGlass invariants OK (${defines.length} elements).`);
    process.exit(0);
  }
  console.error("✗ LiquidGlass validation failed:\n");
  for (const p of problems) console.error(`  • ${p}`);
  console.error("");
  process.exit(1);
}
