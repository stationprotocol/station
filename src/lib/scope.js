// Scopes: a .station/ folder at a project, a machine, or a team root. Scope comes from position;
// config.json records it. Lookup is nearest-first: project, then machine, then team.
import os from 'node:os';
import path from 'node:path';
import { exists, isDir, readJson, lsDirs } from './fs.js';

export const FOLDER = '.station';
export const MACHINE_ROOT = process.env.STATION_ROOT || path.join(os.homedir(), 'Station');
/** The six zones by the names a machine shows (MACHINE §2), then the two optional folders (§3). */
export const ZONE_PLACES = { inbox: 'Inbox', work: 'Projects', reference: 'Library', memory: 'Memory', archive: 'Archive', local: 'Local' };
export const OPTIONAL_PLACES = ['Concepts', 'Assets'];
export const PLACES = [...Object.values(ZONE_PLACES), ...OPTIONAL_PLACES];

const machineRootEnv = () => path.resolve(process.env.STATION_ROOT || MACHINE_ROOT);

export const folderOf = (root) => path.join(root, FOLDER);
export const configOf = (root) => path.join(folderOf(root), 'config.json');
export const readConfig = (root) => (exists(configOf(root)) ? readJson(configOf(root)) : null);
/** A root has a folder. A home directory's .station/ without a config is the module cache, not a scope. */
export const hasFolder = (root) => isDir(folderOf(root)) && !(path.resolve(root) === os.homedir() && !exists(configOf(root)));

const isMachine = (root) => path.resolve(root) === machineRootEnv() || readConfig(root)?.scope === 'machine';

/** The nearest root above `from` (inclusive) that has a folder, or null. */
export function nearest(from = process.cwd()) {
  for (let d = path.resolve(from); ; d = path.dirname(d)) {
    if (hasFolder(d)) return d;
    if (path.dirname(d) === d) return null;
  }
}

/** The machine root that holds `from`, or null. */
export function machineRoot(from = process.cwd()) {
  for (let d = path.resolve(from); ; d = path.dirname(d)) {
    if (hasFolder(d) && isMachine(d)) return d;
    if (d === machineRootEnv() && isDir(d)) return d;
    if (path.dirname(d) === d) return null;
  }
}

/** The team a machine names in its config, when that root has a folder. */
export function teamRoot(machine) {
  const team = machine ? readConfig(machine)?.team : null;
  if (!team) return null;
  const root = path.resolve(machine, team);
  return hasFolder(root) ? root : null;
}

/** Every scope reachable from `from`, nearest first. */
export function chain(from = process.cwd()) {
  const out = [];
  for (let d = path.resolve(from); ; d = path.dirname(d)) {
    if (hasFolder(d)) {
      const scope = isMachine(d) ? 'machine' : readConfig(d)?.scope === 'team' ? 'team' : 'project';
      out.push({ scope, root: d });
      if (scope === 'machine') break;
    }
    if (path.dirname(d) === d) break;
  }
  const machine = out.find((s) => s.scope === 'machine');
  const team = machine ? teamRoot(machine.root) : null;
  if (team && !out.some((s) => s.root === team)) out.push({ scope: 'team', root: team });
  return out;
}

/** The nearest scope whose config sets `key`: { value, scope, root }, or null. */
export function lookup(key, from = process.cwd()) {
  for (const s of chain(from)) {
    const value = readConfig(s.root)?.[key];
    if (value !== undefined && value !== null) return { value, scope: s.scope, root: s.root };
  }
  return null;
}

/** The projects on a machine: one directory per repository under its work zone. */
export function projectsOf(machine, map = {}) {
  const dir = path.resolve(machine, map.Projects || ZONE_PLACES.work);
  return lsDirs(dir).filter((d) => !d.startsWith('.')).map((d) => path.join(dir, d));
}

/** The modules installed at a root: every directory under its .station/modules/. */
export const modulesAt = (root) => lsDirs(path.join(folderOf(root), 'modules'));
