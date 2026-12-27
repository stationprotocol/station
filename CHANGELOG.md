# Changelog

What changed, by version.

## 1.0.1 — 2026-12-27

- Two guides: a reference for `station check` and a glossary.
- `status --launchd` writes every hour, day, month, and weekday the cron field names. Before, a routine every four hours ran hourly and a weekly one ran daily.
- `status --publish`, `add --directory`, and an asset's remote files refuse plain `http://`, except on this machine.
- `check` warns when a repository has no version tag at all, not only when an older one exists.
- `init --plugin project` no longer tells you to run `npm install` and `npm test`, says to add a LICENSE before `check`, and its workflow fetches tags.
- `check` no longer fails a repository whose `verified.svg` badge was written by another version of Station.
- The npm package includes `docs/`, `CHANGELOG.md`, `ROADMAP.md`, and `SECURITY.md`, which its README links to.

## 1.0.0 — 2026-12-20

First public release of the protocol, the command, and the modules.

- The Station 1.0 protocol in `STATION.md`, with five standards: MACHINE, WORK, DIRECTORY, DESIGN, CONTENT.
- The `station` command: `init`, `add`, `remove`, `status`, `check`, `where`, `run`. Every verb answers `--json`, and the bundled MCP server exposes the same seven.
- Five module kinds: `skill`, `agent`, `connector`, `plugin`, `asset`. The directory index lists what is published from this repository.
- Two adoption levels, set by `level` in `station.json` or by `check --level`.
