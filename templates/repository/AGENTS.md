# Agents

For an AI agent working in {{name}}. People start at [README.md](README.md).

## Read first

1. `README.md`: what this is, how it starts, where things are.
2. `.station/STATUS.md`: what is true now, and what is blocked.
3. `docs/decisions/`: why it is the way it is. Do not undo a decision without a new one.
4. `ROADMAP.md`: what is next. Work outside it needs a person.

## Commands

| Run | Does |
|---|---|
| `node .github/check.mjs` | `station check`, at Level 2 |

Add a row for each command that installs, runs, or tests this repository.

## Rules

1. Lasting work is never deleted silently. Record a removal and its reason in the job's `SESSION.md`.
2. One place per fact. Link to it; do not restate it.
3. A change a user can see gets a line in `CHANGELOG.md`.
4. State what you ran and what it returned. What you did not run is written as `unverified`.
5. Anything not listed here or in an agent's `RULES.md` needs a person's approval.

## Before you finish

```
node .github/check.mjs      # station check, Level 2
```
