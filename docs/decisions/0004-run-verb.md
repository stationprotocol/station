# 4. A seventh verb, `run`

Date: 2026-09-09
Status: accepted

## Context

The protocol has the command print each routine's schedule and prompt so any scheduler can run it, and `status` shows when each last ran. Printing the prompt and recording the run need a name a scheduler can call. `status` is read-only; `where` returns a path.

## Decision

`station run @<agent> <routine>` prints BRIEF, RULES, the routine, the skills the brief names, and the templates, and writes the run time to `.station/runs/<agent>.json`. `status --cron`, `--launchd`, and `--github` emit scheduler files that call it.

## Consequences

The command and the MCP server have seven verbs. The sentence test in STATION §1 holds: "Run the news agent."
