// A workspace that is not a repository: STATION.md with frontmatter plays the part of .station/config.json (STATION §4).
import path from 'node:path';
import { exists, isDir, read, ls, lsDirs, walk } from './fs.js';
import { parseYaml, splitFrontmatter } from './yaml.js';
import { ZONE_PLACES, PLACES } from './scope.js';
import { STANDARDS } from './manifest.js';
import { isAgent } from './work.js';

export const WORKSPACE_FIELDS = ['station', 'id', 'name', 'owner', 'standards'];
const ARCHIVED_FIELDS = ['closed', 'by', 'from', 'reason'];
const SECRET = /^(\.env(\..+)?|.*\.(pem|key|p12|pfx)|id_(rsa|dsa|ecdsa|ed25519)|credentials(\.json)?|\.netrc|\.npmrc|\.pgpass|secrets?\.(json|ya?ml|env))$/i;
const NOT_SECRET = /\.(example|sample|template)$/i;

export const workspaceMd = ({ id, name, owner }) => `---
station: 1.0.0
id: ${id}
name: ${name}
owner: ${owner}
standards: [MACHINE, WORK]
---

# ${name}

A Station workspace. Active work is in Projects/; read a unit's README.md before acting.
Agents write only inside the unit they are assigned, Memory/, and Local/.
`;

function frontmatter(p) {
  if (!exists(p)) return null;
  const { yaml } = splitFrontmatter(read(p));
  if (yaml === null) return null;
  try { return parseYaml(yaml); } catch { return null; }
}

/** STATION.md declares a workspace when its frontmatter has a `station` field. */
export const isWorkspace = (root) => frontmatter(path.join(root, 'STATION.md'))?.station !== undefined;

const blank = (v) => v === undefined || v === null || v === '';

/** The six zones, what may sit beside them, and closed work (MACHINE §2, §3, §7). `map` renames zones. */
export function checkZones(root, map, fail, warn, now = Date.now()) {
  const at = (place) => map[place] || place;
  for (const [zone, place] of Object.entries(ZONE_PLACES)) if (!isDir(path.resolve(root, at(place)))) fail('machine', `the ${zone} zone is missing: ${at(place)}/ (\`station check --fix\` makes it)`);
  const known = new Set([...PLACES.map((p) => at(p).split('/')[0])]);
  const stray = lsDirs(root).filter((e) => !known.has(e) && !e.startsWith('.'));
  if (stray.length) fail('machine', `no other folder sits at the root (MACHINE §3): ${stray.map((s) => `${s}/`).join(', ')}`);
  const archive = path.resolve(root, at('Archive'));
  for (const year of lsDirs(archive)) {
    if (!/^\d{4}$/.test(year)) { fail('machine', `Archive/${year}: closed work sits at Archive/<yyyy>/<slug>/ (MACHINE §7)`); continue; }
    for (const unit of lsDirs(path.join(archive, year))) {
      const rec = path.join(archive, year, unit, 'ARCHIVED.md');
      if (!exists(rec)) { fail('machine', `Archive/${year}/${unit}: no ARCHIVED.md (MACHINE §7)`); continue; }
      const fm = frontmatter(rec) || {};
      const gone = ARCHIVED_FIELDS.filter((f) => blank(fm[f]));
      if (gone.length) fail('machine', `Archive/${year}/${unit}: ARCHIVED.md has no ${gone.join(', ')} (MACHINE §7)`);
    }
  }
  for (const e of ls(path.resolve(root, at('Inbox')))) {
    const day = /^(\d{4}-\d{2}-\d{2})-/.exec(e);
    if (day && now - Date.parse(day[1]) > 30 * 864e5) warn('machine', `Inbox/${e} has waited more than 30 days (MACHINE §6)`);
  }
}

export function checkWorkspace(root, fail, warn, ok) {
  const d = frontmatter(path.join(root, 'STATION.md')) || {};
  for (const f of WORKSPACE_FIELDS) if (blank(d[f])) fail('workspace', `STATION.md has no "${f}"`);
  if (isAgent(d.owner)) fail('workspace', `owner "${d.owner}" is an agent; a person or a team owns a workspace (WORK §2)`);
  const standards = Array.isArray(d.standards) ? d.standards : [];
  for (const s of standards) if (!STANDARDS.includes(s)) fail('workspace', `standard "${s}" is not one of ${STANDARDS.join(', ')}`);
  if (standards.includes('MACHINE')) checkZones(root, {}, fail, warn);
  if (standards.includes('WORK')) for (const unit of lsDirs(path.join(root, 'Projects'))) if (!exists(path.join(root, 'Projects', unit, 'README.md'))) fail('workspace', `Projects/${unit}: no README.md naming its owner (WORK §2)`);
  const secrets = walk(root).filter((rel) => SECRET.test(path.basename(rel)) && !NOT_SECRET.test(rel));
  if (secrets.length) fail('workspace', `no secrets in the tree (STATION §2): ${secrets.slice(0, 5).join(', ')}`);
  ok('workspace', `${d.id || path.basename(root)}: STATION.md`);
}
