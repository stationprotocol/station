import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
process.env.STATION_CACHE = fs.mkdtempSync(path.join(os.tmpdir(), 'station-cache-'));
const { tmpMachine, station } = await import('./helpers.js');
import { assetTypeOf, kindOf } from '../src/lib/manifest.js';

test('an id ends in one of five kinds, and an asset says what it is in provides', () => {
  assert.deepEqual(['a-skill', 'a-agent', 'a-connector', 'a-plugin', 'a-asset'].map(kindOf), ['skill', 'agent', 'connector', 'plugin', 'asset']);
  for (const id of ['inter-font', 'x-kit', 'asset']) assert.equal(kindOf(id), null);
  assert.equal(assetTypeOf({ provides: ['font:inter'] }), 'font'); assert.equal(assetTypeOf({ provides: ['tokens'] }), null);
});

test('add places a bundled asset at the machine place for its type; a failed remote fetch is reported, not fatal', async () => {
  const m = tmpMachine();
  await station(['init', '--scope', 'machine', '--cwd', m.root]);
  const r = await station(['add', 'station-asset', '--cwd', m.root]);
  assert.ok(fs.existsSync(path.join(m.root, 'Assets', 'colors', 'station', 'colors.json')));
  assert.equal(r.result.placed.files[0].ok, true);
  const mod = path.join(m.dir, 'bad-asset');
  fs.mkdirSync(mod);
  fs.writeFileSync(path.join(mod, 'station.json'), JSON.stringify({ id: 'bad-asset', name: 'b', purpose: 'p', standard: 'DESIGN', version: '1.0.0', status: 'active', requires: [], provides: ['font:bad'], files: [{ path: 'x.zip', url: 'http://127.0.0.1:1/x.zip' }] }));
  const r2 = await station(['add', 'bad-asset', '--from', mod, '--cwd', m.root]);
  assert.equal(r2.code, 0); assert.equal(r2.result.placed.files[0].ok, false);
  m.cleanup();
});

test('add --directory installs a module from a repository named in the index', async () => {
  const m = tmpMachine();
  await station(['init', '--scope', 'machine', '--cwd', m.root]);
  const repo = path.join(m.dir, 'remote'); fs.mkdirSync(path.join(repo, 'modules', 'hello-skill'), { recursive: true });
  fs.writeFileSync(path.join(repo, 'modules', 'hello-skill', 'station.json'), JSON.stringify({ id: 'hello-skill', name: 'h', purpose: 'p', standard: 'WORK', version: '1.0.0', status: 'stable', requires: [], provides: [] }));
  fs.writeFileSync(path.join(repo, 'modules', 'hello-skill', 'SKILL.md'), '# Hello\n\nLoad me.\n');
  const env = { ...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' };
  for (const a of [['init', '-q'], ['add', '.'], ['commit', '-qm', 'i']]) execFileSync('git', ['-C', repo, ...a], { env, stdio: 'pipe' });
  const index = { modules: [{ id: 'hello-skill', source: 'example.test/o/remote/modules/hello-skill', url: `file://${repo}` }] };
  const srv = http.createServer((q, s) => { s.setHeader('content-type', 'application/json'); s.end(JSON.stringify(index)); });
  await new Promise((r) => srv.listen(0, r));
  const r = await station(['add', 'hello-skill', '--directory', `http://localhost:${srv.address().port}/index.json`, '--cwd', m.root]);
  srv.close();
  assert.equal(r.code, 0, JSON.stringify(r.result));
  assert.match(r.result.source, /^git /);
  assert.ok(fs.existsSync(path.join(m.root, '.station', 'modules', 'hello-skill', 'SKILL.md')));
  m.cleanup();
});

test('status --cron lists scheduled routines; run prints the parts and records the run', async () => {
  const m = tmpMachine();
  await station(['init', '--scope', 'machine', '--cwd', m.root]);
  await station(['add', 'machine-agent', '--cwd', m.root]);
  const c = await station(['status', '--cron', '--cwd', m.root]);
  assert.match(c.result.text, /0 8 \* \* 1 cd .* station run @machine walk/);
  assert.ok((await station(['status', '--launchd', '--cwd', m.root])).result.text.includes('<plist'));
  const r = await station(['run', 'machine', 'walk', '--cwd', m.root]);
  assert.deepEqual(r.result.parts.map((p) => p.name), ['BRIEF.md', 'RULES.md', 'routines/walk.md', 'templates/REPORT.md']);
  assert.ok(JSON.parse(fs.readFileSync(path.join(m.root, '.station', 'runs', 'machine-agent.json'))).walk);
  assert.equal((await station(['status', '--cwd', m.root])).result.scopes[0].modules[0].routines[0].lastRun !== null, true);
  assert.equal((await station(['run', 'machine', 'nope', '--cwd', m.root])).code, 1);
  m.cleanup();
});

test('check --fix regenerates tokens.css and the root redirect', async () => {
  const m = tmpMachine();
  const proj = path.join(m.dir, 'p'); fs.mkdirSync(proj);
  await station(['init', '--plugin', 'project', '--cwd', proj]);
  fs.writeFileSync(path.join(proj, 'LICENSE'), 'MIT\n');
  fs.rmSync(path.join(proj, 'public', 'design', 'tokens.css')); fs.rmSync(path.join(proj, 'index.html'));
  assert.equal((await station(['check', '--cwd', proj])).result.ok, false);
  const r = await station(['check', '--fix', '--cwd', proj]);
  assert.ok(r.result.fixed.some((f) => f.includes('tokens.css')) && r.result.fixed.some((f) => f.includes('index.html')));
  assert.equal(r.result.ok, true);
  m.cleanup();
});

test('add takes a local path, and a scoped package through npm; a plugin brings what it requires', async () => {
  const m = tmpMachine();
  await station(['init', '--scope', 'machine', '--cwd', m.root]);
  const src = path.join(m.dir, 'src', 'hello-skill'); fs.mkdirSync(src, { recursive: true });
  const manifest = { id: 'hello-skill', name: 'h', purpose: 'p', version: '1.0.0', standard: 'WORK', status: 'stable', requires: [], provides: [] };
  fs.writeFileSync(path.join(src, 'station.json'), JSON.stringify(manifest));
  fs.writeFileSync(path.join(src, 'SKILL.md'), '---\nname: hello-skill\ndescription: d\n---\n# Hello\n');
  const r = await station(['add', '../src/hello-skill', '--cwd', m.root]);
  assert.equal(r.result.id, 'hello-skill', JSON.stringify(r.result));
  await station(['remove', 'hello-skill', '--cwd', m.root]);

  // A stand-in npm packs the directory, so the test needs no network and shows what the command asks for.
  const bin = path.join(m.dir, 'bin'); fs.mkdirSync(bin); const PATH0 = process.env.PATH;
  fs.writeFileSync(path.join(bin, 'npm'), `#!/bin/sh\n[ "$1 $2 $3" = "pack @acme/hello-skill --ignore-scripts" ] || exit 9\ncp -R '${src}' '${m.dir}/package'\ntar -czf "$6/acme-hello-skill-1.0.0.tgz" -C '${m.dir}' package\n`, { mode: 0o755 });
  process.env.PATH = `${bin}:${PATH0}`;
  const n = await station(['add', '@acme/hello-skill', '--cwd', m.root]);
  process.env.PATH = PATH0;
  assert.equal(n.result.source, 'npm @acme/hello-skill', JSON.stringify(n.result));
  assert.ok(fs.existsSync(path.join(m.root, '.station', 'modules', 'hello-skill', 'SKILL.md')));
  const p = await station(['add', 'machine-plugin', '--cwd', m.root]);
  assert.deepEqual(p.result.installed, ['machine-plugin', 'machine-agent', 'inbox-agent', 'news-agent']);
  assert.deepEqual((await station(['check', '--cwd', m.root])).result.failures, []);
  m.cleanup();
});
