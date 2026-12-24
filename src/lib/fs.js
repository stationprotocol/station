// Small synchronous file helpers. Every path is absolute or relative to the process.
import fs from 'node:fs';
import path from 'node:path';

const SKIP = new Set(['node_modules', '.git']);

export const exists = (p) => fs.existsSync(p);
export const isDir = (p) => { try { return fs.statSync(p).isDirectory(); } catch { return false; } };
export const read = (p) => fs.readFileSync(p, 'utf8');
export const readJson = (p) => JSON.parse(read(p));
export const mkdir = (p) => fs.mkdirSync(p, { recursive: true });
export const rm = (p) => fs.rmSync(p, { recursive: true, force: true });
export const cp = (from, to) => { mkdir(path.dirname(to)); fs.cpSync(from, to, { recursive: true }); };

export function write(p, data) {
  mkdir(path.dirname(p));
  fs.writeFileSync(p, data);
}
export const writeJson = (p, data) => write(p, JSON.stringify(data, null, 2) + '\n');

/** Write only when nothing is there. Returns whether it wrote. */
export function writeIfAbsent(p, data) {
  if (exists(p)) return false;
  write(p, data);
  return true;
}

/** Entry names in a directory, sorted; none when it is missing. */
export const ls = (dir) => { try { return fs.readdirSync(dir).sort(); } catch { return []; } };
export const lsDirs = (dir) => ls(dir).filter((e) => isDir(path.join(dir, e)));

/** Every file under a directory, as paths relative to it, sorted. node_modules and .git are not entered. */
export function walk(dir, rel = '') {
  const out = [];
  for (const e of ls(path.join(dir, rel))) {
    if (SKIP.has(e)) continue;
    const r = rel ? path.join(rel, e) : e;
    const st = fs.lstatSync(path.join(dir, r));
    if (st.isDirectory()) out.push(...walk(dir, r));
    else if (st.isFile()) out.push(r);
  }
  return out;
}
