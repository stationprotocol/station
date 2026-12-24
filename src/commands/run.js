// station run @<agent> <routine> [--no-record]: prints what a run loads (BRIEF, RULES, the routine, the skills the brief names) and records the run time.
import path from 'node:path';
import { resolve } from './where.js';
import { chain, folderOf } from '../lib/scope.js';
import { exists, read, readJson, writeJson, ls, isDir } from '../lib/fs.js';

export default function run(opts) {
  const [, agent, routine] = opts._;
  if (!agent || !routine) throw new Error('usage: station run @<agent> <routine>');
  const r = resolve(agent.startsWith('@') ? agent : `@${agent}`, opts.cwd);
  if (!r) throw new Error(`no agent ${agent} is installed here`);
  const routineFile = path.join(r.path, 'routines', `${routine}.md`);
  if (!exists(routineFile)) throw new Error(`${agent} has no routine "${routine}"; it has: ${ls(path.join(r.path, 'routines')).map((f) => f.replace(/\.md$/, '')).join(', ')}`);
  const brief = read(path.join(r.path, 'BRIEF.md'));
  const parts = [{ name: 'BRIEF.md', text: brief }, { name: 'RULES.md', text: read(path.join(r.path, 'RULES.md')) }, { name: `routines/${routine}.md`, text: read(routineFile) }];
  for (const m of [...brief.matchAll(/`([a-z0-9-]+-skill)\/SKILL\.md`/g)].map((x) => x[1])) {
    const found = chain(opts.cwd).map((s) => path.join(folderOf(s.root), 'modules', m, 'SKILL.md')).find(exists);
    parts.push({ name: `${m}/SKILL.md`, text: found ? read(found) : `(not installed: station add ${m})` });
  }
  const tplDir = path.join(r.path, 'templates');
  if (isDir(tplDir)) for (const t of ls(tplDir)) parts.push({ name: `templates/${t}`, text: read(path.join(tplDir, t)) });
  const scopeRoot = chain(opts.cwd).find((s) => s.scope === r.scope)?.root;
  if (opts.record !== false && scopeRoot) {
    const id = path.basename(r.path);
    const p = path.join(folderOf(scopeRoot), 'runs', `${id}.json`);
    const runs = exists(p) ? readJson(p) : {};
    runs[routine] = new Date().toISOString();
    writeJson(p, runs);
  }
  return { ok: true, agent: path.basename(r.path), routine, parts, lines: parts.map((p) => `<!-- ${p.name} -->\n${p.text}`) };
}
