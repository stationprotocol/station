# Station Release Checklist

Version 1.0.0 · 2026-12-20 · Use before every release or handoff

---

Work top to bottom. Mark every item `[x]` or `N/A` with a reason.

## 1. Root files (Level 2)

- [ ] `README.md` with four sections in order: `# Name` + one line (and `docs/screenshot.png` when there is a UI), `## Start`, `## Layout`, `## Links` (plus `## Sponsor` if required by org policy)
- [ ] `AGENTS.md`: what to read, what to run, what never to touch
- [ ] `ROADMAP.md`, `CHANGELOG.md` (top entry matches `version` and date), `LICENSE`, `SECURITY.md`, `CONTRIBUTORS.md`
- [ ] `station.json`, `.station/`, `.github/`, `docs/`, and a deployment folder (`deploy/`, `infra/`, or `docker/`) when deployable
- [ ] Small shape: source folder, plus `public/` (or `site/`) when there is a public site or UI. Monorepo: `apps/`, `packages/`, `api/openapi.yaml` (or `openapi` path), `Makefile`
- [ ] Root `index.html` is a 5-line redirect to the public surface's `index.html` (`public/index.html`, `site/index.html`, or `station.json`'s `public` path) whenever a public surface exists

## 2. Manifest (`station.json`)

- [ ] Required fields set: `id`, `name`, `purpose`, `version`, `status` (`active` · `stable` · `archived`)
- [ ] `version` matches latest git tag, top `CHANGELOG.md` entry, `package.json` (if present), and OpenAPI `info.version` (if present)
- [ ] `standards` lists the standards this repository follows
- [ ] Optional overrides (`shape`, `public`, `kept`, `schema`, `openapi`) set only where defaults do not apply

## 3. Project folder (`.station/`)

- [ ] `.station/config.json` has `"scope": "project"` and `"standard": "station@1.0.0"`
- [ ] `.station/STATUS.md` records current version, state, active jobs, and blockers
- [ ] Current work has `.station/jobs/<NNN>-<slug>/SESSION.md` with all eight headings and a `Status:` line
- [ ] Removed files are recorded in `SESSION.md` under `Files changed` with the reason (git history keeps the files)

## 4. Docs and decisions (`docs/`)

- [ ] `docs/README.md` and `docs/architecture.md` are current
- [ ] `docs/guides/dev-logins.md` lists every local default credential, token, and port, and whether it must change in production
- [ ] One ADR in `docs/decisions/NNNN-<slug>.md` for each lasting decision made this release

## 5. Public surface (`public/`)

- [ ] Self-contained static folder: opens from disk with relative links, no server, no CDN, no ad code
- [ ] `public/index.html` leads with value, start commands, and links to docs and `llms.txt`
- [ ] `public/docs/` rebuilt from `docs/` and root documents
- [ ] `public/llms.txt` generated with purpose, relative page paths, `AGENTS.md` rules, and MCP/HTTP operations
- [ ] If there is a UI: `public/design/DESIGN.md`, `tokens.json`, and `tokens.css` are generated and drift-checked; light/dark themes, 390 px, 1440 px, and `prefers-reduced-motion` checked

## 6. Quality gates and release

- [ ] `npx @stationprotocol/station check` green at target level
- [ ] `make validate` green (tokens, site, dev-logins, typecheck, lint, tests) and mirrored in CI
- [ ] `make e2e` green against a running stack (if UI)
- [ ] Fresh-checkout test: extract tracked files into an empty folder, install from lockfile, run checks and build
- [ ] Tag pushed and release archive + `.sha256` checksum built from tracked files only

## 7. FiftyTwo Software policy (FiftyTwo repos only)

- [ ] `organization`, `role` (unique in org), `landing`, `sponsor`, and `tier` set per [POLICY.md](POLICY.md)
- [ ] Sponsor block updated via `station check --fix` (`tier: "internal"` sets `sponsor: null`)
- [ ] Offline badges in `docs/badges/` refreshed via `station check --badges`
- [ ] Retired names listed in `formerly` and absent from rendered text
- [ ] Mirrored repos pass `gitbase-interop diverge` check
