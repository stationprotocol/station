// identity in config.json: who commits in a place. Nearest scope wins; check compares it with .git/config.
import path from 'node:path';
import { exists, isDir, read } from './fs.js';
import { lookup } from './scope.js';

const FIELDS = ['name', 'email', 'signingKey', 'host'];
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function validateIdentity(id) {
  if (!id || typeof id !== 'object' || Array.isArray(id)) return ['identity is not an object of name and email'];
  const p = [];
  if (!id.name || typeof id.name !== 'string') p.push('identity.name is missing');
  if (!id.email) p.push('identity.email is missing');
  else if (!EMAIL.test(String(id.email))) p.push(`identity.email "${id.email}" is not an address`);
  for (const k of Object.keys(id)) if (!FIELDS.includes(k)) p.push(`identity.${k} is not a field; the fields are ${FIELDS.join(', ')}`);
  return p;
}

/** The [user] section of a git config file. */
export function gitUser(text) {
  const out = {};
  let inUser = false;
  for (const line of String(text).split('\n')) {
    const sec = /^\s*\[([^\]]+)\]/.exec(line);
    if (sec) { inUser = sec[1].trim().toLowerCase() === 'user'; continue; }
    const kv = inUser && /^\s*(name|email)\s*=\s*(.*?)\s*$/i.exec(line);
    if (kv) out[kv[1].toLowerCase()] = kv[2].replace(/^"(.*)"$/, '$1');
  }
  return out;
}

function gitConfigOf(root) {
  const dotgit = path.join(root, '.git');
  if (isDir(dotgit)) return path.join(dotgit, 'config');
  if (!exists(dotgit)) return null;
  const to = /^gitdir:\s*(.+)$/m.exec(read(dotgit))?.[1];
  return to ? path.join(path.resolve(root, to.trim()), 'config') : null;
}

/** A checkout against the nearest identity: { email, scope } when they agree, { problem } when not, null when there is nothing to compare. */
export function checkIdentity(root) {
  const id = lookup('identity', root);
  if (!id?.value?.email) return null;
  const cfg = gitConfigOf(root);
  if (!cfg || !exists(cfg)) return null;
  const user = gitUser(read(cfg));
  if (!user.email) return null;
  if (user.email.toLowerCase() !== String(id.value.email).toLowerCase()) return { problem: `.git/config commits as ${user.email}; the ${id.scope} identity is ${id.value.email}` };
  return { email: user.email, scope: id.scope };
}
