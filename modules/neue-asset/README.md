# Neue

A monochrome, reading-first design system: tokens, themes, component specifications, and six layout shells.

## Start

```
station add neue-asset         # install into this repository
# set "system" in public/design/system.json to "neue-asset"
station check --fix          # system, then brand, then overrides -> tokens.json -> tokens.css
```

Changing to this system keeps every portable token and the six shells. Components do not travel; they ship from this system's own repository.

## Layout

```
neue-asset/
├── station.json   the manifest
├── DESIGN.md      the specification, format 1.0; its frontmatter is the source of every token
├── system.json    built from DESIGN.md: tokens, prefixes, themes, portable names, contrast pairs
├── shells.css     six named region sets, declared with data-shell
└── README.md      this file
```

Its source is `DESIGN.md`; `station-system` builds the rest.
