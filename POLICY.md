# FiftyTwo Software Ecosystem Policy

Version 1.0.0 · 2026-12-20 · FiftyTwo Software, Inc.

---

Ecosystem rules for repositories, apps, modules, and services published by FiftyTwo Software, Inc. (`52 Software™`). These rules sit on top of the open [Station Protocol](STATION.md); outside adopters do not need them.

## 1. Addresses

One rule governs `station.center`: **if you read it, it is a path; if it runs, it is a subdomain.**

| Address | Role |
|---|---|
| `station.center` | Home, getting started, `/llms.txt` |
| `station.center/protocol` | Station Protocol and the five standards, versioned under `/protocol/<version>/` |
| `station.center/modules` | Published modules at `/modules/<name>` |
| `station.center/apps` | Published apps at `/apps/<label>` |
| `station.center/directory` | Station Directory (`index.json` and `sponsors.json`) |
| `station.center/conduct` | The Station Code of Conduct |
| `cloud.station.center` | Station Cloud: sign-in, team console, plans, hosting |
| `api.station.center` | Station API |
| `<label>.station.center` | Hosted app, with service subdomains (`api.`, `admin.`) |
| `sndbx.cc` | Sandbox for untrusted content (`<name>.sndbx.cc`). Never first-party, never a sign-in page |

An app's label is its lowercase name, never its function or record type (`auth`, `resource`, `artifact`).

## 2. Organizations and packages

Addresses and package scopes are derived from the repository's GitHub organization (`stationprotocol`, `stationmodules`, `stationapps`, or `stationcenter`):

| Artifact | Pattern |
|---|---|
| Repository | `github.com/<org>/<repo>` |
| CLI | `@stationprotocol/station` |
| Module package | `@<org>/<name>-<kind>` |
| App package | `@<org>/<app>-<package>` (never ends in a module kind) |
| Container image | `ghcr.io/<org>/<repo>` |

## 3. Manifest extensions

FiftyTwo Software repositories add these policy fields to `station.json` (and set the core `landing` field to the repository's own address for `internal` repos):

| Field | Holds |
|---|---|
| `organization` | Owning GitHub organization |
| `role` | Unique lowercase-hyphen role within the organization (one role, one repository) |
| `tier` | `open` (default) or `internal` |
| `sponsor` | Sponsor ID from `sponsors.json`, `"inherit"`, or `null` (always `null` for `internal`) |
| `formerly` | Optional list of retired product/brand names forbidden in rendered text |
| `distribution` | Optional `{ "internal": "owner/name", "github": "owner/name" }` for mirrored repositories |

## 4. Sponsors and advertising

- Sponsors appear in two places only: the `## Sponsor` section at the end of `README.md`, and `public/index.html`. Nothing about a sponsor enters `src/` or `.station/`.
- Every sponsor is defined once in `station.center/directory/sponsors.json` with `id`, `name`, `url`, optional `logo`, `line`, scope, and `start`/`end` dates.
- `station check --fix` writes the sponsor block between `<!-- station:sponsor -->` and `<!-- /station:sponsor -->`. After `end`, the block reverts to an open slot.
- Internal repositories (`tier: "internal"`) set `sponsor: null`, state that none is recorded, and never appear in the public Station Directory.
- Hosted docs pages on `station.center` may carry one host-inserted ad slot; `public/` builds themselves contain no ad code.

## 5. Apps and Station Cloud

An **app** is a complete application in its own repository. You run an app yourself or on Station Cloud; you never `station add` an app.

Published apps are listed at `station.center/apps`.

**Station Cloud** (`cloud.station.center`) provides one account, a team console fed by `station status --publish`, and hosted apps. It adds no proprietary requirement to `.station/` or the CLI.

## 6. Tooling conventions

- **Offline badges:** `station check --badges` writes local SVGs (`level.svg`, `check.svg`, `version.svg`, `tier.svg`, `standards.svg`, `verified.svg`) to `docs/badges/` so README views are never logged.
- **Mirrored repositories:** When `distribution.internal` is set, `station check` runs `gitbase-interop diverge <internal> --json` (or `hooks.lineage`) and checks `converged`. Missing tools or network report `not verified`, never a pass.
- **Development accounts:** Local seed accounts use `<role>@<app>.station.center` with per-app credentials documented in `docs/guides/dev-logins.md` (never a shared default password across apps).
- **Code of Conduct:** All FiftyTwo Software repositories, modules, apps, and services are bound by the [Station Code of Conduct](CONDUCT.md) (`station.center/conduct`). Report concerns to `contact@station.center` and sandbox abuse to `abuse@sndbx.cc`.
