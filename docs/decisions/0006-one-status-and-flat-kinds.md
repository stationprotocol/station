# 6. One status list and five flat kinds

Date: 2026-12-20
Status: accepted

## Context

Repositories and modules each had their own status words, and an asset's id ended in what it was: a font, a palette, a system. A reader had to learn both lists before reading a manifest.

## Decision

Repositories and modules share three words: `active`, `stable`, `archived`. A module is one of five kinds: `skill`, `agent`, `connector`, `plugin`, `asset`. An asset says what it is in the first entry of `provides`, such as `system:neue` or `font:inter`.

## Consequences

An id ends in its kind and nothing else. `add` reads `provides` to place a font, icons, colors, a logo, or a brand on a machine. What is installed is read from `.station/modules/`, so `config.json` keeps no second list.
