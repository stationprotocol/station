# 1. One folder shape at three scopes

Date: 2026-09-08
Status: accepted

## Context

A project, a machine, and a team each need to describe themselves. Three folder names would mean three sets of rules and three commands.

## Decision

`.station/` is the folder at every scope. Scope is recorded in `config.json` and inferred from position. Lookup is nearest-first; nearer shadows farther; nothing merges.

## Consequences

One command covers all three scopes. Deleting the folder changes nothing else. A machine never lists its projects and a team never lists its machines; both are derived.
