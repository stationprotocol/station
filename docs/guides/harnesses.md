# Use Station with the agent you already run

Station is not an agent. It is the floor plan and house rules an agent works inside. This guide connects it to any harness that loads skills from a folder. Station ships no runtime of its own.

## What each side does

| | The harness | Station |
|---|---|---|
| Gives the agent | Hands, memory, channels, a model | Where things live, what state work is in, what it may do alone |
| Owns | Skills it learns or installs, conversations | `.station/`, the machine layout, the standards, `check` |
| You talk to | The harness, in your chat app | Nobody. You read `STATUS.md` when you want to |

## Install the skill

One command copies `station-skill` to where the harness looks. A skill is a folder holding a `SKILL.md`; the harness finds it by the `name` and `description` at its top.

```
npx @stationprotocol/station add station-skill --to openclaw   # ~/.openclaw/workspace/skills/station-skill/
npx @stationprotocol/station add station-skill --to hermes     # ~/.hermes/skills/station-skill/
npx @stationprotocol/station add station-skill --to claude     # ~/.claude/skills/station-skill/
npx @stationprotocol/station add station-skill --to agents     # ~/.agents/skills/station-skill/
```

Any Station skill installs the same way: `work-skill`, `content-skill`, `design-skill`.

## Connect the MCP server

Where the harness speaks MCP, give it the server as well. The skill says when to act; the server gives typed tools with read, write, and destructive marked.

```
{ "mcpServers": { "station": { "command": "npx", "args": ["-y", "-p", "@stationprotocol/station", "station-mcp"] } } }
```

## For someone who never opens a terminal

Ask the person who set up your agent to run the install line once. After that you say "set up my Station" in the chat you already use, and the agent does the rest and tells you what it made.

## Verified, and not

The four paths are the ones each harness documents for local skills as of 2026-09. The tests install into a temporary home directory. Loading the skill inside a running harness is `unverified`.
