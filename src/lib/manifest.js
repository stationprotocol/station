// station.json: a module's manifest and a repository's (STATION §6 and §8).
import path from 'node:path';
import { exists, isDir, readJson } from './fs.js';
import { POLICY_FIELDS, validatePolicy } from './policy.js';

export const STANDARDS = ['MACHINE', 'WORK', 'DIRECTORY', 'DESIGN', 'CONTENT'];
/** What `check` runs when a manifest lists no standards (STATION §3). */
export const CORE_PAIR = ['DIRECTORY', 'WORK'];
export const KINDS = ['skill', 'agent', 'connector', 'plugin', 'asset'];
export const STATUS = ['active', 'stable', 'archived'];
export const SHAPES = ['small', 'monorepo'];
const REPO_FIELDS = ['id', 'name', 'purpose', 'version', 'status', 'level', 'standards', 'landing', 'shape', 'public', 'kept', 'schema', 'openapi'];

/** The kind is the word an id ends in; null when it is not one of the five. */
export function kindOf(id) {
  if (!String(id).includes('-')) return null;
  const word = String(id).split('-').pop();
  return KINDS.includes(word) ? word : null;
}

/** What an asset is, from the first `<what>:<name>` it provides: font, icons, colors, logo, brand, or system. */
export const assetTypeOf = (m) => (/^([a-z]+):/.exec((m?.provides || []).find((p) => /^[a-z]+:/.test(p)) || '') || [])[1] || null;

export const readManifest = (dir) => (exists(path.join(dir, 'station.json')) ? readJson(path.join(dir, 'station.json')) : null);

/** The public surface's directory: the one the manifest names, public/, or site/. Null when there is none. */
export function surfaceOf(root, m = readManifest(root)) {
  if (m?.public) return m.public;
  return ['public', 'site'].find((d) => isDir(path.join(root, d))) || null;
}

const SEMVER = /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?(\+[0-9A-Za-z.-]+)?$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const HTTPS = /^https:\/\/[^\s/]+\.[^\s]+$/;
const CREDENTIAL_NAME = /^[A-Z][A-Z0-9_]{0,63}$/;
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const isInside = (p) => typeof p === 'string' && p !== '' && !path.isAbsolute(p) && !p.split(/[\\/]/).includes('..');

const missing = (m, fields) => fields.filter((f) => m[f] === undefined || m[f] === '').map((f) => `missing field "${f}"`);
function shared(m) {
  const p = [];
  if (m.version && !SEMVER.test(m.version)) p.push(`version "${m.version}" is not semver`);
  if (m.status && !STATUS.includes(m.status)) p.push(`status "${m.status}" is not one of ${STATUS.join(', ')}`);
  return p;
}

export function validateModule(m, id) {
  if (!isObj(m)) return ['station.json is not an object'];
  const p = [...missing(m, ['name', 'purpose', 'version', 'status', 'standard', 'requires', 'provides']), ...shared(m)];
  if (m.id !== id) p.push(`id "${m.id}" does not match its directory ${id}`);
  const kind = kindOf(id);
  if (!kind) p.push(`"${id}" does not end in a kind: ${KINDS.join(', ')}`);
  if (m.standard !== undefined && !STANDARDS.includes(m.standard)) p.push(`standard "${m.standard}" is not one of ${STANDARDS.join(', ')}`);
  for (const f of ['requires', 'provides']) if (m[f] !== undefined && !Array.isArray(m[f])) p.push(`${f} is not a list`);
  if (kind === 'agent') {
    if (!Array.isArray(m.schedules) || !m.schedules.length) p.push('an agent declares its schedules');
    if (!m.output) p.push('an agent declares its output directory');
  } else if (m.schedules !== undefined) p.push('only an agent has schedules');
  if (kind === 'connector') {
    if (!m.server) p.push('a connector names its server');
    for (const f of ['permissions', 'hosts', 'credentials']) if (!Array.isArray(m[f])) p.push(`a connector lists its ${f}; an empty list is an answer`);
    // A connector names the credentials it needs and never holds one (STATION §2.5).
    if (Array.isArray(m.credentials) && m.credentials.some((c) => !CREDENTIAL_NAME.test(String(c)))) p.push('credentials holds names such as CALENDAR_TOKEN, never values');
  }
  if (m.files !== undefined && (!Array.isArray(m.files) || m.files.some((f) => !isInside(f?.path)))) p.push('files is a list of { path, url? }, with paths inside the module');
  return p;
}

export function validateRepo(m) {
  if (!isObj(m)) return ['station.json is not an object'];
  const p = [...missing(m, ['id', 'name', 'purpose', 'version', 'status']), ...shared(m)];
  if (m.id && !SLUG.test(m.id)) p.push(`id "${m.id}" is not lowercase kebab-case`);
  if (m.level !== undefined && ![1, 2].includes(m.level)) p.push(`level is 1 or 2, not ${JSON.stringify(m.level)}`);
  if (m.standards !== undefined) {
    if (!Array.isArray(m.standards)) p.push('standards is not a list');
    else for (const s of m.standards) if (!STANDARDS.includes(s)) p.push(`standard "${s}" is not one of ${STANDARDS.join(', ')}`);
  }
  if (m.landing !== undefined && !HTTPS.test(String(m.landing))) p.push(`landing is not an https address: ${m.landing}`);
  if (m.shape !== undefined && !SHAPES.includes(m.shape)) p.push(`shape "${m.shape}" is not one of ${SHAPES.join(', ')}`);
  for (const f of ['public', 'schema', 'openapi']) if (m[f] !== undefined && !isInside(m[f])) p.push(`${f} is not a path inside the repository: ${m[f]}`);
  if (m.kept !== undefined && (!Array.isArray(m.kept) || m.kept.some((k) => !isInside(k)))) p.push('kept is not a list of paths inside the repository');
  return [...p, ...validatePolicy(m)];
}

/** Fields no text defines: not the protocol's, not a documented policy's, and not marked `x-`. */
export const unknownFields = (m) => Object.keys(m).filter((k) => !REPO_FIELDS.includes(k) && !POLICY_FIELDS.includes(k) && !k.startsWith('x-') && k !== '$schema');
