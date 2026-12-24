// A repository's design: public/design/system.json names a system and, optionally, a brand. They resolve,
// with overrides.json, into the tokens that tokens.json must hold.
import path from 'node:path';
import { exists, readJson } from './fs.js';
import { chain, folderOf } from './scope.js';
import { surfaceOf } from './manifest.js';
import { MODULES_DIR } from './paths.js';
import { resolveSystem } from './tokens.js';

/** An installed module, nearest first: the scopes' folders, the repository's own modules/, then this package. */
export function findModule(id, root) {
  const dirs = [...chain(root).map((s) => path.join(folderOf(s.root), 'modules', id)), path.join(root, 'modules', id), path.join(MODULES_DIR, id)];
  return dirs.find((d) => exists(path.join(d, 'station.json'))) || null;
}

/** null when the repository names no system; { error } when it names one that does not resolve; else { id, tokens, contrast }. */
export function resolveDesign(root) {
  const surface = surfaceOf(root);
  if (!surface) return null;
  const dir = path.join(root, surface, 'design');
  const pointerPath = path.join(dir, 'system.json');
  if (!exists(pointerPath)) return null;
  const pointer = readJson(pointerPath);
  const id = pointer.system;
  if (!id) return { error: `${path.relative(root, pointerPath)} names no system` };
  const sysDir = findModule(id, root);
  if (!sysDir || !exists(path.join(sysDir, 'system.json'))) return { error: `${path.relative(root, pointerPath)} names ${id}, which is not installed (station add ${id})` };
  const system = readJson(path.join(sysDir, 'system.json'));
  let brand = null;
  if (pointer.brand) {
    const b = findModule(pointer.brand, root);
    if (!b || !exists(path.join(b, 'brand.json'))) return { error: `${path.relative(root, pointerPath)} names ${pointer.brand}, which is not installed (station add ${pointer.brand})` };
    brand = readJson(path.join(b, 'brand.json'));
  }
  const overrides = exists(path.join(dir, 'overrides.json')) ? readJson(path.join(dir, 'overrides.json')) : {};
  try { return { id, tokens: resolveSystem(system, overrides, brand), contrast: system.contrast || [] }; } catch (e) { return { error: `${id}: ${e.message}` }; }
}
