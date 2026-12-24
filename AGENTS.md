# Agents

For an AI agent working in Station. People start at [README.md](README.md).

## Read first

1. `README.md`: what this is, how it starts, where things are.
2. `.station/STATUS.md`: what is true now, and what is blocked.
3. `STATION.md`: the protocol the command implements. Where the code and the text differ, the text is right.
4. `docs/decisions/`: why it is the way it is. Do not undo a decision without a new one.

## Commands

| Run | Does |
|---|---|
| `npm test` | The tests |
| `npm run check` | `station check` on this repository, at Level 2 |
| `npm run directory` | Regenerates `directory/index.json` after `modules/` or `standards/` changes |

## Rules

1. Change `STATION.md`, `POLICY.md`, `CONDUCT.md`, `CHECKLIST.md`, or `standards/` only when a person asks for that change.
2. Add no runtime dependency.
3. One place per fact. Link to it; do not restate it.
4. A change a user can see gets a line in `CHANGELOG.md`, removals included.
5. State what you ran and what it returned. What you did not run is written as `unverified`.

## Never touch

- `directory/index.json` by hand. It is generated.
- `LICENSE`

## Before you finish

```
npm test && npm run check
```
