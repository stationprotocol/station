# 5. Portable names

Date: 2026-09-17
Status: accepted

## Context

A page reads custom properties such as `--color-page`, `--space-3`, and `--font-body`. Each design system names its roles its own way, so a page written for one system reads names another never defines.

## Decision

A fixed vocabulary of 29 portable names is what a page reads. Every design system asset maps each one onto its own roles in `system.json` under `portable`; `check` fails a system that leaves one out and fails a page whose `var()` names no token. Station resolves system, then brand, then overrides.

## Consequences

- A page written against portable names survives a change of system. Tokens and shells are kept.
- Components are not kept. They read a system's own semantic names and belong to that system, with its React and Swift outputs.
- A theme is resolved as a whole, so a portable name that points at a themed role follows it.
