---
standard: DIRECTORY
version: 1.0.0
status: stable
---

# DIRECTORY Standard

Rules for where files live: `.station/` scopes, repository shapes, manifests, READMEs, and modules. Part of [Station](../STATION.md).

---

1. `.station/` has the same name and shape at every scope. Scope (`project`, `machine`, or `team`) is recorded in `.station/config.json`, never in the folder name.
2. A fact lives at the narrowest scope that owns it. Lookup runs nearest-first (`project`, then `machine`, then `team`), and a nearer setting replaces a farther one without merging. `identity` follows the same rule and is checked against `.git/config`.
3. A Level 2 repository uses the shared root in [Station §6](../STATION.md#6-the-repository) and one of two shapes:
   - **Small:** `docs/`, a source folder, plus a deployment folder (`deploy/`, `infra/`, or `docker/`) when deployable and `public/` (or `site/`) with a 5-line root `index.html` redirect when there is a public site or UI.
   - **Monorepo:** `apps/`, `packages/` with one schema package as source of truth, `docs/`, a deployment folder, `api/` with the OpenAPI document, and a `Makefile`.
4. `station.json` declares `id`, `name`, `purpose`, `version`, and `status` (`active`, `stable`, or `archived`), plus optional overrides (`level`, `standards`, `landing`, `shape`, `public`, `kept`, `schema`, `openapi`, `x-*`). `version` is semver and agrees with the latest git tag, top `CHANGELOG.md` entry, and `package.json` when present.
5. A Level 2 `README.md` has four required sections in order: `# Name` with a one-line summary (and `docs/screenshot.png` when there is a UI), `## Start`, `## Layout`, and `## Links` (plus an optional `## Sponsor` at the end).
6. A module is a directory with `station.json`. Its folder name, manifest `id`, and package name agree as `<name>-<kind>`, where `kind` is one of `skill`, `agent`, `connector`, `plugin`, or `asset`.
7. Generated files name their generator and fail `station check` when they drift.
8. Deleting `.station/` leaves the rest of the repository working.
