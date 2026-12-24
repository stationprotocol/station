# 3. One generated index

Date: 2026-09-08
Status: accepted

## Context

Lists drift. A README that lists modules is wrong the day after a module is added.

## Decision

`directory/index.json` is generated from `standards/` and `modules/` by `directory/build.js`. `check` rebuilds it in memory and fails on drift. No other file lists modules.

## Consequences

Adding a module is one directory and one `npm run directory`. The site and the command read the same index.
