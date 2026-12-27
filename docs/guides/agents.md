# Agents

How an agent is shaped, scheduled, and checked.

## Six parts

`station.json`, `BRIEF.md`, `routines/<name>.md`, `templates/*.md`, `RULES.md`, and a declared `output` directory. `check` fails an agent missing any of them.

## Scheduling

`station status --json` prints every routine with its `cadence` and `cron`. A scheduler (cron, launchd, GitHub Actions, or a person) runs the routine by loading `BRIEF.md`, the routine file, and the skills the brief names, then hands the result to a model or a program.

`station run` records the run by writing `.station/runs/<agent-id>.json` at the scope that owns the agent:

```
{ "walk": "2026-09-07T08:00:00Z" }
```

`status` reads that file to show when each routine last ran.

## Checking

`check` tests every output file whose name matches a template for that template's `##` headings, and hashes the files under `RULES.md` § Never touch on first check and compares on every check after. A changed protected file is a failure.

## Running one

```
station run @work job          # prints BRIEF, RULES, the routine, the skills it names, the templates; records the run
station run @news digest --json # the same as parts, for a program
```

Pipe the output to a model, or hand it to a person. The run is recorded in `.station/runs/<agent>.json` whether or not anything acted on it; a runner that wants to record only completed runs passes `--no-record` and writes the file itself.

## Scheduling it

```
station status --cron          # crontab lines, one per routine with a cron field
station status --launchd       # one plist per routine, with every time its cron field names
station status --github        # a workflow with one schedule per routine
```

Routines without a cron field (`per job`, `on change`) are listed as comments; something else triggers them.

A person who changed a protected file on purpose runs `check` twice: the first run reports the change, the second run records the new hash.
