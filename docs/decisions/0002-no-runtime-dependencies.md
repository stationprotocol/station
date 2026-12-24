# 2. No runtime dependencies

Date: 2026-09-08
Status: accepted

## Context

The command runs on every machine and inside every repository. A dependency tree is a second thing to keep in shape.

## Decision

The command and the MCP server use Node 20+ built-ins only. `package.json` has no `dependencies`.

## Consequences

The MCP server implements JSON-RPC over stdio by hand in one file.
