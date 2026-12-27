import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tmpMachine, station } from './helpers.js';
import { calendarIntervals } from '../src/lib/schedule.js';
import { secure } from '../src/lib/address.js';

const PKG = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('a cron line becomes every launchd time it names', () => {
  assert.deepEqual(calendarIntervals('0 */4 * * *'), [0, 4, 8, 12, 16, 20].map((Hour) => ({ Minute: 0, Hour })));
  assert.deepEqual(calendarIntervals('0 8 * * 1'), [{ Minute: 0, Hour: 8, Weekday: 1 }]);
  assert.deepEqual(calendarIntervals('* * * * *'), [{}]);
  assert.deepEqual(calendarIntervals('5 9-17/4 * jan 5-7').map((t) => [t.Hour, t.Month, t.Weekday]), [9, 13, 17].flatMap((h) => [0, 5, 6].map((d) => [h, 1, d])));
  // Cron runs on the 1st and on every Monday.
  assert.deepEqual(calendarIntervals('0 0 1 * mon'), [{ Minute: 0, Hour: 0, Day: 1 }, { Minute: 0, Hour: 0, Weekday: 1 }]);
  for (const bad of ['0 8 * *', '61 * * * *', '0 */0 * * *', '0 9-5 * * *', '0 x * * *', '0 0 */2 * 1']) assert.throws(() => calendarIntervals(bad), /cron/);
});

test('status --launchd keeps a four-hour and a weekly schedule', async () => {
  const m = tmpMachine();
  await station(['init', '--scope', 'machine', '--cwd', m.root]);
  for (const a of ['news-agent', 'machine-agent']) await station(['add', a, '--cwd', m.root]);
  const { text } = (await station(['status', '--launchd', '--cwd', m.root])).result;
  const plist = (name) => text.split('<!-- ').find((p) => p.includes(`${name}.plist`));
  assert.deepEqual([...plist('monitor').matchAll(/<key>Hour<\/key><integer>(\d+)/g)].map((x) => Number(x[1])), [0, 4, 8, 12, 16, 20]);
  assert.match(plist('walk'), /<key>Hour<\/key><integer>8<\/integer><key>Weekday<\/key><integer>1<\/integer>/);
  m.cleanup();
});

test('plain http is refused off this machine, before anything is sent', async () => {
  for (const a of ['https://example.org/x', 'http://localhost:1/x', 'http://127.0.0.1/x', 'http://[::1]/x']) assert.equal(secure(a, 'publish'), a);
  for (const a of ['http://example.org/x', 'HTTP://example.org/x', 'http://localhost.example.org/x']) assert.throws(() => secure(a, 'publish'), /not an https address/);
  const m = tmpMachine(), team = path.join(m.dir, 'team');
  fs.mkdirSync(team);
  await station(['init', '--scope', 'machine', '--cwd', m.root]);
  await station(['init', '--scope', 'team', '--cwd', team]);
  const set = (root, v) => { const p = path.join(root, '.station', 'config.json'); fs.writeFileSync(p, JSON.stringify({ ...JSON.parse(fs.readFileSync(p)), ...v })); };
  set(m.root, { team });
  const realFetch = globalThis.fetch;
  let sent = 0;
  globalThis.fetch = () => { sent++; throw new Error('sent'); };
  process.env.STATION_KEY = 'k';
  try {
    set(team, { publish: 'http://example.org/status' });
    const r = await station(['status', '--publish', '--cwd', m.root]);
    assert.equal(r.code, 1); assert.match(r.result.error, /publish http:\/\/example\.org\/status is not an https address/);
    const d = await station(['add', 'hello-skill', '--directory', 'http://example.org/index.json', '--cwd', m.root]);
    assert.equal(d.code, 1); assert.match(d.result.error, /directory .* is not an https address/);
    assert.equal(sent, 0);
    globalThis.fetch = realFetch;
    let auth;
    const srv = http.createServer((q, s) => { auth = q.headers.authorization; q.resume(); s.end('{}'); });
    await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
    set(team, { publish: `http://127.0.0.1:${srv.address().port}/` });
    assert.equal((await station(['status', '--publish', '--cwd', m.root])).code, 0);
    srv.close();
    assert.equal(auth, 'Bearer k');
  } finally { globalThis.fetch = realFetch; delete process.env.STATION_KEY; m.cleanup(); }
});

test('a scaffold names no command it lacks, needs only a LICENSE to be green, and warns until it is tagged', async () => {
  const m = tmpMachine(), proj = path.join(m.dir, 'p');
  fs.mkdirSync(proj);
  await station(['init', '--plugin', 'project', '--cwd', proj]);
  for (const f of ['README.md', 'AGENTS.md', 'docs/guides/start.md']) assert.doesNotMatch(fs.readFileSync(path.join(proj, f), 'utf8'), /npm (install|test)/, f);
  assert.deepEqual((await station(['check', '--cwd', proj])).result.failures.map((f) => f.msg), ['LICENSE missing (Level 2): choose one and add it; no command writes it']);
  fs.writeFileSync(path.join(proj, 'LICENSE'), 'MIT\n');
  const git = (...a) => execFileSync('git', ['-C', proj, '-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { stdio: 'pipe' });
  const untagged = async () => { const { result } = await station(['check', '--cwd', proj]); assert.equal(result.ok, true); return result.warnings.some((w) => /not tagged yet/.test(w.msg)); };
  git('init', '-q'); git('add', '.'); git('commit', '-qm', 'x');
  assert.equal(await untagged(), true);
  git('tag', 'v0.1.0');
  assert.equal(await untagged(), false);
  m.cleanup();
});

test('a badge written by another version of Station stays green; a missing or stale one does not', async () => {
  const m = tmpMachine(), proj = path.join(m.dir, 'p'), at = (f) => path.join(proj, 'docs', 'badges', f);
  fs.mkdirSync(proj);
  await station(['init', '--plugin', 'project', '--cwd', proj]);
  fs.writeFileSync(path.join(proj, 'LICENSE'), 'MIT\n');
  await station(['check', '--badges', '--cwd', proj]);
  fs.writeFileSync(at('verified.svg'), fs.readFileSync(at('verified.svg'), 'utf8').replace(/station \d+\.\d+\.\d+/g, 'station 0.9.0'));
  assert.equal((await station(['check', '--cwd', proj])).result.ok, true);
  fs.rmSync(at('verified.svg')); fs.appendFileSync(at('version.svg'), ' ');
  assert.deepEqual((await station(['check', '--cwd', proj])).result.failures.map((f) => f.area), ['badges', 'badges']);
  m.cleanup();
});

test('the npm package holds every file its README and guides link to', () => {
  const out = execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: PKG, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], shell: process.platform === 'win32' });
  const packed = Object.values(JSON.parse(out))[0].files.map((f) => f.path);
  for (const file of packed.filter((f) => f === 'README.md' || /^docs\/.*\.md$/.test(f))) {
    for (const [, link] of fs.readFileSync(path.join(PKG, file), 'utf8').matchAll(/\]\((?!https?:|#)([^)#\s]+)/g)) {
      const to = path.posix.join(path.posix.dirname(file), link);
      assert.ok(packed.some((f) => f === to || f.startsWith(to.endsWith('/') ? to : `${to}/`)), `${file} links to ${link}, which is not packed`);
    }
  }
});
