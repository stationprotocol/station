// Where a module comes from: a local path, a package registry (@org/name), a directory index, or this package's own modules/.
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { exists, isDir, ls, readJson, mkdir, rm } from './fs.js';
import { MODULES_DIR, DIRECTORY_INDEX, cacheDir } from './paths.js';
import { lookup } from './scope.js';
import { readManifest } from './manifest.js';
import { isWeb, secure } from './address.js';

const PACKAGE = /^@[a-z0-9][a-z0-9-]*\/[a-z0-9][a-z0-9-]*$/;
const isPath = (name) => /^(\.{1,2}(\/|\\|$)|\/|~\/|[A-Za-z]:[\\/])/.test(name);

const quiet = (cmd, args, what) => {
  try { return execFileSync(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' }); } catch (e) { throw new Error(`could not ${what}: ${String(e.stderr || e.message).trim()}`); }
};

async function readIndex(url) {
  if (isWeb(url)) {
    const res = await fetch(secure(url, 'directory'));
    if (!res.ok) throw new Error(`directory ${url}: ${res.status}`);
    return res.json();
  }
  return readJson(url.replace(/^file:\/\//, ''));
}

/** A row's `source` is <host>/<owner>/<repository>/<path>. The repository is cloned shallow into the cache. */
function clone(row) {
  const parts = row.source.split('/');
  if (parts.some((s) => s === '' || s === '..')) throw new Error(`source "${row.source}" is not <host>/<owner>/<repository>/<path>`);
  const repo = parts.slice(0, 3).join('/');
  const sub = parts.slice(3).join('/');
  const url = row.url || `https://${repo}`;
  if (!/^(https|file):\/\//.test(url)) throw new Error(`${url} is not an https address`);
  const dest = path.join(cacheDir(), repo.replace(/[^A-Za-z0-9._-]+/g, '_'));
  rm(dest);
  mkdir(path.dirname(dest));
  quiet('git', ['clone', '-q', '--depth', '1', '--', url, dest], `clone ${url}`);
  const dir = path.join(dest, sub);
  if (!isDir(dir)) throw new Error(`${url} has no ${sub}`);
  return { dir, source: `git ${url} ${sub}` };
}

/** A scoped package is fetched by npm from the registry npm is set up to use. No script in it runs. */
function unpack(name) {
  const dest = path.join(cacheDir(), name.replace(/[^A-Za-z0-9._-]+/g, '_'));
  rm(dest);
  mkdir(dest);
  quiet('npm', ['pack', name, '--ignore-scripts', '--silent', '--pack-destination', dest], `fetch ${name}`);
  const tarball = ls(dest).find((f) => f.endsWith('.tgz'));
  if (!tarball) throw new Error(`${name}: npm returned no package`);
  quiet('tar', ['-xzf', path.join(dest, tarball), '-C', dest], `unpack ${name}`);
  return { dir: path.join(dest, 'package'), source: `npm ${name}` };
}

/** Resolve what a person typed to { id, dir, source }. */
export async function resolveModule(name, opts = {}) {
  const local = opts.from || (isPath(name) ? name : null);
  if (local) {
    const dir = path.resolve(opts.cwd || process.cwd(), local);
    if (!isDir(dir)) throw new Error(`${local} is not a directory`);
    return { id: opts.from ? name : readManifest(dir)?.id || path.basename(dir), dir, source: `path ${dir}` };
  }
  if (PACKAGE.test(name)) return { id: name.split('/')[1], ...unpack(name) };
  // --directory, then the nearest `directory` in config.json, then what this package ships.
  const index = opts.directory || lookup('directory', opts.cwd)?.value;
  if (index) {
    const row = ((await readIndex(index)).modules || []).find((m) => m.id === name);
    if (row?.source) return { id: name, ...clone(row) };
    if (opts.directory) throw new Error(`no module "${name}" in ${index}`);
  }
  const bundled = path.join(MODULES_DIR, name);
  if (exists(path.join(bundled, 'station.json'))) return { id: name, dir: bundled, source: 'bundled' };
  const row = exists(DIRECTORY_INDEX) ? (readJson(DIRECTORY_INDEX).modules || []).find((m) => m.id === name) : null;
  if (row?.source) return { id: name, ...clone(row) };
  throw new Error(`no module "${name}" in the directory`);
}
