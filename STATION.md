# Station

Version 1.0.0 · 2026-12-20 · Open Protocol

---

Station is a shared working environment for people and their AI agents. It defines three things in the same place and shape every time: where things live, what state the work is in, and what an agent may do on its own.

One shape for a project, a machine, and a team. One folder, one command, no runtime of its own. Station works alongside the agent harness you already use.

**Five standards, one folder, one command, one index.**

```text
standards     five short texts, each usable alone: MACHINE, WORK, DIRECTORY, DESIGN, CONTENT
.station/     one folder, at three scopes: project, machine, team
modules       what you add to a folder: skills, agents, connectors, plugins, assets
station       one command: init · add · remove · status · check · where · run
directory     one generated index the command installs from
```

Every part is plain text a person can read on GitHub or in a file browser, and structured JSON an agent reads through the command or its MCP server. Delete `.station/` and nothing else in your project breaks.

---

## 1. Words

One word per concept. Each word is the noun a person already uses.

| Word | Means |
|---|---|
| **Station** | The protocol and product. Also the machine root `~/Station/` |
| **`station`** | The command, and the manifest `station.json` |
| **`.station/`** | The folder. Same name and shape at every scope |
| **root** | The directory a scope owns: machine root, project root, or team root |
| **folder** | Always `.station/`. Never takes a scope adjective |
| **scope** | Where a folder sits: `project`, `machine`, or `team` |
| **standard** | One of the five opt-in texts in #3 |
| **zone** | One of the six lifecycle places: inbox, work, reference, memory, archive, local |
| **module** | A directory with a `station.json`. Five kinds: skill, agent, connector, plugin, asset |
| **job** | One bounded piece of work with an ID, an owner, and a closing state |
| **check** | The verb that validates conformance: `station check` |

Three spellings, three things: `Station` (product, machine root), `station` (command, manifest), `.station/` (folder). Say "the machine root" or "the project's `.station/`", never "the machine folder".

**Test for a new word:** say it in a sentence to someone who has never opened a terminal. "Install the news agent." "Open the machine root." "Add the project plugin." "Run a check." If the sentence sounds wrong, the word does not enter the protocol.

## 2. Principles

Six ideas every standard relies on:

1. **One canonical home.** Every file has one path. Any other copy is derived (regenerable) or a link.
2. **Lifecycle at the top.** Top-level folders sort by state (unsorted, active, consulted, remembered, finished, regenerable), never by subject.
3. **Plain text only.** Paths, Markdown, and JSON are the source of truth. Any index is derived; no rule depends on a database or service.
4. **People decide, agents operate.** Agents propose moves and act inside written bounds. Creating units, archiving, and deleting outside `local/` require a person's authorization. Never delete lasting work silently—archive it or record the removal.
5. **No secrets in the tree.** Credentials stay in the operating system's keychain or a secret manager, never inside a station.
6. **Every rule is checkable.** Normative rules are verified by `station check`. Anything that cannot be checked is guidance.

## 3. The five standards

Each is one short text, one word, usable on its own. A team can adopt only `CONTENT` for its writing, or only `DESIGN` for its interfaces. Followed together, they govern a whole workspace.

| Standard | Governs | Shows up as |
|---|---|---|
| [MACHINE](standards/MACHINE.md) | The computer | Root layout, zones, local state, health reports |
| [WORK](standards/WORK.md) | The work | `STATUS.md`, decisions, jobs, verification, agent authority |
| [DIRECTORY](standards/DIRECTORY.md) | Where things live | `.station/` scopes, repository shapes, manifests, READMEs |
| [DESIGN](standards/DESIGN.md) | Interfaces | `DESIGN.md`, semantic tokens, contrast, layout shells |
| [CONTENT](standards/CONTENT.md) | Words | Direct openings, concrete headings, no filler |

A repository lists the standards it follows in `station.json` under `standards`. `station check` runs only those checks plus core manifest validation. If `standards` is omitted, `check` runs `DIRECTORY` and `WORK` by default (the core pair).

## 4. The folder

`.station/` means the same thing wherever it sits. Scope comes from position and is recorded in `.station/config.json`.

**A fact lives at the narrowest scope that owns it.**

| Scope | Root | Owns | Files in `.station/` |
|---|---|---|---|
| `project` | A repository | This repository's work | `config.json`, `STATUS.md`, `jobs/`, `modules/` |
| `machine` | `~/Station/` | This computer's layout | `config.json`, `map.json`, `STATUS.md`, `reports/`, `modules/` |
| `team` | A shared repository | Choices shared across machines | `config.json`, `modules/` |

Lookup runs nearest-first: `project`, then `machine`, then `team`. A setting at a nearer scope replaces the farther one completely; nothing merges.

- `station.json` at the repository root is the public manifest; `.station/config.json` holds scope configuration (`scope`, `standard`, optional `identity`, and `team` at machine scope):

```json
{ "scope": "project", "standard": "station@1.0.0" }
```

- A project finds its machine by walking up to `~/Station/`.
- A machine finds its team through the `team` field in its `config.json`.
- A machine keeps no list of its projects; `station status` derives it from `Projects/`.
- `config.json` at any scope may carry `identity` (`name`, `email`, optional `signingKey` and `host`) to declare who commits there. `station check` compares it against `.git/config`.

For a non-repository workspace (a shared drive, NAS, or personal folder) where a dotfolder is inconvenient, a `STATION.md` file with YAML frontmatter (`station`, `id`, `name`, `owner`, `standards`) plays the same role as `.station/config.json`.

## 5. The machine

One root, chosen once: `~/Station/`. Six lifecycle zones under readable names, plus two optional folders.

```text
~/Station/
├── .station/     the machine's folder
├── Inbox/        inbox: drops and downloads; sorted within 30 days, nothing stays here
├── Projects/     work: one directory per repository, each with its own .station/
├── Library/      reference: material consulted, not authored here
├── Memory/       memory: curated lasting knowledge (plain text, no raw chat logs)
├── Archive/      archive: closed work at Archive/<yyyy>/<slug>/ with ARCHIVED.md; read-only
├── Local/        local: caches, build output, scratch; never synced, safe to delete
├── Concepts/     optional (work zone): explorations that graduate to Projects/ or Archive/
└── Assets/       optional (reference zone): shared fonts, icons, colors, logos, media
```

- **Names are defaults.** `.station/map.json` can rename or relocate any zone, and `station where` still resolves.
- **Placement by three questions:** Am I changing it (`Projects/`)? Am I consulting it (`Library/`)? Is it done (`Archive/`) or regenerable (`Local/`)? If none applies yet, it goes in `Inbox/`.
- **Sync rules:** Sync everything except `Local/`. Git repositories inside `Projects/` sync through their git remotes only, never through a file-sync tool as well.
- **Naming:** Use lowercase ASCII slugs (`a-z`, `0-9`, `-`), `YYYY-MM-DD-` prefixes for dated items, and never version filenames (`-final`, `-v2`, `(1)`).

## 6. The repository

Every Level 2 Station repository shares the same top level so a reader knows where to look before opening a file.

```text
<repo>/
├── README.md         name, one line, screenshot, Start, Layout, Links
├── AGENTS.md         for an AI agent: what to read, run, and never do
├── ROADMAP.md        what is next, by version
├── CHANGELOG.md      what changed, by version
├── LICENSE           terms of use
├── SECURITY.md       how to report a vulnerability
├── CONTRIBUTORS.md   who maintains it, and how to join
├── station.json      the manifest
├── .station/         the project's folder
├── .github/          CI, issue and PR templates
├── docs/             guides, and decisions/ for ADRs
├── deploy/           Dockerfile, compose, infra (or infra/, docker/; when deployable)
├── public/           the public surface (#7), or site/ (when there is a public site or UI)
├── index.html        5-line redirect to the public surface's index.html (when public/ or site/ exists)
└── src/              source code, or whatever the language expects
```

Whenever a repository has a public surface (`public/`, `site/`, or the path set in `station.json`'s `public` field), the root includes a five-line `index.html` redirecting to `<public>/index.html` so opening the repository locally lands directly on the project page.

### The manifest (`station.json`)

Five required fields:

| Field | Holds |
|---|---|
| `id` | Stable lowercase slug identifier |
| `name` | Human-readable product name |
| `purpose` | One line saying what it does |
| `version` | Semver; matches the latest git tag, top `CHANGELOG.md` entry, and `package.json` if present |
| `status` | `active`, `stable`, or `archived` |

```json
{
  "id": "example",
  "name": "Example",
  "purpose": "One-line summary of what this repository does.",
  "version": "1.0.0",
  "status": "active",
  "level": 2,
  "standards": ["DIRECTORY", "WORK"]
}
```

Optional fields, used only when needed:

| Field | Use |
|---|---|
| `level` | Target conformance level: `1` or `2` (default `1`) |
| `standards` | Array of active standards from `MACHINE`, `WORK`, `DIRECTORY`, `DESIGN`, `CONTENT` |
| `landing` | Canonical public URL |
| `shape` | `small` or `monorepo`, when folder detection would be wrong |
| `public` | Path to the public surface if `public/` already holds framework assets |
| `kept` | Paths preserved as received (upstream or vendored files); not linted |
| `schema` | Schema package name when not `schema`, `schemas`, or `contracts` |
| `openapi` | OpenAPI path when not in `api/` |
| `x-*` | Custom tool or organization extensions (ecosystem policies may also define documented fields) |

### The README

A Level 2 `README.md` has four required sections in order:

1. `# Name` with a one-line summary (and `docs/screenshot.png` when there is a UI)
2. `## Start` — requirements and the commands to run it
3. `## Layout` — the repository tree annotated for this project
4. `## Links` — docs, decisions, roadmap, changelog, security

An optional `## Sponsor` section may close the page when an organization's policy calls for it. Badges may sit above `# Name`. `AGENTS.md` beside the README is the agent's version: what to read first, what to run, and what never to touch.

### The monorepo shape

A product with multiple deployables keeps the same root files and replaces the interior:

```text
<repo>/
├── (root files above)
├── apps/         one directory per deployable: api, web, admin
├── packages/     shared packages; one schema package is the source of truth
├── docs/         architecture, API, and decisions/ for ADRs
├── infra/        Dockerfiles, gateway, compose
├── api/          OpenAPI document, generated from the schema package
└── Makefile      setup · dev · build · test · validate · up · down
```

`station check` detects a monorepo when both `apps/` and `packages/` exist, or when `shape` says `monorepo`.

## 7. The public surface

`public/` is what a repository shows the world. It builds to a self-contained static folder with no server, no CDN dependency, and no embedded ad code, so it opens identically from disk or from a web host.

```text
public/
├── index.html      the landing page
├── design/         DESIGN.md, tokens.json, tokens.css (when there is a UI)
├── system/         the system graph: how the parts connect (optional)
├── docs/           documentation built from docs/
├── llms.txt        generated agent entry point (purpose, pages, rules, tools/API)
└── assets/         logos, screenshots, self-hosted fonts, media
```

## 8. Modules

A module is a directory containing a `station.json`. Its identity is `<name>-<kind>`, used as its folder name, manifest `id`, and package name.

Five kinds, no sub-taxonomies:

| Kind | What it is | Example |
|---|---|---|
| `skill` | A `SKILL.md` guiding an agent through one job by a standard | `station add design-skill` |
| `agent` | Bounded scheduled work with routines, templates, and `RULES.md` (#9) | `station add news-agent` |
| `connector` | Declares how an agent reaches one external MCP server or service (no secrets) | `station add calendar-connector` |
| `plugin` | A bundle of modules and settings installed in one step | `station add project-plugin` |
| `asset` | A reusable visual or design resource (font, icons, brand, design system, template) | `station add neue-asset` |

- Module manifest fields: `id`, `name`, `purpose`, `version`, `status` (`active`, `stable`, `archived`), `standard`, `requires`, `provides` (plus `schedules` and `output` for agents; `server`, `permissions`, `hosts`, `credentials` for connectors).
- A skill or agent applying one standard takes that standard's name (`work-skill`). A plugin for a scope takes that scope's name (`project-plugin`, `machine-plugin`, `team-plugin`).
- `station add` installs into the nearest `.station/modules/` unless `--scope` says otherwise. A nearer install replaces a farther one. Bare names (`news-agent`) resolve from the configured directory index, scoped packages (`@org/news-agent`) resolve from their registry, and local paths (`./path`) install directly.

## 9. Agents

An agent module is bounded, scheduled work made of six parts:

| Part | File | What it is |
|---|---|---|
| Manifest | `station.json` | Name, purpose, standard, schedules, `output` directory |
| Brief | `BRIEF.md` | Standing role and rules loaded into every run |
| Routines | `routines/<name>.md` | One prompt per scheduled run, with its cadence |
| Templates | `templates/*.md` | Required headings for every file the agent writes |
| Rules | `RULES.md` | What it may create, replace, and a `## Never touch` list |
| Output | Declared directory | Where the work lands |

An agent module named `<name>-agent` is addressed as `@<name>` (for example, `news-agent` is `@news`). Station runs no scheduler of its own: `station run` prints the assembled prompt and logs the run so any scheduler or harness can execute it. `station check` verifies outputs against templates and confirms no protected file changed.

| Agent | Scope | Cadence | Does | Owns |
|---|---|---|---|---|
| `@work` | `project` | Per job | Opens, tracks, and closes jobs | `.station/jobs/<NNN>-<slug>/` |
| `@site` | `project` | On change, weekly | Keeps `README.md`, `docs/`, and `public/` current | `public/` and named docs |
| `@news` | `machine` | Every few hours | Monitors sources, archives runs, publishes digests | `news/YYYY/MM/DD/` |
| `@machine` | `machine` | Weekly | Audits the machine root and projects for drift; never acts unasked | `.station/reports/` |
| `@inbox` | `machine` | Daily | Sorts `Inbox/` and reports what it could not place | `Inbox/` |

### Jobs

A job lives at `.station/jobs/<NNN>-<slug>/SESSION.md` with eight `##` headings in order: `Objective`, `Completed`, `Active`, `Blockers`, `Decisions`, `Files changed`, `Verification`, `Next actions`. Its `Status:` line is one of five words: `PLANNED` · `ACTIVE` · `BLOCKED` · `DONE` · `ARCHIVED`.

## 10. The command

`@stationprotocol/station`. Node 20+, zero runtime dependencies, `--json` on every verb.

| Verb | Does |
|---|---|
| `init` | Creates `.station/` at the current scope; at an empty `~/Station/`, creates the six zones. `--plugin project` scaffolds Level 2 without overwriting existing files |
| `add` / `remove` | Installs or removes a module (`<name>-<kind>`) from a directory or local path |
| `status` | Shows active scopes, enabled modules, open jobs, and last agent runs |
| `check` | Validates manifests, layout, active standards, templates, and drift (`--fix` repairs unambiguous defects) |
| `where` | Resolves a zone, kind, or agent to its path: `station where archive`, `station where @news` |
| `run` | Prints a routine's assembled prompt and records the run: `station run @news digest` |

The bundled MCP server exposes the same seven verbs with read, write, and destructive annotations.

## 11. Adopting Station

Two levels. Any repository meets Level 1 in five minutes; Level 2 is the target for actively maintained projects.

| Level | Requires | Verified by |
|---|---|---|
| **1** | `station.json` (five required fields) and `README.md` with a `# Name` and one-line summary | `station check --level 1` |
| **2** | Full layout (#6), `.station/STATUS.md`, `docs/decisions/`, the four-part README, plus a deployment folder when deployable and `public/` when there is a public site or UI (or monorepo shape) | `station check --level 2` |

## 12. Rules

Station holds itself to six rules:

- **One place per fact.** A restatement is replaced by a link.
- **Every file in `.station/` traces to a line in a standard.**
- **Short texts.** A module `README.md` fits one screen (60 lines or fewer). A standard fits one page.
- **Generated files name their generator** and fail `station check` on drift.
- **No runtime dependencies** in `.station/` or the `station` command.
- **Every word passes the test in #1.**

Organization-specific policies (domains, sponsors, apps, internal tiers, repository mirroring) live outside this protocol. For FiftyTwo Software's ecosystem rules, see [POLICY.md](POLICY.md).
