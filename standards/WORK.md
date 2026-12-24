---
standard: WORK
version: 1.0.0
status: stable
---

# WORK Standard

Rules for ongoing work: current status, bounded jobs, lasting decisions, verification, and agent authority. Part of [Station](../STATION.md).

---

1. `.station/STATUS.md` states what is true now: current version, state, active jobs, and blockers.
2. Every project and unit names one owner—a person or team, never an agent.
3. A job is one bounded piece of work with a three-digit ID, an owner, and a closing state, stored at `.station/jobs/<NNN>-<slug>/`.
4. Every job keeps a `SESSION.md` with eight `##` headings in order: `Objective`, `Completed`, `Active`, `Blockers`, `Decisions`, `Files changed`, `Verification`, `Next actions`.
5. Every job has a `Status:` line with one of five words: `PLANNED`, `ACTIVE`, `BLOCKED`, `DONE`, `ARCHIVED`.
6. Any decision that outlasts one job is recorded once in `docs/decisions/NNNN-<slug>.md` as an ADR, and the job links to it.
7. What an agent may do without a person's approval is written in `AGENTS.md` and module `RULES.md`. Anything not listed requires authorization.
8. Verification reports the exact command run and its outcome. Anything not run is marked `unverified`.
9. Lasting work is never deleted silently: record removals and their reason in `SESSION.md` under `Files changed`, and user-visible removals in `CHANGELOG.md`.
