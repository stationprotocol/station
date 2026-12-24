# Glossary

The words Station's texts and command use, and where each is defined. The core words (station, root, folder, scope, standard, zone, module, job, check) are in [STATION §1](../../STATION.md#1-words) and are not repeated here.

## Places

| Word | Means | More |
|---|---|---|
| **machine root** | `~/Station/`, or the path in `STATION_ROOT` | [MACHINE](../../standards/MACHINE.md) |
| **project root** | The top of a repository that has a `.station/` | [STATION §4](../../STATION.md#4-the-folder) |
| **team root** | The top of a shared repository whose settings several machines use | [STATION §4](../../STATION.md#4-the-folder) |
| **workspace** | A shared drive or personal folder that uses a `STATION.md` file in place of `.station/` | [Start](start.md#a-workspace-without-a-dotfolder) |
| **unit** | One directory in a zone, such as one project in `Projects/` or one closed piece of work in `Archive/` | [WORK](../../standards/WORK.md) |
| **public surface** | The static folder a repository shows the world: `public/`, `site/`, or the path the manifest names | [STATION §7](../../STATION.md#7-the-public-surface) |
| **directory** | The generated index `station add` installs from. In capitals, `DIRECTORY` is the standard | [Start](start.md#modules-from-elsewhere) |

## Files

| Word | Means | More |
|---|---|---|
| **manifest** | `station.json`: what a repository or module is, for programs | [STATION §6](../../STATION.md#6-the-repository) |
| **config** | `.station/config.json`: the settings of one scope | [STATION §4](../../STATION.md#4-the-folder) |
| **map** | `.station/map.json`: where a machine's zones are when they are renamed or moved | [STATION §5](../../STATION.md#5-the-machine) |
| **identity** | The name and email that should commit in a place | [STATION §4](../../STATION.md#4-the-folder) |
| **status** | In `STATUS.md`, what is true now. In a manifest, `active`, `stable`, or `archived`. In a job, one of five words | [WORK](../../standards/WORK.md) |
| **session** | `SESSION.md`, the record a job keeps | [WORK](../../standards/WORK.md) |
| **decision** | A lasting choice and its reason, one file each in `docs/decisions/`. Also called an ADR | [WORK](../../standards/WORK.md) |
| **kept** | Paths held as they were received, which the content check skips | [STATION §6](../../STATION.md#6-the-repository) |

## Modules and agents

| Word | Means | More |
|---|---|---|
| **kind** | The last word of a module's name: skill, agent, connector, plugin, or asset | [STATION §8](../../STATION.md#8-modules) |
| **brief** | `BRIEF.md`, the role and rules an agent loads on every run | [Agents](agents.md) |
| **routine** | One prompt an agent runs, with its cadence | [Agents](agents.md) |
| **cadence** | When a routine runs, in words: weekly, per job, on change | [Agents](agents.md) |
| **output** | The directory an agent writes to | [Agents](agents.md) |
| **protected file** | A file listed under `## Never touch` in an agent's `RULES.md` | [Check](check.md#protected-files) |
| **run** | One use of a routine, recorded in `.station/runs/` | [Agents](agents.md) |
| **harness** | The program that runs your agent. Station works beside it and does not replace it | [Your agent harness](harnesses.md) |

## Checking

| Word | Means | More |
|---|---|---|
| **level** | How much of the layout a repository promises: 1 or 2 | [STATION §11](../../STATION.md#11-adopting-station) |
| **shape** | How a repository is laid out inside: `small` or `monorepo` | [DIRECTORY](../../standards/DIRECTORY.md) |
| **green, red** | No failures; at least one failure | [Check](check.md#read-the-result) |
| **drift** | A generated file no longer matches its source | [STATION §12](../../STATION.md#12-rules) |
| **unverified** | Not run, or not possible to confirm. Never written as a pass | [WORK](../../standards/WORK.md) |

## Design

| Word | Means | More |
|---|---|---|
| **token** | A named value for a color, size, or duration, named by its role | [DESIGN](../../standards/DESIGN.md) |
| **portable name** | A token name every design system must supply, so pages can change systems | [Decision 5](../decisions/0005-portable-names.md) |
| **shell** | One of six page layouts: app, browse, canvas, reading, site, focus | [DESIGN](../../standards/DESIGN.md) |
| **system, brand** | Two sorts of asset: a complete design system, and the colors and type that adjust one | [DESIGN](../../standards/DESIGN.md) |
