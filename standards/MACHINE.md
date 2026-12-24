---
standard: MACHINE
version: 1.0.0
status: stable
---

# MACHINE Standard

Rules for the computer: the machine root, its six zones, local state, and health reports. Part of [Station](../STATION.md).

---

1. A computer has one machine root, chosen once: `~/Station/`. `.station/map.json` may rename or relocate any zone, and `station where` resolves through it.
2. Six zones sit beside `.station/` under readable names: `Inbox/` (inbox), `Projects/` (work), `Library/` (reference), `Memory/` (memory), `Archive/` (archive), and `Local/` (local).
3. Two optional folders may sit beside them, mapped into zones in `map.json`: `Concepts/` (work zone, temporary explorations that graduate to `Projects/` or `Archive/`) and `Assets/` (reference zone, shared media by kind). No other folder sits at the machine root.
4. Every item lives in one canonical place. Copies are derived or linked.
5. `Projects/` holds one directory per repository, each with its own `.station/`.
6. `Inbox/` is temporary; items carry a `YYYY-MM-DD-` prefix and are sorted within 30 days (by `@inbox` or a person).
7. `Archive/` stores closed work at `Archive/<yyyy>/<slug>/` with `ARCHIVED.md` (`closed`, `by`, `from`, `reason`), and is read-only after closing.
8. `Local/` holds regenerable tool state (`Local/<tool>/`), never syncs, and is safe to delete. Git repositories inside `Projects/` sync through git remotes only.
9. The machine keeps no hand-written list of its projects; `station status` derives it from `Projects/`.
10. `.station/reports/` holds periodic audits written by `@machine`, which reports drift and never modifies files unasked.
