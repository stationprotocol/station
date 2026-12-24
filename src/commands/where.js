// station where <kind|@agent|place>
import path from 'node:path';
import { chain, machineRoot, folderOf, readConfig } from '../lib/scope.js';
import { exists, readJson, isDir } from '../lib/fs.js';

const DEFAULT_MAP = {
  Projects: 'Projects', Concepts: 'Concepts', Assets: 'Assets', Library: 'Library', Inbox: 'Inbox', Archive: 'Archive', Memory: 'Memory', Local: 'Local',
  // the zones by their own names (MACHINE §2): `station where work`
  inbox: 'Inbox', work: 'Projects', reference: 'Library', memory: 'Memory', archive: 'Archive', local: 'Local',
  fonts: 'Assets/fonts', icons: 'Assets/icons', colors: 'Assets/colors', logos: 'Assets/logos', brands: 'Assets/brands', images: 'Assets/images',
  reports: '.station/reports', news: 'Library/news',
};

export function machineMap(machine) {
  const p = machine ? path.join(folderOf(machine), 'map.json') : null;
  return { ...DEFAULT_MAP, ...(p && exists(p) ? readJson(p) : {}) };
}

/** Resolve a name to a path, or null. */
export function resolve(name, from = process.cwd()) {
  const scopes = chain(from);
  const machine = machineRoot(from);
  if (name.startsWith('@')) {
    const id = `${name.slice(1)}-agent`;
    for (const s of scopes) {
      const p = path.join(folderOf(s.root), 'modules', id);
      if (isDir(p)) return { name, path: p, scope: s.scope };
    }
    return null;
  }
  if (name === 'machine' && machine) return { name, path: machine, scope: 'machine' };
  if (['project', 'team'].includes(name)) { const s = scopes.find((x) => x.scope === name); return s ? { name, path: s.root, scope: name } : null; }
  if (name === 'folder' && scopes[0]) return { name, path: folderOf(scopes[0].root), scope: scopes[0].scope };
  for (const s of scopes) {
    const p = path.join(folderOf(s.root), 'modules', name);
    if (isDir(p)) return { name, path: p, scope: s.scope };
  }
  const map = machineMap(machine);
  const key = Object.keys(map).find((k) => k.toLowerCase() === name.toLowerCase());
  if (key && machine) return { name, path: path.resolve(machine, map[key]), scope: 'machine' };
  return null;
}

export default function where(opts) {
  const name = opts._[1];
  if (!name) throw new Error('usage: station where <kind|@agent|place>');
  const r = resolve(name, opts.cwd);
  if (!r) throw new Error(`nothing named "${name}" resolves from here`);
  return { ok: true, ...r, lines: [r.path] };
}
