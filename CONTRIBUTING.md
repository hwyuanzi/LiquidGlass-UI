# Contributing to LiquidGlass UI

Thanks for your interest in improving LiquidGlass UI! This project is
intentionally dependency-free — it's plain ES modules and CSS — so getting set
up takes seconds.

## Development environment

**Requirements**

- A modern browser (Chrome / Edge / Safari / Firefox).
- Node.js **20+** for the development and browser checks.
- Python 3 _or_ any static file server (to serve the playground locally).

**Run the playground**

```bash
git clone https://github.com/hwyuanzi/liquid-glass-ui.git
cd liquid-glass-ui
npm install
npm run dev            # serves the repo on http://localhost:8080
# open http://localhost:8080/examples/
```

> The components are ES modules, so they must be served over `http://`
> (opening `index.html` as a `file://` will block the `import`).
> Any server works — e.g. `npx serve` or the VS Code "Live Server" extension.

## Before you open a PR

```bash
npm run check
npm test
npm run test:browser
npm run validate
npm run format:check
```

CI runs the same syntax, behavior, invariant, package, Skill, and format checks.

## Project layout

| Path                                    | What it is                                                                 |
| --------------------------------------- | -------------------------------------------------------------------------- |
| `src/liquid-glass.css`                  | Design tokens + utility classes (the single source of truth for the look). |
| `src/liquid-glass.js`                   | The `LiquidGlassElement` base class + the three custom elements.           |
| `src/liquid-glass.d.ts`                 | TypeScript declarations and custom-element tag map.                        |
| `examples/index.html`                   | The interactive playground.                                                |
| `skills/liquid-glass-ui`                | Portable end-user Agent Skill.                                             |
| `.cursor/skills/liquid-glass-component` | Repository-maintenance Skill and validator.                                |

## Adding a new component

1. Subclass `LiquidGlassElement` in `src/liquid-glass.js`.
2. Override `styles()` (component-specific CSS) and `body()` (the slotted markup).
   The base class already provides the glass surface, restrained specular
   bevel + top sheen, interactive response, and optional edge refraction.
3. Register it with a guarded `customElements.define(...)`.
4. Demo it in `examples/index.html` and document it in the README.

## Coding conventions

- No runtime dependencies. Keep it vanilla.
- Escape any value interpolated into `innerHTML` (`escHTML` / `escAttr`) and
  sanitize URL-bearing values with `sanitizeURL`.
- Read everything visual from a CSS custom property so the whole system stays
  themeable from `:root`.
- Preserve reduced-motion, reduced-transparency, increased-contrast,
  forced-colors, and no-backdrop-filter behavior.
- Keep interaction restrained: no cursor tracking, 3D tilt, decorative wobble,
  noisy displacement, or permanent `will-change`.

## Reporting bugs

Open an issue with the browser/OS, a description of what you expected, and a
minimal reproduction (a CodePen or a snippet is ideal).
