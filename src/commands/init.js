// station init [--scope project|machine|team] [--plugin project] [--workspace --owner name] [--cwd path]
import path from 'node:path';
import { PLACES, ZONE_PLACES, MACHINE_ROOT, hasFolder, folderOf } from '../lib/scope.js';
import { workspaceMd } from '../lib/workspace.js';
import { isAgent } from '../lib/work.js';
import { surfaceOf } from '../lib/manifest.js';
import { redirectHtml } from '../lib/surface.js';
import { STANDARD, TEMPLATES_DIR } from '../lib/paths.js';
import { exists, mkdir, read, readJson, walk, write, writeIfAbsent, isDir } from '../lib/fs.js';
import { tokensToCss } from '../lib/tokens.js';
import { resolveDesign } from '../lib/design.js';

const SOURCES = ['src', 'lib', 'app', 'cmd', 'pkg', 'packages'];
/** What each scope's folder holds besides its files. */
export const FOLDER_DIRS = { project: ['jobs', 'modules'], machine: ['reports', 'modules'], team: ['modules'] };

const slugOf = (root) => path.basename(root).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'station';

function fill(text, vars, json = false) {
  return text.replace(/\{\{(\w+)\}\}/g, (_, k) => {
    const v = vars[k] !== undefined ? String(vars[k]) : '';
    return json ? JSON.stringify(v).slice(1, -1) : v;
  });
}

function makeDirs(root, dirs, created, keep = false) {
  for (const d of dirs) {
    const p = path.join(root, d);
    if (isDir(p)) continue;
    mkdir(p);
    // Git keeps no empty directory, so each one carries a .gitkeep and survives the first commit.
    if (keep) write(path.join(p, '.gitkeep'), '');
    created.push(`${d}/`);
  }
}

function initWorkspace(root, opts) {
  if (isAgent(opts.owner)) throw new Error('a person or a team owns a workspace, never an agent');
  const created = [];
  const name = opts.name || path.basename(root);
  if (writeIfAbsent(path.join(root, 'STATION.md'), workspaceMd({ id: slugOf(root), name, owner: opts.owner || '' }))) created.push('STATION.md');
  makeDirs(root, Object.values(ZONE_PLACES), created);
  return { ok: true, scope: 'workspace', root, created, lines: [`workspace at ${root}`, ...created.map((c) => `  + ${c}`), ...(opts.owner ? [] : ['  set `owner` in STATION.md: a person or a team'])] };
}

/** The Level 2 layout (STATION §6). Files that exist are left as they are. */
function scaffoldRepository(root, existing, created) {
  const vars = {
    id: existing.id || slugOf(root), name: existing.name || path.basename(root),
    purpose: existing.purpose || 'What this repository does, in one line.',
    version: existing.version || '0.1.0', date: new Date().toISOString().slice(0, 10), standard: STANDARD,
  };
  const tpl = path.join(TEMPLATES_DIR, 'repository');
  const surface = surfaceOf(root) || 'public';
  for (const rel of walk(tpl)) {
    const to = rel.replace(/^public(?=[\\/])/, surface);
    if (writeIfAbsent(path.join(root, to), fill(read(path.join(tpl, rel)), vars, rel.endsWith('.json')))) created.push(to);
  }
  // The template names a design system rather than shipping a token set, so the tokens are resolved here and the first check is green.
  const tokens = path.join(root, surface, 'design', 'tokens.json'), css = path.join(root, surface, 'design', 'tokens.css');
  const design = resolveDesign(root);
  if (design?.tokens && writeIfAbsent(tokens, JSON.stringify(design.tokens, null, 2) + '\n')) created.push(`${surface}/design/tokens.json`);
  if (exists(tokens) && writeIfAbsent(css, tokensToCss(readJson(tokens)))) created.push(`${surface}/design/tokens.css`);
  if (writeIfAbsent(path.join(root, 'index.html'), redirectHtml(surface))) created.push('index.html');
  makeDirs(root, [...(SOURCES.some((d) => isDir(path.join(root, d))) ? [] : ['src']), `${surface}/assets`], created, true);
  if (!exists(path.join(root, 'LICENSE'))) created.push('(LICENSE not written: choose one and add it before `station check`)');
}

export default function init(opts) {
  const root = path.resolve(opts.cwd || process.cwd());
  if (opts.workspace) return initWorkspace(root, opts);
  const scope = opts.scope || (root === path.resolve(process.env.STATION_ROOT || MACHINE_ROOT) ? 'machine' : 'project');
  if (!FOLDER_DIRS[scope]) throw new Error(`unknown scope "${scope}"; one of ${Object.keys(FOLDER_DIRS).join(', ')}`);
  if (opts.plugin && opts.plugin !== 'project') throw new Error(`--plugin ${opts.plugin} has no layout to write; use \`station add ${opts.plugin}-plugin\``);
  if (opts.plugin && scope !== 'project') throw new Error('--plugin project lays out a repository; it needs the project scope');
  const created = [];
  const already = hasFolder(root);
  const existing = exists(path.join(root, 'station.json')) ? readJson(path.join(root, 'station.json')) : {};
  const tpl = path.join(TEMPLATES_DIR, scope);
  for (const rel of walk(tpl)) {
    const text = fill(read(path.join(tpl, rel)), { version: existing.version || '0.1.0', standard: STANDARD }, rel.endsWith('.json'));
    if (writeIfAbsent(path.join(folderOf(root), rel), text)) created.push(path.join('.station', rel));
  }
  makeDirs(root, FOLDER_DIRS[scope].map((d) => path.join('.station', d)), created);
  if (scope === 'machine') makeDirs(root, PLACES, created);
  if (opts.plugin) scaffoldRepository(root, existing, created);
  return { ok: true, root, scope, existed: already, created, lines: [`${already ? 'updated' : 'created'} .station/ at ${root} (${scope})`, ...created.map((c) => `  + ${c}`)] };
}
