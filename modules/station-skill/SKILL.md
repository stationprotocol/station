---
name: station-skill
description: Set up and work inside a Station. Use when a person asks to set up their Station, find or file something on their computer, start or report on a piece of work, or check that a project is in shape. Runs the `station` command or the `station-mcp` server.
---

# Station skill

Load this when the person's computer or project follows Station, or when they ask you to set it up.

## What a Station is

A Station is a floor plan and house rules that every agent and person shares. The plan says where things live. The rules say what state work is in and what you may do without asking.

```
~/Station/
├── .station/     this computer's folder: config.json, map.json, STATUS.md
├── Inbox/        "I don't know yet." Drops and downloads; sort it, nothing lives here
├── Projects/     "I am changing this." One directory per unit of work
├── Library/      "I consult this." Reference kept for reuse
├── Memory/       "The station knows this." Distilled knowledge, never raw material
├── Archive/      "This is done." By year; never edited
└── Local/        "This can be regenerated." Caches and scratch; never synced
```

The six are the zones inbox, work, reference, memory, archive, and local; `station where work` and `station where Projects` give the same path. A machine may also have `Concepts/` and `Assets/`.

A project's `.station/` holds `STATUS.md` (what is true now), `jobs/` (work with an end), and `modules/` (what is installed). Lasting decisions are in `docs/decisions/`.

## How to act

Use the MCP tools when `station-mcp` is connected; otherwise run the command with `--json`. Both give the same answers.

| The person says | You do |
|---|---|
| "Set up my Station" | `station init --scope machine` in `~/Station/`. Report the zones it made |
| "Set up this project" | `station init --plugin project` in the project, then `station check` |
| "Where do fonts go?" "Where is the news agent?" | `station where fonts`, `station where @news`. Never guess a path |
| "What is going on here?" | `station status`, then read `.station/STATUS.md` |
| "Is this in shape?" | `station check`. Report failures in the person's words, one line each |
| "Fix it" | `station check --fix` repairs what has one right answer. Anything else, ask |
| "Add the work skill" | `station add work-skill` |

## Rules

1. Resolve a place with `where` before you read or write. The person may have renamed it in `map.json`.
2. A thing lives in one place. Move it; never copy it.
3. `Inbox/` is yours to sort and `Local/` is yours to use. `Archive/` is never edited. Never delete outside `Local/`; propose an archive and stop.
4. No secrets in the tree. If you find one, say so. Do not read, move, or copy it.
5. Work with an end is a job: `.station/jobs/<NNN>-<slug>/`, one of `PLANNED`, `ACTIVE`, `BLOCKED`, `DONE`, `ARCHIVED`. Load `work-skill` to run one.
6. What you may do alone is in an agent's `RULES.md`. If it is not listed, ask.
7. Finish by running `station check`. Say what you ran and what it returned. Say `unverified` when you did not run it.
8. Speak the person's words: "project", "inbox", "check". Never show them JSON unless they ask.

## If the command is missing

`npx @stationprotocol/station <verb>` runs it with Node 20 or newer and installs nothing. Tell the person once, in one sentence, what you are about to run.
