---
standard: DESIGN
version: 1.0.0
status: stable
---

# DESIGN Standard

Rules for interfaces: `DESIGN.md`, semantic tokens, contrast, and layout shells. Part of [Station](../STATION.md).

---

1. A repository with a user interface carries `public/design/DESIGN.md`, `public/design/tokens.json`, and `public/design/tokens.css`.
2. Stylesheets and components reference design tokens for every color, size, weight, radius, and duration. `station check` fails on raw color values outside token definitions and on undefined `var()` references.
3. Tokens are named by role, never by value (`color.text`, not `color.gray-900`).
4. Use one type family, or two that clearly contrast. Declare the type scale once, in tokens.
5. Motion responds to user action. Nothing animates on load beyond one purposeful entrance, if any.
6. Interactive elements have visible focus states, and `prefers-reduced-motion` is respected. Text meets 4.5:1 contrast and control boundaries meet 3:1 in every theme.
7. `public/` builds to a self-contained static folder with no server, no CDN dependency, and no embedded ad code.
8. Tokens use three layers (primitive, semantic, component) with OKLCH color values. Components read semantic tokens, never primitives.
9. Six layout shells name screen regions: `app`, `browse`, `canvas`, `reading`, `site`, `focus`.
10. When using a design system and brand asset, `station check --fix` resolves system, then brand, then `overrides.json` into generated `tokens.json` and `tokens.css`.
11. Rendered code blocks are syntax-highlighted by default, preferably at build time with no CDN or runtime dependency. Highlight colors read semantic tokens (such as `syntax.keyword`, `syntax.string`, `syntax.comment`) and meet 4.5:1 contrast in every theme.
