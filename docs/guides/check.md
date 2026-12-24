# The `station check` reference

What `station check` reads, what each result means, and what `--fix` repairs. The rules themselves are in [STATION.md](../../STATION.md) and the five [standards](../../standards/); this page says how the command tests them.

## Run it

```
station check                  # this repository, folder, or workspace
station check --level 2        # hold it to Level 2, whatever the manifest says
station check --fix            # repair what has one right answer, then check
station check --badges         # check, then write docs/badges/
station check --cwd ../other   # check somewhere else
station check --json           # the same result, for a program
```

Without an install, put `npx @stationprotocol/` in front: `npx @stationprotocol/station check`.

## What decides the checks

| Question | Answer |
|---|---|
| Which level | `--level`; without it, `level` in `station.json`; without that, 1 |
| Which standards | `standards` in `station.json`; without it, `DIRECTORY` and `WORK` |
| Which folders | Every `.station/` above the current directory up to the machine root, then the team that machine names |

| Runs | When |
|---|---|
| Manifest, version, `README.md` | Always, when there is a `station.json` |
| Repository layout, root redirect, public surface | At Level 2 |
| Published modules, this repository's `.station/` | `DIRECTORY` is listed |
| `STATUS.md`, jobs, decision file names | `WORK` is listed and there is a `.station/` |
| Design files, color values, contrast | `DESIGN` is listed and there is a public surface |
| Headings and filler | `CONTENT` is listed |
| Zones, archive records, `Inbox/` age | A machine root is reachable, or a workspace's `STATION.md` lists `MACHINE` |
| Policy fields | The manifest sets them; see [POLICY.md](../../POLICY.md) |

Listing `MACHINE` in a repository's `station.json` adds no check to that repository. Folders above it are checked whatever its manifest lists.

## Read the result

Each line starts with a result, then the area it belongs to.

| Line | Means |
|---|---|
| `ok` | Tested and passed |
| `warn` | Worth knowing. It does not turn the result red |
| `FAIL` | A rule is broken |
| `fixed` | `--fix` changed this |
| `wrote` | `--badges` wrote this file |
| `green (level 2)` | No failures at that level |
| `red: 3 failures` | The number of `FAIL` lines |

| Exit code | Means |
|---|---|
| 0 | Green, with or without warnings |
| 1 | Red, or the command could not run |
| 2 | The verb is unknown |

`--json` prints one object: `ok`, `level`, `standards`, `root`, `scopes`, `fixed`, `badges`, `failures`, `warnings`, and `passes`. Each entry in the last three has an `area` and a `msg`.

## Areas

| Area | Fails when |
|---|---|
| `scope` | There is nothing to check: no `station.json`, no `STATION.md` workspace, and no `.station/` |
| `manifest` | A required field is missing, a value is not allowed, `package.json` has another version, or a git tag is newer |
| `changelog` | The top entry is not the manifest's version |
| `standalone` | `package.json` lists `@stationprotocol/station` under `dependencies` or `peerDependencies`. Keep it in `devDependencies` |
| `readme` | The title or the summary line is missing. At Level 2, also when the sections are not `Start`, `Layout`, `Links`, or a local picture in the opening does not exist |
| `layout` | A Level 2 file or folder is missing |
| `public` | The root `index.html` is missing, longer than five lines, or points elsewhere; or the public surface contains ad code or loads a file from another host |
| `module` | A module's manifest is invalid, its `id` is not its folder name, or a skill's `SKILL.md` lacks `name` or `description` |
| `agent` | One of an agent's parts is missing, an output lacks a heading its template has, or a protected file changed |
| `system`, `brand` | A design system or brand asset is incomplete, or its files disagree |
| `directory` | In Station's own repository, `directory/index.json` is out of date |
| `design` | A design file is missing or out of date, a color is written as a literal, or `var()` names a property nothing defines |
| `contrast` | Text is under 4.5:1 or the focus color under 3:1 against its background, in any theme, or a pair the design system adds is under its own limit |
| `content` | A heading is vague, a filler phrase is used, or a published module's `README.md` is over 60 lines |
| `folder` | `config.json` records the wrong scope or another version of the standard |
| `identity` | An identity is incomplete, or `.git/config` commits under another email |
| `work` | `STATUS.md` is missing or names another version, or a decision file is not `NNNN-<slug>.md` |
| `job` | A job's folder name, headings, `Status:` line, or owner is wrong. An agent cannot be the owner |
| `machine` | A zone is missing, an unknown folder sits at the root, or closed work has no complete `ARCHIVED.md` |
| `workspace` | `STATION.md` lacks a field, a unit in `Projects/` has no `README.md`, or a file name looks like a secret |
| `sponsor`, `badges`, `name`, `lineage` | A policy field is set and its rule is broken |

An area can also fail with `could not read` when a file it needs is not valid, such as broken JSON.

## Warnings

- The version is not tagged yet, or the changelog holds only `Unreleased`.
- The manifest has a field no text defines. Start your own fields with `x-`.
- There is no source directory at Level 2.
- No contrast pair could be tested, because the tokens hold no solid colors for the portable names.
- An item in `Inbox/` is more than 30 days old by its date prefix.
- The folder has no `station.json` beside it, so the folder was checked and the repository was not.
- A mirrored repository could not be compared with its mirror.

## What `--fix` changes

`--fix` writes only what has one right answer:

- Missing `.station/` folders, and missing zones on a machine.
- `standard` in `.station/config.json`.
- `tokens.css` from `tokens.json`, and `tokens.json` when the repository names a design system.
- The root `index.html` at Level 2, when there is none.
- `docs/decisions/` and `.github/` at Level 2.
- The sponsor block, when the manifest sets `sponsor`.

It does not write a README, choose a license, edit prose, or change an `index.html` that says something else.

## Protected files

An agent's `RULES.md` lists files under `## Never touch`. The first check records a hash of each in `.station/runs/<agent-id>.protected.json`; later checks compare against it. This is the one file a plain `station check` writes. If a person changed a protected file on purpose, run `check` twice: the first run reports the change, and the second accepts it.

## In CI

```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0
- uses: actions/setup-node@v4
  with:
    node-version: 22
- run: npx @stationprotocol/station@1.0.0 check
```

`fetch-depth: 0` brings the tags, so the version can be compared with them. Naming the version keeps a later release from changing your result.

## What it cannot tell you

A green result covers the rules above. It does not run your tests or your build, judge whether `STATUS.md` is true, or look for secrets inside files. Work through [CHECKLIST.md](../../CHECKLIST.md) before a release.
