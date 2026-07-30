<div align="center">

# LiquidGlass UI 🌊

### Restrained, accessible _Liquid Glass_ for the open web — native Web Components, zero runtime dependencies.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Web Components](https://img.shields.io/badge/Web%20Components-Native-orange.svg)](https://developer.mozilla.org/en-US/docs/Web/API/Web_components)
[![Zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](package.json)
[![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF.svg)](.github/workflows/ci.yml)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-blueviolet.svg)](CONTRIBUTING.md)

**[▶ Live demo](https://hwyuanzi.github.io/LiquidGlass-UI)** · [Quick start](#-quick-start) · [Components](#-components) · [Design tokens](#️-design-tokens) · [Contributing](CONTRIBUTING.md)

</div>

---

**LiquidGlass UI** brings an Apple-inspired _Liquid Glass_ material to the web. It
ships as plain `.js` + `.css` built on the native **Custom Elements** and
**Shadow DOM** APIs — **no build step, no framework, no runtime dependencies.**

Most CSS "glassmorphism" stops at `blur()` + a translucent fill. LiquidGlass UI
models how light actually behaves on a curved pane of glass:

- 🪞 **Restrained specular lighting** — a subtle top bevel and soft sheen suggest a consistent light source without cursor-chasing spotlights.
- 🫧 **Calm interaction** — interactive surfaces respond as a unit with a 2px lift and a short decelerating transition; focus remains geometrically stable.
- 🌀 **Optical refraction** _(opt-in)_ — a smooth edge-lens `feDisplacementMap` bends the **backdrop** only at the curved edges (a clean lens, never blotchy noise), the way real glass does.
- ⚡ **Progressive rendering** — the material remains useful without refraction or backdrop filtering and avoids permanent compositor hints.
- 🎨 **Design-token driven** — re-theme the entire system from a handful of CSS custom properties.
- ♿ **Accessible** — honours reduced motion/transparency, increased contrast, forced colors, visible focus, safe URL protocols, and semantic controls.

## 📑 Table of contents

- [Live demo](#-live-demo)
- [Install](#-install)
- [Quick start](#-quick-start)
- [Components](#-components)
- [Design tokens](#️-design-tokens)
- [Theming & framework use](#-theming--framework-use)
- [Local environment](#-local-environment)
- [How it works](#️-how-it-works)
- [Agent Skills](#-agent-skills)
- [Browser support](#-browser-support)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#️-license)

## 🎬 Live demo

The interactive playground (live token sliders + four switchable backdrops) is
auto-deployed to GitHub Pages on every push to `main`:

> **https://hwyuanzi.github.io/LiquidGlass-UI**

To run it yourself, see [Local environment](#-local-environment).

## 📦 Install

LiquidGlass UI has **no dependencies**. Pick whichever fits your setup:

**A. CDN (no install)** — import the current `main` build from jsDelivr:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/hwyuanzi/LiquidGlass-UI@main/src/liquid-glass.css"
/>
<script type="module">
  import "https://cdn.jsdelivr.net/gh/hwyuanzi/LiquidGlass-UI@main/src/liquid-glass.js";
</script>
```

Pin `@main` to a release tag or commit before production.

**B. Install directly from GitHub**

```bash
npm install github:hwyuanzi/LiquidGlass-UI
```

```js
import "@hwyuanzi/liquid-glass-ui";
import "@hwyuanzi/liquid-glass-ui/css";
```

The scoped package manifest is ready for a future npm registry release without
colliding with the unrelated `liquid-glass-ui` package.

**C. Vendor the files** — copy `src/liquid-glass.js`, `src/liquid-glass.css`,
and optionally `src/liquid-glass.d.ts`
into your project and reference them locally.

## 🚀 Quick start

```html
<link rel="stylesheet" href="src/liquid-glass.css" />
<script type="module" src="src/liquid-glass.js"></script>

<liquid-glass-card
  heading="ADS Technical Audit"
  link="https://github.com/hwyuanzi/repo"
  cta="View repository"
  refraction
>
  <svg slot="icon" viewBox="0 0 120 120" fill="none">
    <circle
      cx="60"
      cy="60"
      r="34"
      fill="rgba(255,255,255,0.18)"
      stroke="white"
      stroke-width="3"
    />
  </svg>
  <span slot="description">
    A rigorous audit covering <strong>intersectional fairness</strong> and
    <strong>differential privacy</strong> frameworks.
  </span>
</liquid-glass-card>
```

> ⚠️ The components are **ES modules**, so load them with
> `<script type="module">` and serve over `http://` (not `file://`) so the
> import resolves.

## 🧩 Components

| Element                 | Purpose                                                                        |
| ----------------------- | ------------------------------------------------------------------------------ |
| `<liquid-glass>`        | A blank glass surface — slot in any markup.                                    |
| `<liquid-glass-card>`   | Icon + heading + description + action pill.                                    |
| `<liquid-glass-button>` | A pill-shaped glass control (renders `<a>` if `href` is set, else `<button>`). |

### Shared attributes (every component)

| Attribute          | Type                    | Effect                                                                                                   |
| ------------------ | ----------------------- | -------------------------------------------------------------------------------------------------------- |
| `appearance`       | `"clear"` or `"tinted"` | Selects a lighter or more opaque material.                                                               |
| `interactive`      | boolean                 | Gives a generic surface the restrained hover response; cards and buttons opt in automatically.           |
| `refraction`       | boolean                 | Enables the smooth edge-lens backdrop displacement (Chromium-class engines; silently skipped elsewhere). |
| `refraction-scale` | number                  | Edge-lens displacement strength in px, clamped to `0–32` (default `12`).                                 |

### `<liquid-glass-card>`

| Attribute | Default              | Description                                                                                     |
| --------- | -------------------- | ----------------------------------------------------------------------------------------------- |
| `heading` | `"Untitled Project"` | Card title. _(Prefer this over `title`, which also fires a native browser tooltip.)_            |
| `link`    | `"#"`                | URL the action pill points to.                                                                  |
| `cta`     | `"Explore Project"`  | Action-pill label.                                                                              |
| `target`  | unset                | Optional browsing context such as `"_blank"`; new tabs automatically receive safe `rel` values. |

**Slots:** `icon` (an SVG/image) and `description` (rich text — `<strong>` is styled).

### `<liquid-glass-button>`

| Attribute    | Description                                                         |
| ------------ | ------------------------------------------------------------------- |
| `href`       | If present, renders an `<a>`; otherwise a `<button>`.               |
| `target`     | Optional link target. Links remain in the current tab by default.   |
| `disabled`   | Disables a button or removes a link from interaction and tab order. |
| `type`       | Native button type; defaults to `"button"`.                         |
| `aria-label` | Accessible name for icon-only controls.                             |

Slot in text and/or an SVG icon:

```html
<liquid-glass-button href="https://github.com">
  <svg viewBox="0 0 24 24" fill="currentColor"><!-- icon --></svg>
  Star on GitHub
</liquid-glass-button>
```

### Styling internals with `::part`

Each surface exposes CSS `part`s so you can style internals from outside the
Shadow DOM: `part="surface"`, `part="sheen"`, and (button) `part="control"`.

```css
liquid-glass-card::part(surface) {
  border-radius: 40px;
}
```

## 🎛️ Design tokens

Override any token on `:root`, a wrapper, or a single element
(`<liquid-glass style="--lg-blur: 12px">`).

| Token                | Default                         | Controls                                     |
| -------------------- | ------------------------------- | -------------------------------------------- |
| `--lg-blur`          | `18px`                          | Backdrop blur radius.                        |
| `--lg-saturate`      | `135%`                          | Chroma recovery after blur.                  |
| `--lg-brightness`    | `104%`                          | Luminosity lift.                             |
| `--lg-tint`          | `255, 255, 255`                 | Glass tint (RGB triplet).                    |
| `--lg-tint-strength` | `0.075`                         | Fill opacity.                                |
| `--lg-radius`        | `24px`                          | Corner radius.                               |
| `--lg-border`        | `rgba(255,255,255,0.20)`        | Edge stroke.                                 |
| `--lg-rim`           | `rgba(255,255,255,0.34)`        | Upper specular bevel.                        |
| `--lg-sheen`         | `0.10`                          | Strength of the fixed top-light sheen (0–1). |
| `--lg-ease`          | `cubic-bezier(0.16, 1, 0.3, 1)` | Decelerating response curve.                 |
| `--lg-duration`      | `0.24s`                         | Base transition time.                        |

There's also:

- **`.lg-on-light`** — context preset for bright backdrops.
- **`.lg-clear`** and **`.lg-tinted`** — lighter and denser material presets.
- **`.lg-surface`** — a utility class to give any plain element the glass look without a web component.

## 🎨 Theming & framework use

**Re-theme in one block:**

```css
:root {
  --lg-tint: 120, 180, 255; /* cool blue glass */
  --lg-tint-strength: 0.11;
  --lg-blur: 20px;
  --lg-radius: 28px;
}
```

**React / Next.js** — the module is safe to import during SSR, but registration
and interaction happen in the browser. Import it from a client component:

```jsx
"use client";

import "@hwyuanzi/liquid-glass-ui";
import "@hwyuanzi/liquid-glass-ui/css";

export default function Card() {
  return (
    <liquid-glass-card heading="My project" link="https://…" refraction>
      <span slot="description">
        Built with <strong>Web Components</strong>.
      </span>
    </liquid-glass-card>
  );
}
```

**Vue / Svelte / Angular** — register the element import once; all three treat
unknown hyphenated tags as custom elements (configure
`compilerOptions.isCustomElement` in Vue, `customElement` schema in Angular).

## 💻 Local environment

**Prerequisites**

- A modern browser.
- Node.js **20+** for the development and browser checks.
- Python 3 _or_ any static server.

**Run**

```bash
git clone https://github.com/hwyuanzi/liquid-glass-ui.git
cd liquid-glass-ui
npm run dev          # → http://localhost:8080  (then open /examples/)
```

Run `npm install` once for the pinned development formatter. The browser library
still has zero runtime dependencies.

**Scripts**

| Script                      | Does                                                               |
| --------------------------- | ------------------------------------------------------------------ |
| `npm run dev` / `npm start` | Serve the repo at `http://localhost:8080`.                         |
| `npm run check`             | `node --check` the engine (syntax).                                |
| `npm test`                  | SSR import, URL safety, and numeric-boundary tests.                |
| `npm run test:browser`      | Chromium and WebKit behavior, focus, safety, and responsive tests. |
| `npm run validate`          | Project, packaging, Skill, safety, and accessibility invariants.   |
| `npm run format:check`      | Check source, tests, demo, and Skill formatting.                   |

> No Python? Use any static server instead, e.g. `npx serve` or the VS Code
> "Live Server" extension.

**Continuous integration & deployment**

- **`ci.yml`** runs syntax, behavior, project-invariant, package, Skill, and format checks on every push/PR.
- **`deploy.yml`** publishes the playground to GitHub Pages on every push to `main`. Enable it once via **Settings → Pages → Source: GitHub Actions**.

## 🏗️ How it works

```text
liquid-glass-ui/
├── .cursor/skills/
│   └── liquid-glass-component/   # AI authoring skill (see below)
│       ├── SKILL.md
│       ├── reference.md
│       ├── examples.md
│       └── scripts/validate.mjs
├── .github/workflows/
│   ├── ci.yml              # syntax + asset + format checks
│   └── deploy.yml          # GitHub Pages deploy of the playground
├── src/
│   ├── liquid-glass.css    # design tokens + utility classes
│   ├── liquid-glass.d.ts   # TypeScript declarations
│   └── liquid-glass.js     # LiquidGlassElement base + the 3 elements
├── skills/liquid-glass-ui/ # portable, one-command Agent Skill
├── tests/                   # SSR, security, and boundary tests
├── examples/index.html     # interactive playground
├── CONTRIBUTING.md
├── LICENSE                 # MIT
├── package.json
└── README.md
```

`liquid-glass.js` defines a small `LiquidGlassElement` base class. Each
component subclass supplies only its layout (`styles()` + `body()`); the base
class handles the shared glass surface, the fixed specular bevel + top sheen,
the restrained interactive response, the optional edge-lens refraction filter,
input escaping, URL sanitation, and accessibility fallbacks. Adding a new
component is a few dozen lines — see
[CONTRIBUTING.md](CONTRIBUTING.md).

## 🤖 Agent Skills

Install the portable Skill in Codex, Cursor, Claude Code, or another compatible
agent:

```bash
npx skills add hwyuanzi/LiquidGlass-UI --skill liquid-glass-ui
```

The installed `skills/liquid-glass-ui` package teaches an agent how to integrate
the components into arbitrary projects, includes a static starter, framework and
API references, macOS-inspired visual guidance, and a project verifier.

Contributors to this repository also get the project-specific
`.cursor/skills/liquid-glass-component` maintenance Skill.

## 🌐 Browser support

| Feature                                            | Support                                                                                    |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Glass, specular bevel, top sheen, hover, fallbacks | Current Chrome, Edge, Safari, and Firefox.                                                 |
| `refraction` (edge-lens displacement)              | Chromium-class engines; **gracefully skipped** elsewhere, leaving a clean blurred surface. |
| SSR import                                         | Node.js and SSR bundlers; custom elements register only in the browser.                    |

## 🗺️ Roadmap

- [ ] `<liquid-glass-toggle>` and `<liquid-glass-modal>`
- [ ] Published npm package + versioned CDN
- [ ] Framework-specific typed JSX helpers

Ideas and PRs welcome.

## 🤝 Contributing

Contributions are very welcome — see **[CONTRIBUTING.md](CONTRIBUTING.md)** for
the dev setup and conventions. If this project helped you, a ⭐ goes a long way!

## ⚖️ License

[MIT](LICENSE) — free for personal and commercial use.
