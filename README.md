# Station

A shared working environment for people and their AI agents: where things live, what state the work is in, and what an agent may do on its own.

Station is the floor plan and house rules, not the agent. It works alongside the agent harness you already use and ships no runtime of its own. Delete `.station/` and nothing else in your project breaks.

## Start

Node 20 or newer. No runtime dependencies. Every verb answers `--json`.

```
npx @stationprotocol/station init                    # a .station/ folder here
npx @stationprotocol/station init --plugin project   # the full Level 2 layout, leaving existing files alone; then add a LICENSE
npx @stationprotocol/station check                   # is this repository in shape
npx @stationprotocol/station add work-skill          # install a module
```

[docs/guides/start.md](docs/guides/start.md) covers a project, a machine, and a team.

## Layout

```
station/
├── STATION.md        the protocol
├── standards/        MACHINE, WORK, DIRECTORY, DESIGN, CONTENT
├── CHECKLIST.md      what to verify before a release
├── POLICY.md         FiftyTwo Software's own rules on top of the protocol
├── CONDUCT.md        the Station Code of Conduct
├── src/              the command and its MCP server
├── modules/          the skills, agents, plugins, and assets published from here
├── directory/        the generated index the command installs from, and its builder
├── templates/        what `init` writes, per scope
├── tools/            system/ builds a design system asset · logins/ checks dev-logins.md
├── test/             node --test
├── docs/             guides/, and decisions/ for ADRs
├── .station/         this repository's folder
├── .github/          CI, issue and PR templates
├── station.json      the manifest
├── AGENTS.md         for an AI agent working here
├── ROADMAP.md        what is next, by version
├── CHANGELOG.md      what changed, by version
├── SECURITY.md       how to report a vulnerability
├── CONTRIBUTORS.md   who maintains it, and how to join
└── LICENSE           MIT
```

## Links

- Protocol: [STATION.md](STATION.md), and online at [station.center/protocol](https://station.center/protocol)
- Guides: [start](docs/guides/start.md) · [check](docs/guides/check.md) · [agents](docs/guides/agents.md) · [your agent harness](docs/guides/harnesses.md) · [MCP server](docs/guides/mcp.md) · [glossary](docs/guides/glossary.md)
- Decisions: [docs/decisions/](docs/decisions/)
- [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md) · [Code of Conduct](CONDUCT.md)
