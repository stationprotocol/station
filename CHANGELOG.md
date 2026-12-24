# Changelog

What changed, by version.

## Unreleased

- Two guides: a reference for `station check` and a glossary.

## 1.0.0 — 2026-12-20

First public release of the protocol, the command, and the modules.

- The Station 1.0 protocol in `STATION.md`, with five standards: MACHINE, WORK, DIRECTORY, DESIGN, CONTENT.
- The `station` command: `init`, `add`, `remove`, `status`, `check`, `where`, `run`. Every verb answers `--json`, and the bundled MCP server exposes the same seven.
- Five module kinds: `skill`, `agent`, `connector`, `plugin`, `asset`. The directory index lists what is published from this repository.
- Two adoption levels, set by `level` in `station.json` or by `check --level`.
