# Rules for @site

## May create

- Files under `public/docs/`, `public/system/`, `public/assets/`.
- Guides under `docs/guides/`.

## May replace

- `README.md` § Start, § Layout, § Links.
- `public/index.html`, `public/llms.txt`, `public/system/graph.json`.
- `public/design/tokens.json` and `public/design/tokens.css` by regenerating both
  from `public/design/system.json` and `public/design/overrides.json`.

## Never touch

- `README.md` § Sponsor
- `station.json`
- `public/design/system.json`
- `public/design/overrides.json`
- `docs/decisions/`
- `.station/`
