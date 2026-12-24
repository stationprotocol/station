# Rules for @work

## May create

- `.station/jobs/<NNN>-<slug>/SESSION.md` and files beside it.
- `docs/decisions/<NNNN>-<slug>.md` when a decision outlives the job.

## May replace

- The active-jobs and blockers rows of `.station/STATUS.md`.
- Any file inside the job's own directory.

## Never touch

- `station.json`
- `LICENSE`
- `README.md` § Sponsor
- Any file another agent's `RULES.md` names under "May create" or "May replace".
