// WORK, the parts a program can hold a project to: STATUS.md, jobs, and decisions.
import path from 'node:path';
import { exists, ls, lsDirs, read } from './fs.js';
import { headings } from './content.js';

export const JOB_STATUS = ['PLANNED', 'ACTIVE', 'BLOCKED', 'DONE', 'ARCHIVED'];
export const SESSION_HEADINGS = ['Objective', 'Completed', 'Active', 'Blockers', 'Decisions', 'Files changed', 'Verification', 'Next actions'];

/** An owner that is an agent: `@work`, `news-agent`, or the word itself. */
export const isAgent = (owner) => /^@|(^|[\s-])agent$/i.test(String(owner ?? '').trim());

function checkJob(dir, fail) {
  const id = path.basename(dir);
  if (!/^\d{3}-[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) fail('job', `${id}: name is not NNN-slug`);
  const session = path.join(dir, 'SESSION.md');
  if (!exists(session)) { fail('job', `${id}: no SESSION.md`); return; }
  const text = read(session), h = headings(text, 2);
  if (h.join('|') !== SESSION_HEADINGS.join('|')) fail('job', `${id}: headings are [${h.join(', ')}]; expected the eight in WORK §4`);
  if (!new RegExp(`^Status:\\s*(${JOB_STATUS.join('|')})\\s*$`, 'm').test(text)) fail('job', `${id}: Status line is not one of ${JOB_STATUS.join(', ')}`);
  const owner = /^Owner:[ \t]*(.*)$/m.exec(text)?.[1].trim();
  if (!owner) fail('job', `${id}: no Owner line (WORK §3)`);
  else if (isAgent(owner)) fail('job', `${id}: owner "${owner}" is an agent; a person or a team owns a job (WORK §2)`);
}

export function checkWork(root, folder, version, fail, ok) {
  const status = path.join(folder, 'STATUS.md');
  if (!exists(status)) fail('work', '.station/STATUS.md missing (WORK §1)');
  else if (version) {
    const said = /^\|\s*Version\s*\|\s*([^|]+?)\s*\|/mi.exec(read(status))?.[1];
    if (said && said !== version) fail('work', `.station/STATUS.md says version ${said}; station.json says ${version}`);
  }
  const jobs = lsDirs(path.join(folder, 'jobs'));
  for (const j of jobs) checkJob(path.join(folder, 'jobs', j), fail);
  for (const f of ls(path.join(root, 'docs', 'decisions'))) if (f.endsWith('.md') && f !== 'README.md' && !/^\d{4}-[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(f)) fail('work', `docs/decisions/${f}: name is not NNNN-slug.md (WORK §6)`);
  ok('work', `status and ${jobs.length} job${jobs.length === 1 ? '' : 's'}`);
}
