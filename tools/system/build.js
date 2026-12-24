#!/usr/bin/env node
// Builds a design system asset from a DESIGN.md and one small definition file.
//
//   node tools/system/build.js <DESIGN.md> <module.json> <out-dir>
//
// DESIGN.md frontmatter is the source of every token (DESIGN §1). module.json
// holds only what the format does not carry: the module id, the CSS prefix per
// group, extra groups, the portable map, the system's own contrast pairs, and
// the path to a shells stylesheet. Output: station.json, system.json, a copy of
// DESIGN.md, shells.css. Nothing in <out-dir> is authored; `check` fails on drift.
import path from 'node:path';
import { splitDesign, checkDesignMd, SHELLS } from '../../src/lib/designmd.js';
import { exists, read, readJson, write, writeJson, mkdir } from '../../src/lib/fs.js';

const NOT_TOKENS = ['version', 'name', 'description', 'themes', 'components'];

export function buildSystem(designPath, defPath, outDir) {
  const text = read(designPath);
  const { problems, data } = checkDesignMd(text);
  if (!data) throw new Error(`${designPath}: ${problems.join('; ')}`);
  const def = readJson(defPath);
  if (!def.repository) throw new Error(`${defPath}: "repository" is missing; it is where this module is built, such as github.com/acme/acme-design`);
  const base = path.dirname(defPath);
  const tokens = {};
  for (const [k, v] of Object.entries(data)) if (!NOT_TOKENS.includes(k) && v && typeof v === 'object' && !Array.isArray(v)) tokens[k] = v;
  Object.assign(tokens, def.tokens || {});
  const system = {
    generator: 'station tools/system/build.js; edit DESIGN.md or the module definition, not this file',
    id: def.id.replace(/-asset$/, ''), name: data.name, version: String(def.version ?? data.version), format: '1.0',
    purpose: String(data.description).trim().slice(0, 180),
    prefix: def.prefix || {}, tokens, themes: { ...(data.themes || {}), ...(def.themes || {}) }, portable: def.portable || {}, contrast: def.contrast || [],
    ...(def.shells ? { shells: SHELLS } : {}), components: data.components || {},
  };
  mkdir(outDir);
  writeJson(path.join(outDir, 'system.json'), system);
  write(path.join(outDir, 'DESIGN.md'), text);
  const files = [{ path: 'system.json' }, { path: 'DESIGN.md' }];
  if (def.shells) { write(path.join(outDir, 'shells.css'), read(path.resolve(base, def.shells))); files.push({ path: 'shells.css' }); }
  const name = def.id.replace(/-asset$/, '');
  write(path.join(outDir, 'README.md'), `# ${data.name}

${def.purpose}

## Start

\`\`\`
station add ${def.id}        # install into this repository
# set "system" in public/design/system.json to "${def.id}"
station check --fix          # system, then brand, then overrides -> tokens.json -> tokens.css
\`\`\`

Changing to this system keeps every portable token${def.shells ? ' and the six shells' : '. It ships no shells'}. Components do not travel; they ship from this system's own repository.

## Layout

\`\`\`
${def.id}/
├── station.json   the manifest
├── DESIGN.md      the specification, format 1.0; its frontmatter is the source of every token
├── system.json    built from DESIGN.md: tokens, prefixes, themes, portable names, contrast pairs${def.shells ? '\n├── shells.css     six named region sets, declared with data-shell' : ''}
└── README.md      this file
\`\`\`

Every file here is built by \`station-system\`. Edit the source DESIGN.md or the module definition, then rebuild.

## Links

- Specification: [DESIGN.md](DESIGN.md)
- Source: ${def.repository}
`);
  const rel = (p) => path.relative(outDir, path.resolve(p)).split(path.sep).join('/');
  writeJson(path.join(outDir, 'station.json'), {
    id: def.id, name: data.name, purpose: def.purpose, version: String(def.version ?? '1.0.0'), status: def.status || 'stable', standard: 'DESIGN', requires: [],
    provides: [`system:${def.id.replace(/-asset$/, '')}`, 'tokens', ...(def.shells ? ['shells'] : [])], files,
    generated: { 'DESIGN.md': rel(designPath), ...(def.shells ? { 'shells.css': rel(path.resolve(base, def.shells)) } : {}) },
  });
  return { problems, groups: Object.keys(tokens).length, files: files.map((f) => f.path) };
}

if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  const [design, def, out] = process.argv.slice(2);
  if (!design || !def || !out || !exists(design) || !exists(def)) { console.error('usage: build.js <DESIGN.md> <module.json> <out-dir>'); process.exit(2); }
  const r = buildSystem(design, def, out);
  for (const p of r.problems) console.error(`DESIGN.md: ${p}`);
  console.log(`${out}: ${r.groups} token groups; ${r.files.join(', ')}`);
  process.exit(r.problems.length ? 1 : 0);
}
