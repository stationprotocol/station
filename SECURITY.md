# Security

How to report a vulnerability in Station.

Email **contact@station.center** with the affected version, a reproduction, and the impact. FiftyTwo Software, Inc. maintains this repository. Do not open a public issue for a vulnerability.

## What is in scope

- The command reads and writes the local file system, and `add` copies files from a repository, a package registry, or a local path.
- `status --publish` sends a machine's status to the address in its team's `config.json`, with the key in `STATION_KEY` when one is set.
- Fetched modules are copied, never executed. `add` runs no script from a package.
