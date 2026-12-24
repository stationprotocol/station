---
name: design-skill
description: Write and keep DESIGN.md and tokens by the DESIGN standard.
---

# Design skill

Load this to write or change an interface by the DESIGN standard.

## When

A repository gains a UI, or a stylesheet or component changes.

## Do

1. Every color, size, weight, radius, and duration is a token in `public/design/tokens.json`, named for its role.
2. `public/design/DESIGN.md` names every token and its role in one table.
3. `tokens.css` is generated from `tokens.json`; regenerate it, never edit it.
4. One type family, or two that are clearly distinct. Declare the scale once.
5. Motion answers an action. Honor `prefers-reduced-motion`.
6. Every interactive element has a visible focus state.
7. Rendered code is syntax-highlighted at build time, with colors read from semantic tokens.
8. Run `station check`. It fails on a raw color and on a `var()` no token defines.

## Never

- Put a raw color in a stylesheet.
- Add ad code to `public/`.
