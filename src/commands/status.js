// station status [--publish]
import os from 'node:os';
import path from 'node:path';
import { chain, folderOf, readConfig, projectsOf, teamRoot, machineRoot, modulesAt } from '../lib/scope.js';
import { kindOf, readManifest } from '../lib/manifest.js';
import { exists, readJson, lsDirs, isDir, writeJson, read } from '../lib/fs.js';
import { isWeb, secure } from '../lib/address.js';
import { calendarIntervals } from '../lib/schedule.js';
import { machineMap } from './where.js';

/** Last run per routine, read from .station/runs/<agent>.json written by whatever scheduler runs the agent. */
function lastRuns(root, agentId) {
  const p = path.join(folderOf(root), 'runs', `${agentId}.json`);
  return exists(p) ? readJson(p) : {};
}

function describe(s) {
  return modulesAt(s.root).map((id) => {
    const m = readManifest(path.join(folderOf(s.root), 'modules', id)) || { id };
    const row = { id, kind: kindOf(id), version: m.version ?? null, standard: m.standard ?? null, status: m.status ?? null, scope: s.scope };
    if (row.kind === 'agent') {
      const runs = lastRuns(s.root, id);
      row.routines = (m.schedules || []).map((r) => ({ ...r, lastRun: runs[r.name] || null }));
    }
    return row;
  });
}

function jobsAt(root) {
  const dir = path.join(folderOf(root), 'jobs');
  return lsDirs(dir).map((d) => {
    const session = path.join(dir, d, 'SESSION.md');
    const m = exists(session) ? /^Status:\s*(PLANNED|ACTIVE|BLOCKED|DONE|ARCHIVED)/m.exec(read(session)) : null;
    return { id: d, status: m ? m[1] : null };
  });
}

export function collect(from = process.cwd()) {
  const scopes = chain(from);
  const out = { host: os.hostname(), at: new Date().toISOString(), scopes: [] };
  for (const s of scopes) {
    const row = { scope: s.scope, root: s.root, modules: describe(s) };
    if (s.scope === 'project') { row.jobs = jobsAt(s.root); const m = readManifest(s.root); if (m) row.version = m.version; }
    if (s.scope === 'machine') row.projects = projectsOf(s.root, machineMap(s.root)).map((p) => ({ path: p, version: readManifest(p)?.version ?? null }));
    out.scopes.push(row);
  }
  return out;
}

async function publish(status, from) {
  const machine = machineRoot(from);
  const team = teamRoot(machine);
  const cfg = team ? readConfig(team) : null;
  const target = cfg?.publish || (team ? path.join(team, 'machines') : null);
  if (!target) throw new Error('no team to publish to: set `team` in the machine config and `publish` in the team config');
  if (isWeb(target)) {
    secure(target, 'publish'); // before the key is read
    const headers = { 'content-type': 'application/json' };
    const key = process.env.STATION_KEY; // read from the environment only: no secret sits in the tree
    if (key) headers.authorization = `Bearer ${key}`;
    const res = await fetch(target, { method: 'POST', headers, body: JSON.stringify(status) });
    if (!res.ok) throw new Error(`publish to ${target}: ${res.status}`);
    return target;
  }
  const file = path.join(target, `${status.host}.json`);
  writeJson(file, status);
  return file;
}

/** Every agent routine across the scopes, with the command a scheduler runs. */
export function routines(s) {
  const out = [];
  for (const sc of s.scopes) for (const m of sc.modules) for (const r of m.routines || []) {
    out.push({ scope: sc.scope, root: sc.root, agent: m.id, routine: r.name, cadence: r.cadence, cron: r.cron || null, lastRun: r.lastRun || null,
      command: `cd ${JSON.stringify(sc.root)} && station run @${m.id.replace(/-agent$/, '')} ${r.name}` });
  }
  return out;
}

/** One <dict> per time, in an <array> when there is more than one. */
function calendar(cron) {
  const dicts = calendarIntervals(cron).map((t) => `<dict>${Object.entries(t).map(([k, v]) => `<key>${k}</key><integer>${v}</integer>`).join('')}</dict>`);
  return dicts.length === 1 ? dicts[0] : `<array>\n    ${dicts.join('\n    ')}\n  </array>`;
}

const ADAPTERS = {
  cron: (rs) => ['# station routines — paste into crontab -e', ...rs.filter((r) => r.cron).map((r) => `${r.cron} ${r.command} >> ${r.root}/.station/runs/${r.agent}.log 2>&1`),
    ...rs.filter((r) => !r.cron).map((r) => `# ${r.agent} ${r.routine}: ${r.cadence} — no cron; run by hand or on an event`)].join('\n'),
  launchd: (rs) => rs.filter((r) => r.cron).map((r) => { let when; try { when = calendar(r.cron); } catch (e) { return `<!-- ${r.agent} ${r.routine}: no plist; ${e.message} -->`; } return `<!-- ~/Library/LaunchAgents/center.station.${r.agent}.${r.routine}.plist -->
<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
  <key>Label</key><string>center.station.${r.agent}.${r.routine}</string>
  <key>ProgramArguments</key><array><string>/bin/sh</string><string>-c</string><string>${r.command.replace(/&/g, '&amp;')}</string></array>
  <key>StartCalendarInterval</key>${when}
</dict></plist>`; }).join('\n'),
  github: (rs) => ['name: station routines', 'on:', '  schedule:', ...rs.filter((r) => r.cron).map((r) => `    - cron: '${r.cron}'  # ${r.agent} ${r.routine}`), '  workflow_dispatch:', 'jobs:', '  run:', '    runs-on: ubuntu-latest', '    steps:', '      - uses: actions/checkout@v4', '      - uses: actions/setup-node@v4', '        with: { node-version: 20 }', ...rs.filter((r) => r.cron).map((r) => `      - run: npx @stationprotocol/station run @${r.agent.replace(/-agent$/, '')} ${r.routine}\n        if: github.event.schedule == '${r.cron}' || github.event_name == 'workflow_dispatch'`)].join('\n'),
};

export default async function status(opts) {
  const s = collect(opts.cwd);
  const adapter = ['cron', 'launchd', 'github'].find((a) => opts[a]);
  if (adapter) { const rs = routines(s); const text = ADAPTERS[adapter](rs); return { ok: true, adapter, routines: rs, text, lines: [text] }; }
  if (opts.publish) s.published = await publish(s, opts.cwd);
  const lines = [];
  for (const sc of s.scopes) {
    lines.push(`${sc.scope}  ${sc.root}${sc.version ? '  v' + sc.version : ''}`);
    for (const m of sc.modules) {
      lines.push(`  ${m.id}${m.status ? '  ' + m.status : ''}`);
      for (const r of m.routines || []) lines.push(`    ${r.name}  ${r.cadence}  last: ${r.lastRun || 'never'}`);
    }
    for (const j of sc.jobs || []) lines.push(`  job ${j.id}  ${j.status || '?'}`);
    for (const p of sc.projects || []) lines.push(`  project ${p.path}${p.version ? '  v' + p.version : ''}`);
  }
  if (!lines.length) lines.push('no .station/ reachable from here');
  if (s.published) lines.push(`published to ${s.published}`);
  return { ...s, ok: true, lines };
}
