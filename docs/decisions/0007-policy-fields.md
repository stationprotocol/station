# 7. Policy fields are read only when set

Date: 2026-12-20
Status: accepted

## Context

The protocol is open to anyone. FiftyTwo Software holds its own repositories to more: a role, a sponsor, a tier, retired names, mirrors. Those rules are in [POLICY.md](../../POLICY.md).

## Decision

`check` reads a policy field only when a manifest sets it. No level and no standard asks for one.

## Consequences

An outside repository never sees a policy failure. All of it is in `src/lib/policy.js`, apart from the protocol's own rules.
