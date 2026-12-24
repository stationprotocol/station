# MCP server

The same seven verbs over the Model Context Protocol, stdio transport.

## Start

```
station-mcp                    # or: node src/mcp/server.js
```

Add to a client's configuration:

```
{ "mcpServers": { "station": { "command": "station-mcp" } } }
```

## Tools

| Tool | Annotation | Arguments |
|---|---|---|
| `station_status` | read | `cwd` |
| `station_check` | read | `cwd`, `level` |
| `station_where` | read | `name`, `cwd` |
| `station_run` | write | `agent`, `routine`, `cwd` |
| `station_init` | write | `cwd`, `scope`, `plugin` |
| `station_add` | write | `id`, `cwd`, `scope`, `directory`, `to` |
| `station_remove` | destructive | `id`, `cwd`, `scope` |

Every result is the same JSON the command prints with `--json`.
