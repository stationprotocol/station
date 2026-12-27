// station add <name>-<kind> | @org/<name>-<kind> | ./path [--scope s] [--directory url] [--to openclaw|hermes|claude|agents]
import path from 'node:path';
import { chain, folderOf, machineRoot, modulesAt } from '../lib/scope.js';
import { resolveModule } from '../lib/directory.js';
import { KINDS, assetTypeOf, readManifest, validateModule, kindOf } from '../lib/manifest.js';
import { secure } from '../lib/address.js';
import { machineMap } from './where.js';
import os from 'node:os';
import { cp, exists, rm, write, mkdir } from '../lib/fs.js';

/** Where each harness looks for a skill, under the home directory. A skill is a folder with a SKILL.md; the harness reads its frontmatter. */
export const HARNESSES = { openclaw: '.openclaw/workspace/skills', hermes: '.hermes/skills', claude: '.claude/skills', agents: '.agents/skills' };

export function targetScope(opts, from) {
  const scopes = chain(from);
  if (!scopes.length) throw new Error('no .station/ found here; run `station init` first');
  if (!opts.scope) return scopes[0];
  const s = scopes.find((x) => x.scope === opts.scope);
  if (!s) throw new Error(`no ${opts.scope} folder is reachable from here`);
  return s;
}

/** Resolve and validate a module before anything is written. */
async function load(name, opts) {
  const src = await resolveModule(name, opts);
  if (!kindOf(src.id)) throw new Error(`"${src.id}" does not end in a kind: ${KINDS.join(', ')}`);
  const manifest = readManifest(src.dir);
  if (!manifest) throw new Error(`${src.dir} has no station.json`);
  const problems = validateModule(manifest, src.id);
  if (problems.length) throw new Error(`invalid module: ${problems.join('; ')}`);
  return { ...src, manifest };
}

function place(src, dest) {
  // A module being added from where it is already installed is left in place.
  if (path.resolve(src) === path.resolve(dest)) return;
  if (exists(dest)) rm(dest);
  cp(src, dest);
}

export default async function add(opts) {
  const name = opts._[1];
  if (!name) throw new Error('usage: station add <name>-<kind>');
  // --to copies a skill into a harness's own skills directory. It needs no .station/ folder: the harness is the target.
  if (opts.to) {
    const rel = HARNESSES[opts.to];
    if (!rel) throw new Error(`unknown harness "${opts.to}"; one of ${Object.keys(HARNESSES).join(', ')}`);
    const { id, dir, source } = await load(name, opts);
    if (kindOf(id) !== 'skill') throw new Error(`--to installs skills; "${id}" is not one`);
    const dest = path.join(opts.home || os.homedir(), rel, id);
    place(dir, dest);
    return { ok: true, id, harness: opts.to, path: dest, source, installed: [id], lines: [`added ${id} to ${opts.to} (${dest})`] };
  }
  const target = targetScope(opts, opts.cwd);
  const { id, dir, source, manifest } = await load(name, opts);
  const dest = path.join(folderOf(target.root), 'modules', id);
  place(dir, dest);
  const installed = [id];
  const placed = kindOf(id) === 'asset' && manifest.files?.length ? await placeAsset(id, manifest, dest, target.root) : null;
  // A plugin installs what it requires, and leaves what is already there.
  if (kindOf(id) === 'plugin') {
    for (const req of manifest.requires) {
      if (modulesAt(target.root).includes(req)) continue;
      const r = await add({ ...opts, _: ['add', req], from: undefined });
      installed.push(...r.installed);
    }
  }
  return { ok: true, id, scope: target.scope, root: target.root, path: dest, source, installed, placed,
    lines: [...installed.map((m) => `added ${m} at ${target.scope} (${target.root})`), ...(placed ? placed.files.map((f) => `  ${f.ok ? 'placed' : 'not fetched'} ${f.path}${f.ok ? '' : ': ' + f.error}`) : [])] };
}

/** The machine's place for each type of asset. Any other type stays in the module, where whatever reads it looks. */
const ASSET_PLACES = { font: 'fonts', icons: 'icons', colors: 'colors', logo: 'logos', brand: 'brands' };

/** Put an asset's files at the machine's place for its type. Bundled files are copied; remote ones fetched. A failed fetch is reported, never fatal. */
async function placeAsset(id, manifest, srcDir, root) {
  const machine = machineRoot(root);
  const kind = ASSET_PLACES[assetTypeOf(manifest)];
  if (!machine || !kind) return null;
  const dir = path.resolve(machine, machineMap(machine)[kind], id.replace(/-asset$/, ''));
  mkdir(dir);
  const files = [];
  for (const f of manifest.files) {
    const dest = path.join(dir, f.path);
    try {
      if (f.url) { const res = await fetch(secure(f.url, 'file')); if (!res.ok) throw new Error(`${res.status}`); write(dest, Buffer.from(await res.arrayBuffer())); }
      else cp(path.join(srcDir, f.path), dest);
      files.push({ path: dest, ok: true });
    } catch (e) { files.push({ path: dest, ok: false, error: e.message }); }
  }
  return { dir, files };
}
