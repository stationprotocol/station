---
name: work-skill
description: Open, track, and close a job by the WORK standard.
---

# Work skill

Load this to do one job by the WORK standard.

## When

A person or a routine asks for a piece of work that has an end.

## Do

1. Read `.station/STATUS.md`. It states what is true now.
2. Open a job: `.station/jobs/<NNN>-<slug>/SESSION.md` from the template in `@work`. `NNN` is the next number, and `Owner:` is a person or a team, never you.
3. Keep the eight headings in order: Objective, Completed, Active, Blockers, Decisions, Files changed, Verification, Next actions.
4. Set `Status:` to one of `PLANNED` · `ACTIVE` · `BLOCKED` · `DONE` · `ARCHIVED`.
5. Write Verification as what was run and what it returned. What was not run is written as `unverified`.
6. A decision that outlives the job goes to `docs/decisions/` as one ADR, linked from Decisions.
7. Update `STATUS.md` when the job's status changes.

## Never

- Change a file an agent's `RULES.md` protects.
- Mark DONE with an empty Verification section.
- Delete lasting work silently. Record it and the reason under Files changed.
