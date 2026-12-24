import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { VERBS } from '../src/cli.js';
import { tmpMachine, station } from './helpers.js';
import { PKG } from '../src/lib/paths.js';

// STATION_ROOT is read at import time by scope.js, so each test re-imports through a fresh cwd flag instead.

test('init at the machine root lays out the zones and a machine folder', async () => {
  const m = tmpMachine();
  const { result } = await station(['init', '--scope', 'machine', '--cwd', m.root]);
  assert.equal(result.scope, 'machine');
  for (const p of ['Projects', 'Concepts', 'Assets', 'Library', 'Inbox', 'Archive', '.station/map.json']) assert.ok(fs.existsSync(path.join(m.root, p)), p);
  m.cleanup();
});

test('init --plugin project writes the Level 2 layout and only files that do not exist', async () => {
  const m = tmpMachine();
  const proj = path.join(m.dir, 'acme');
  fs.mkdirSync(proj);
  fs.writeFileSync(path.join(proj, 'ROADMAP.md'), '# Mine\n\nKept.\n');
  const { result } = await station(['init', '--plugin', 'project', '--cwd', proj]);
  assert.equal(result.scope, 'project');
  assert.ok(fs.existsSync(path.join(proj, 'public', 'index.html')));
  assert.ok(fs.existsSync(path.join(proj, 'public', 'design', 'tokens.css')));
  assert.equal(fs.readFileSync(path.join(proj, 'ROADMAP.md'), 'utf8'), '# Mine\n\nKept.\n');
  const readme = fs.readFileSync(path.join(proj, 'README.md'), 'utf8');
  assert.match(readme, /^# acme/);
  assert.ok(!readme.includes('{{'));
  m.cleanup();
});

test('add installs a plugin and what it requires; remove takes one away', async () => {
  const m = tmpMachine();
  const proj = path.join(m.dir, 'acme');
  fs.mkdirSync(proj);
  await station(['init', '--cwd', proj]);
  const { result } = await station(['add', 'project-plugin', '--cwd', proj]);
  assert.deepEqual(result.installed, ['project-plugin', 'work-skill', 'content-skill', 'design-skill', 'work-agent', 'site-agent', 'neue-asset']);
  assert.ok(fs.existsSync(path.join(proj, '.station', 'modules', 'neue-asset', 'system.json')));
  assert.ok(fs.existsSync(path.join(proj, '.station', 'modules', 'work-agent', 'BRIEF.md')));
  const r2 = await station(['remove', 'work-skill', '--cwd', proj]);
  assert.equal(r2.result.ok, true);
  assert.ok(!fs.existsSync(path.join(proj, '.station', 'modules', 'work-skill')));
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(proj, '.station', 'config.json'))), { scope: 'project', standard: 'station@1.0.0' });
  assert.equal((await station(['remove', '../../x-skill', '--cwd', proj])).code, 1);
  m.cleanup();
});

test('add rejects an id without a kind and a module not in the directory', async () => {
  const m = tmpMachine();
  await station(['init', '--cwd', m.root, '--scope', 'machine']);
  assert.equal((await station(['add', 'nothing', '--cwd', m.root])).code, 1);
  assert.equal((await station(['add', 'ghost-skill', '--cwd', m.root])).code, 1);
  m.cleanup();
});

test('check is green on this repository', async () => {
  const { result } = await station(['check', '--cwd', PKG]);
  assert.deepEqual(result.failures, []);
  assert.equal(result.ok, true);
});

test('check fails a README with the wrong sections and a job with the wrong headings', async () => {
  const m = tmpMachine();
  const proj = path.join(m.dir, 'acme');
  fs.mkdirSync(proj);
  await station(['init', '--plugin', 'project', '--cwd', proj]);
  fs.writeFileSync(path.join(proj, 'LICENSE'), 'MIT\n');
  assert.equal((await station(['check', '--cwd', proj])).result.ok, true);
  fs.appendFileSync(path.join(proj, 'README.md'), '\n## Notes\n\nExtra.\n');
  fs.mkdirSync(path.join(proj, '.station', 'jobs', '001-x'));
  fs.writeFileSync(path.join(proj, '.station', 'jobs', '001-x', 'SESSION.md'), '# Job\n\nStatus: MAYBE\n\n## Objective\n');
  const { result } = await station(['check', '--cwd', proj]);
  assert.equal(result.ok, false);
  const areas = result.failures.map((f) => f.area);
  assert.ok(areas.includes('readme'));
  assert.ok(areas.includes('job'));
  assert.ok(areas.includes('content'));
  m.cleanup();
});

test('where resolves places through map.json and agents through installed modules', async () => {
  const m = tmpMachine();
  await station(['init', '--scope', 'machine', '--cwd', m.root]);
  const map = path.join(m.root, '.station', 'map.json');
  const j = JSON.parse(fs.readFileSync(map)); j.fonts = 'Library/type'; fs.writeFileSync(map, JSON.stringify(j));
  assert.equal((await station(['where', 'fonts', '--cwd', m.root])).result.path, path.join(m.root, 'Library', 'type'));
  await station(['add', 'news-agent', '--cwd', m.root]);
  assert.equal((await station(['where', '@news', '--cwd', m.root])).result.path, path.join(m.root, '.station', 'modules', 'news-agent'));
  assert.equal((await station(['where', 'nope', '--cwd', m.root])).code, 1);
  m.cleanup();
});

test('status derives projects from Projects/ and shows routines', async () => {
  const m = tmpMachine();
  await station(['init', '--scope', 'machine', '--cwd', m.root]);
  await station(['add', 'machine-agent', '--cwd', m.root]);
  const proj = path.join(m.root, 'Projects', 'acme');
  fs.mkdirSync(proj, { recursive: true });
  await station(['init', '--plugin', 'project', '--cwd', proj]);
  fs.mkdirSync(path.join(m.root, '.station', 'runs'));
  fs.writeFileSync(path.join(m.root, '.station', 'runs', 'machine-agent.json'), '{"walk":"2026-09-07T08:00:00Z"}');
  const { result } = await station(['status', '--cwd', proj]);
  const machine = result.scopes.find((s) => s.scope === 'machine');
  assert.equal(machine.projects.length, 1);
  assert.equal(machine.modules[0].routines[0].lastRun, '2026-09-07T08:00:00Z');
  m.cleanup();
});

test('--version prints the package version, with or without a verb', async () => {
  const { readFileSync } = await import('node:fs');
  const want = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
  for (const argv of [['--version'], ['check', '--version']]) {
    let out = '';
    const code = await (await import('../src/cli.js')).run(argv, (s) => { out += s; });
    assert.equal(code, 0);
    assert.equal(out.trim(), want);
  }
});

test('MCP initialize reports the package version', async () => {
  const { readFileSync } = await import('node:fs');
  const { spawnSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  const want = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
  const r = spawnSync('node', [fileURLToPath(new URL('../src/mcp/server.js', import.meta.url))], { input: '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}\n', encoding: 'utf8' });
  assert.equal(JSON.parse(r.stdout).result.serverInfo.version, want);
});

test('check warns when there is a folder but no station.json', async () => {
  const { mkdtempSync } = await import('node:fs');
  const dir = mkdtempSync(path.join(os.tmpdir(), 'station-nomanifest-'));
  await VERBS.init({ _: ['init'], cwd: dir, scope: 'project' });
  const r = await VERBS.check({ _: ['check'], cwd: dir });
  assert.equal(r.ok, true);
  assert.ok(r.warnings.some((w) => w.area === 'repository'));
});

test('add --to puts a skill where a harness loads it, with no .station/ folder', async () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'station-home-'));
  const r = await VERBS.add({ _: ['add', 'station-skill'], to: 'hermes', home, cwd: home });
  const skill = path.join(home, '.hermes', 'skills', 'station-skill', 'SKILL.md');
  assert.equal(r.path, path.dirname(skill));
  assert.match(fs.readFileSync(skill, 'utf8'), /^---\nname: station-skill\ndescription: \S/);
  await assert.rejects(VERBS.add({ _: ['add', 'project-plugin'], to: 'hermes', home }), /installs skills/);
  await assert.rejects(VERBS.add({ _: ['add', 'station-skill'], to: 'nowhere', home }), /unknown harness/);
});

test('every skill Station publishes carries the frontmatter a harness reads', () => {
  for (const id of fs.readdirSync(path.join(PKG, 'modules')).filter((d) => d.endsWith('-skill'))) {
    const fm = /^---\n([\s\S]*?)\n---\n/.exec(fs.readFileSync(path.join(PKG, 'modules', id, 'SKILL.md'), 'utf8'));
    assert.ok(fm, `${id} has frontmatter`);
    assert.match(fm[1], new RegExp(`^name: ${id}$`, 'm'));
    assert.match(fm[1], /^description: \S/m);
  }
});

test('MCP initialize answers in the client protocol version when it is supported', async () => {
  const { spawnSync } = await import('node:child_process');
  const ask = (v) => JSON.parse(spawnSync('node', [path.join(PKG, 'src/mcp/server.js')], { input: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: v } }) + '\n', encoding: 'utf8' }).stdout).result.protocolVersion;
  assert.equal(ask('2025-03-26'), '2025-03-26');
  assert.equal(ask('1999-01-01'), '2025-06-18');
});

test('the index is the same on every build', async () => {
  const { buildIndex } = await import('../directory/build.js');
  assert.equal(JSON.stringify(buildIndex()), JSON.stringify(buildIndex()));
  assert.equal(buildIndex().generated, undefined);
});

test('init --workspace writes one declaration and six zones, and check holds it to the standards it lists', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'station-ws-'));
  const made = await VERBS.init({ _: ['init'], workspace: true, cwd: root, owner: 'Ada', name: 'Ada' });
  assert.deepEqual(made.created, ['STATION.md', 'Inbox/', 'Projects/', 'Library/', 'Memory/', 'Archive/', 'Local/']);
  assert.equal(fs.existsSync(path.join(root, '.station')), false);
  const check = () => VERBS.check({ _: ['check'], cwd: root });
  assert.deepEqual((await check()).failures, []);

  fs.mkdirSync(path.join(root, 'misc'));                                   // a seventh folder at the root
  fs.mkdirSync(path.join(root, 'Projects', 'site'));                       // a unit with no README
  fs.mkdirSync(path.join(root, 'Archive', '2025', 'old'), { recursive: true }); // closed with no record
  fs.writeFileSync(path.join(root, 'Projects', '.env'), 'TOKEN=x');        // a secret in the tree
  fs.writeFileSync(path.join(root, 'Inbox', '2020-01-01-scan.pdf'), '');   // left for years
  let r = await check();
  const said = r.failures.map((f) => f.msg).join('\n');
  assert.match(said, /no other folder sits at the root.*misc\//);
  assert.match(said, /Projects\/site: no README/);
  assert.match(said, /Archive\/2025\/old: no ARCHIVED\.md/);
  assert.match(said, /no secrets in the tree/);
  assert.ok(r.warnings.some((w) => /more than 30 days/.test(w.msg)));

  fs.writeFileSync(path.join(root, 'Archive', '2025', 'old', 'ARCHIVED.md'), '---\nclosed: 2025-03-01\nby: Ada\nfrom: Projects/old\nreason: shipped\n---\n');
  fs.rmSync(path.join(root, 'misc'), { recursive: true }); fs.rmSync(path.join(root, 'Projects', '.env'));
  fs.writeFileSync(path.join(root, 'Projects', 'site', 'README.md'), '# Site\n');
  assert.deepEqual((await check()).failures, []);

  await assert.rejects(async () => VERBS.init({ _: ['init'], workspace: true, cwd: fs.mkdtempSync(path.join(os.tmpdir(), 'station-ws-')), owner: '@work' }), /never an agent/);
  fs.writeFileSync(path.join(root, 'STATION.md'), fs.readFileSync(path.join(root, 'STATION.md'), 'utf8').replace('owner: Ada', 'owner:'));
  assert.ok((await check()).failures.some((f) => /no "owner"/.test(f.msg)));
});

/** A repository with nothing but a manifest and a README. */
function bare(manifest = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'station-bare-'));
  const m = { id: 'outside', name: 'Outside', purpose: 'A project of its own.', version: '0.1.0', status: 'active', ...manifest };
  fs.writeFileSync(path.join(root, 'station.json'), JSON.stringify(m));
  fs.writeFileSync(path.join(root, 'README.md'), '# Outside\n\nA project of its own.\n\n## Why this exists\n\nx\n');
  return { root, m, set: (o) => fs.writeFileSync(path.join(root, 'station.json'), JSON.stringify({ ...m, ...o })), check: (o = {}) => VERBS.check({ _: ['check'], cwd: root, ...o }) };
}

test('Level 1 is a manifest and a README; Level 2 is declared in the manifest or asked for', async () => {
  const b = bare();
  let r = await b.check();
  assert.equal(r.level, 1); assert.deepEqual(r.failures, []); // its own README sections are its own business
  assert.deepEqual(r.standards, ['DIRECTORY', 'WORK']);
  r = await b.check({ level: 2 });
  assert.equal(r.level, 2); assert.equal(r.ok, false);
  b.set({ level: 2 });
  assert.equal((await b.check()).level, 2);
  assert.equal((await b.check({ level: '1' })).ok, true);
  b.set({ level: 3 });
  assert.ok((await b.check()).failures.some((f) => /level is 1 or 2/.test(f.msg)));
  fs.writeFileSync(path.join(b.root, 'README.md'), '# Outside\n\n## Start\n\nx\n');
  assert.ok((await b.check()).failures.some((f) => /no one-line summary/.test(f.msg)));
});

test('check runs the standards the manifest lists and no others', async () => {
  const b = bare({ standards: ['WORK'] });
  fs.mkdirSync(path.join(b.root, 'docs')); fs.writeFileSync(path.join(b.root, 'docs', 'a.md'), '# A\n\n## Overview\n');
  assert.deepEqual((await b.check()).failures, []);
  b.set({ standards: ['CONTENT'] });
  assert.ok((await b.check()).failures.some((f) => f.area === 'content'));
  b.set({ standards: ['NOPE'] });
  assert.ok((await b.check()).failures.some((f) => /standard "NOPE"/.test(f.msg)));
});

test('a manifest field no text defines is warned; an x- field is not', async () => {
  const b = bare({ mood: 'fine', 'x-acme': 1 });
  const r = await b.check();
  assert.equal(r.ok, true);
  assert.match(r.warnings.map((w) => w.msg).join(), /no text defines mood;/);
});

test('a Station-ready thing runs without Station: a runtime dependency on the command fails', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'station-dep-'));
  fs.writeFileSync(path.join(root, 'station.json'), JSON.stringify({ id: path.basename(root).toLowerCase(), name: 'Dep', purpose: 'x', version: '0.1.0', status: 'active' }));
  fs.writeFileSync(path.join(root, 'README.md'), '# Dep\n\nx\n');
  fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name: 'dep', dependencies: { '@stationprotocol/station': '^1' } }));
  assert.ok((await VERBS.check({ _: ['check'], cwd: root })).failures.some((f) => f.area === 'standalone'));
  fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name: 'dep', devDependencies: { '@stationprotocol/station': '^1' } }));
  assert.ok(!(await VERBS.check({ _: ['check'], cwd: root })).failures.some((f) => f.area === 'standalone'));
});

test('where resolves a zone by its own name, and a new machine has all six', async () => {
  const m = tmpMachine();
  await station(['init', '--scope', 'machine', '--cwd', m.root]);
  for (const place of ['Inbox', 'Projects', 'Library', 'Memory', 'Archive', 'Local']) assert.ok(fs.existsSync(path.join(m.root, place)), place);
  const { result } = await station(['where', 'memory', '--cwd', m.root]);
  assert.equal(result.path, path.join(m.root, 'Memory'));
});

test('a former name shown to people fails; a type that keeps the word does not', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'station-former-'));
  const write = (rel, text) => { fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true }); fs.writeFileSync(path.join(root, rel), text); };
  write('station.json', JSON.stringify({ id: path.basename(root).toLowerCase(), name: 'Ledger', purpose: 'x', version: '0.1.0', status: 'active', formerly: ['AGEN'] }));
  write('README.md', '# Ledger\n\nx\n');
  write('apps/web/src/List.tsx', 'type AGEN = {};\nexport const List = () => <th>Name</th>;\n');
  const named = async () => (await VERBS.check({ _: ['check'], cwd: root, level: 2 })).failures.filter((f) => f.area === 'name');
  assert.equal((await named()).length, 0);
  write('apps/web/src/Nav.tsx', 'export const Nav = () => <span className="brand">AGEN</span>;\n');
  assert.match((await named())[0].msg, /Nav\.tsx says "AGEN"/);
  fs.rmSync(path.join(root, 'apps/web/src/Nav.tsx'));
  write('apps/site/index.html', '<title>AGEN, every useful thing</title>');
  assert.match((await named())[0].msg, /index\.html says "AGEN"/);
});
