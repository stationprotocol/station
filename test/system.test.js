// The two shapes and the README header, system and brand assets, portable names, the contrast audit,
// the value lint, identity, the public surface, and the FiftyTwo Software policy fields.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { station, tmpMachine } from './helpers.js';
import { validateRepo } from '../src/lib/manifest.js';
import { parseYaml } from '../src/lib/yaml.js';
import { checkDesignMd } from '../src/lib/designmd.js';
import { parseColor, contrast, auditContrast, toHex } from '../src/lib/color.js';
import { resolveSystem, PORTABLE, validateBrand, deriveBrand } from '../src/lib/tokens.js';
import { validateIdentity, gitUser } from '../src/lib/identity.js';
import { sponsorBlock } from '../src/lib/policy.js';

const PKG = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const w = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
async function project(name = 'acme') {
  const m = tmpMachine(); const proj = path.join(m.dir, name); fs.mkdirSync(proj);
  await station(['init', '--plugin', 'project', '--cwd', proj]); fs.writeFileSync(path.join(proj, 'LICENSE'), 'MIT\n');
  return { m, proj, manifest: () => JSON.parse(fs.readFileSync(path.join(proj, 'station.json'), 'utf8')), setManifest: (o) => fs.writeFileSync(path.join(proj, 'station.json'), JSON.stringify(o, null, 2)) };
}

test('Level 2 admits the monorepo shape and says what is missing from it', async () => {
  const { m, proj } = await project();
  for (const d of ['public', 'index.html', 'src']) fs.rmSync(path.join(proj, d), { recursive: true, force: true });
  for (const d of ['apps/api', 'packages/ui', 'infra']) fs.mkdirSync(path.join(proj, d), { recursive: true });
  let r = (await station(['check', '--cwd', proj])).result;
  const msgs = r.failures.map((f) => f.msg).join('\n');
  assert.match(msgs, /Makefile missing/); assert.match(msgs, /no schema package/); assert.match(msgs, /no OpenAPI document/);
  assert.doesNotMatch(msgs, /public\//);
  w(path.join(proj, 'Makefile'), 'test:\n\ttrue\n'); fs.mkdirSync(path.join(proj, 'packages', 'contracts')); w(path.join(proj, 'docs', 'openapi.json'), '{}');
  const man = JSON.parse(fs.readFileSync(path.join(proj, 'station.json'))); man.openapi = 'docs/openapi.json'; fs.writeFileSync(path.join(proj, 'station.json'), JSON.stringify(man));
  r = (await station(['check', '--cwd', proj])).result;
  assert.deepEqual(r.failures, []);
  m.cleanup();
});

test('init --plugin project writes the public surface where the repository keeps it, and adds no src/ beside an existing source directory', async () => {
  const m = tmpMachine(); const proj = path.join(m.dir, 'forge'); fs.mkdirSync(proj);
  w(path.join(proj, 'public', 'assets', 'app.css'), '.a{}\n'); w(path.join(proj, 'cmd', 'main.go'), 'package main\n'); fs.mkdirSync(path.join(proj, 'site'));
  w(path.join(proj, 'station.json'), JSON.stringify({ id: 'forge', name: 'Forge', purpose: 'p', version: '0.1.0', status: 'active', level: 2, public: 'site' }));
  await station(['init', '--plugin', 'project', '--cwd', proj]); fs.writeFileSync(path.join(proj, 'LICENSE'), 'MIT\n');
  assert.ok(fs.existsSync(path.join(proj, 'site', 'index.html')) && fs.existsSync(path.join(proj, 'site', 'design', 'tokens.css')));
  assert.deepEqual(fs.readdirSync(path.join(proj, 'public')), ['assets'], 'the web app\'s own public/ is left alone');
  assert.ok(!fs.existsSync(path.join(proj, 'src')));
  assert.deepEqual((await station(['check', '--cwd', proj])).result.failures, []);
  m.cleanup();
});

test('site/ is accepted as public/, and badges may sit above the name but prose may not', async () => {
  const { m, proj } = await project();
  fs.renameSync(path.join(proj, 'public'), path.join(proj, 'site')); fs.rmSync(path.join(proj, 'index.html')); await station(['check', '--fix', '--cwd', proj]);
  const readme = path.join(proj, 'README.md'); const text = fs.readFileSync(readme, 'utf8');
  fs.writeFileSync(readme, '<div align="center">\n\n[![ci](https://x/y.svg)](https://x/y)\n\n</div>\n\n' + text);
  assert.deepEqual((await station(['check', '--cwd', proj])).result.failures, []);
  fs.writeFileSync(readme, 'Some words first.\n\n' + text);
  assert.ok((await station(['check', '--cwd', proj])).result.failures.some((f) => f.area === 'readme' && /badges/.test(f.msg)));
  m.cleanup();
});

test('the YAML subset reads what DESIGN.md frontmatter uses and refuses what it does not', () => {
  const y = parseYaml('name: Neue\ndescription: >-\n  two\n  lines\ncolors:\n  # a comment\n  primary: "oklch(0.18 0 0)"   # trailing\n  focus: "{colors.primary}"\ntype:\n  body:\n    size: 17px\n    weight: 400\nlist: [a, "b, c"]\nitems:\n  - one\n  - two\nempty: {}\n');
  assert.deepEqual(y, { name: 'Neue', description: 'two lines', colors: { primary: 'oklch(0.18 0 0)', focus: '{colors.primary}' }, type: { body: { size: '17px', weight: 400 } }, list: ['a', 'b, c'], items: ['one', 'two'], empty: {} });
  assert.throws(() => parseYaml('a: &x 1\n'), /outside the DESIGN.md subset/);
});

test('DESIGN.md format 1.0: frontmatter, references, no duplicate headings, core sections in order', () => {
  const body = ['Overview', 'Colors', 'Typography', 'Layout & Spacing', 'Motion', 'Elevation & Depth', 'Shapes', 'Component Guidelines', "Do's and Don'ts", 'Assumptions'].map((h) => `## ${h}\n\nText.\n`).join('\n');
  const fm = '---\nname: X\nversion: 1\ndescription: d\ncolors:\n  a: "#000"\n  b: "{colors.a}"\ntypography:\n  body: {}\n---\n# X\n\n';
  assert.deepEqual(checkDesignMd(fm + body).problems, []);
  assert.match(checkDesignMd('# no frontmatter\n').problems[0], /no YAML frontmatter/);
  assert.match(checkDesignMd(fm.replace('{colors.a}', '{colors.zz}') + body).problems.join(), /unresolved references: \{colors.zz\}/);
  assert.match(checkDesignMd(fm + body + '\n## Colors\n').problems.join(), /duplicate headings: Colors/);
  assert.match(checkDesignMd(fm + body.replace('## Shapes', '## Forms').replace('## Overview', '## Shapes')).problems.join(), /out of order|no "Overview"/);
});

test('contrast: OKLCH converts as the reference audit does, and a failing pair is named with its theme', () => {
  assert.equal(toHex(parseColor('oklch(1 0 0)')), '#FFFFFF');
  assert.equal(toHex(parseColor('oklch(0.18 0 0)')), '#121212');
  assert.equal(parseColor('oklch(0.5 0 0 / 0.5)'), null);
  assert.ok(Math.abs(contrast(parseColor('#000'), parseColor('#fff')) - 21) < 1e-9);
  const t = { 'color-text': 'oklch(0.18 0 0)', 'color-page': 'oklch(0.965 0 0)', themes: { light: {}, dark: { 'color-page': 'oklch(0.14 0 0)' } } };
  const a = auditContrast(t);
  assert.equal(a.checked, 2);
  assert.equal(a.failures.length, 1); assert.match(a.failures[0], /^dark: color-text on color-page is 1\.\d+:1, needs 4\.5:1/);
});

test('a role that points at a themed role follows it into the theme; portable names resolve one level into a composite', () => {
  const sys = { prefix: { colors: 'color', typography: 'type' }, tokens: { colors: { primary: 'oklch(0.18 0 0)', focus: '{colors.primary}', page: 'oklch(1 0 0)' }, typography: { body: { fontSize: '17px' } } },
    themes: { dark: { primary: 'oklch(0.97 0 0)', page: 'oklch(0.14 0 0)' } }, portable: { 'color-focus': '{colors.focus}', 'color-page': '{colors.page}', 'size-3': '{typography.body.fontSize}' } };
  const t = resolveSystem(sys);
  assert.equal(t['color-focus'], 'oklch(0.18 0 0)'); assert.equal(t['size-3'], '17px');
  assert.equal(t.themes.dark['color-focus'], 'oklch(0.97 0 0)');
  assert.equal(t.themes.dark['color-page'], 'oklch(0.14 0 0)');
  assert.throws(() => resolveSystem({ ...sys, portable: { x: '{colors.nope}' } }), /portable x/);
});

test('every bundled system maps every portable name, carries a conforming DESIGN.md, and passes its own audit', async () => {
  const dir = path.join(PKG, 'modules', 'neue-asset');
  const system = JSON.parse(fs.readFileSync(path.join(dir, 'system.json'), 'utf8'));
  assert.deepEqual(PORTABLE.filter((n) => !(n in system.portable)), []);
  assert.deepEqual(checkDesignMd(fs.readFileSync(path.join(dir, 'DESIGN.md'), 'utf8')).problems, []);
  assert.deepEqual(auditContrast(resolveSystem(system), system.contrast).failures, []);
  const { result } = await station(['check', '--cwd', PKG]);
  assert.ok(result.passes.some((p) => p.area === 'system' && /neue-asset/.test(p.msg)));
});

test('the value lint fails a var() that names no token and a colour written as a literal, and leaves local properties alone', async () => {
  const { m, proj } = await project();
  const page = path.join(proj, 'public', 'index.html'); const html = fs.readFileSync(page, 'utf8');
  fs.writeFileSync(page, html.replace('</style>', ' .x { --local: 1px; margin: var(--local); color: var(--color-nope); background: #FF00AA; border-color: rgb(1 2 3); }\n</style>'));
  const f = (await station(['check', '--cwd', proj])).result.failures.filter((x) => x.area === 'design').map((x) => x.msg).join('\n');
  assert.match(f, /reads 1 property no token defines: --color-nope/);
  assert.match(f, /writes 2 colours as literals/);
  assert.doesNotMatch(f, /--local/);
  m.cleanup();
});

test('a brand stores three numbers and four values, derives the rest, and changes only what it owns', async () => {
  const brand = { id: 'acme-asset', name: 'Acme', color: { lightness: 0.55, chroma: 0.18, hue: 285 }, type: { display: 'Space Grotesk', body: 'Inter', ratio: 1.25, base: 16 } };
  assert.deepEqual(validateBrand(brand), []);
  assert.match(validateBrand({ ...brand, ramp: [] }).join(), /derived or unknown/);
  assert.match(validateBrand({ ...brand, color: { lightness: 55, chroma: 0.18, hue: 285 } }).join(), /lightness/);
  const d = deriveBrand(brand);
  assert.equal(d.portable['color-accent'], 'oklch(0.55 0.18 285)');
  assert.equal(d.themes.dark['color-accent'], 'oklch(0.67 0.18 285)');
  assert.deepEqual(Object.values(d.scale).map((s) => s.px), [39, 31, 25, 20, 16, 14, 13]);

  const { m, proj } = await project();
  const mod = path.join(proj, '.station', 'modules', 'acme-asset');
  w(path.join(mod, 'brand.json'), JSON.stringify(brand));
  w(path.join(mod, 'station.json'), JSON.stringify({ id: 'acme-asset', name: 'Acme', purpose: 'p', version: '1.0.0', standard: 'DESIGN', status: 'stable', requires: [], provides: ['brand:acme'], files: [{ path: 'brand.json' }] }));
  const pointer = path.join(proj, 'public', 'design', 'system.json');
  const before = JSON.parse(fs.readFileSync(path.join(proj, 'public', 'design', 'tokens.json')));
  fs.writeFileSync(pointer, JSON.stringify({ system: 'neue-asset', brand: 'acme-asset' }));
  assert.ok((await station(['check', '--cwd', proj])).result.failures.some((x) => /drifted from neue-asset/.test(x.msg)));
  const r = (await station(['check', '--fix', '--cwd', proj])).result;
  assert.deepEqual(r.failures, []);
  const after = JSON.parse(fs.readFileSync(path.join(proj, 'public', 'design', 'tokens.json')));
  assert.equal(after['color-accent'], 'oklch(0.55 0.18 285)'); assert.match(after['font-body'], /Inter/);
  assert.equal(after['color-text'], before['color-text']);
  m.cleanup();
});

test('identity is validated in config, shadowed nearest-first, and compared with .git/config', async () => {
  assert.deepEqual(validateIdentity({ name: 'A', email: 'a@example.com' }), []);
  assert.match(validateIdentity({ name: 'A', email: 'nope', role: 'x' }).join(), /not an address.*identity\.role/);
  assert.deepEqual(gitUser('[core]\n\tbare = false\n[user]\n\tname = A B\n\temail = a@b.co\n[remote "o"]\n\turl = x\n'), { name: 'A B', email: 'a@b.co' });
  const m = tmpMachine();
  await station(['init', '--scope', 'machine', '--cwd', m.root]);
  const mc = path.join(m.root, '.station', 'config.json'); const cfg = JSON.parse(fs.readFileSync(mc)); cfg.identity = { name: 'Dev', email: 'dev@example.com' }; fs.writeFileSync(mc, JSON.stringify(cfg));
  const proj = path.join(m.root, 'Projects', 'acme'); fs.mkdirSync(proj, { recursive: true });
  await station(['init', '--cwd', proj]);
  w(path.join(proj, '.git', 'config'), '[user]\n\temail = someone@else.example\n');
  let r = (await station(['check', '--cwd', m.root])).result;
  assert.ok(r.failures.some((f) => f.area === 'identity' && /Projects\/acme: .*someone@else\.example.*machine identity is dev@example\.com/.test(f.msg)));
  w(path.join(proj, '.git', 'config'), '[user]\n\temail = dev@example.com\n');
  r = (await station(['check', '--cwd', proj])).result;
  assert.ok(r.passes.some((p) => p.area === 'identity' && /from machine/.test(p.msg)));
  m.cleanup();
});

test('the lineage hook reads `converged` from the JSON, because gitbase-interop exits 0 either way', async () => {
  const { readLineage } = await import('../src/lib/hooks.js');
  const doc = (c, state) => JSON.stringify({ converged: c, branches: [{ Name: 'main', State: state }], tags: [{ Name: 'v1', State: 'same' }] });
  assert.equal(readLineage({ code: 0, stdout: doc('true', 'same') }).state, 'converged');
  assert.deepEqual(readLineage({ code: 0, stdout: doc('false', 'differs') }), { state: 'diverged', detail: 'main differs' });
  assert.equal(readLineage({ missing: true }).state, 'unverified');
  assert.equal(readLineage({ code: 1, stdout: '', output: 'error: GITBASE_URL is required' }).state, 'unverified');
  assert.equal(readLineage({ code: 2, stdout: '', output: 'expected exactly one Gitbase repository as owner/name' }).state, 'failed');
  assert.equal(readLineage({ code: 0, stdout: 'fine', output: 'fine' }).state, 'converged'); // a custom hook with no JSON: exit code alone
  assert.equal(readLineage({ code: 3, stdout: '', output: 'behind' }).state, 'failed');

  const { m, proj, manifest, setManifest } = await project();
  setManifest({ ...manifest(), tier: 'open', distribution: { internal: 'internal/acme', github: 'example/acme' } });
  const bin = fs.mkdtempSync(path.join(os.tmpdir(), 'hook-')); const tool = path.join(bin, 'gitbase-interop'); const PATH0 = process.env.PATH;
  // Not installed: warned, and the repository is still green.
  process.env.PATH = '/nonexistent';
  let r = (await station(['check', '--cwd', proj])).result;
  assert.equal(r.ok, true); assert.ok(r.warnings.some((x) => x.area === 'lineage' && /not verified.*not installed/.test(x.msg)));
  // Installed: it is handed owner/name, --github, and --json, and exit 0 with converged "false" fails.
  process.env.PATH = `${bin}:${PATH0}`;
  fs.writeFileSync(tool, `#!/bin/sh\n[ "$1 $2 $3 $4 $5" = "diverge internal/acme --github example/acme --json" ] || { echo "bad args: $*" >&2; exit 2; }\necho '${doc('false', 'differs')}'\nexit 0\n`, { mode: 0o755 });
  r = (await station(['check', '--cwd', proj])).result;
  assert.ok(r.failures.some((x) => x.area === 'lineage' && /have diverged: main differs/.test(x.msg)), JSON.stringify(r.failures));
  fs.writeFileSync(tool, `#!/bin/sh\necho '${doc('true', 'same')}'\n`, { mode: 0o755 });
  r = (await station(['check', '--cwd', proj])).result;
  assert.ok(r.passes.some((x) => x.area === 'lineage' && /hold the same refs/.test(x.msg)));
  assert.match(validateRepo({ ...manifest(), distribution: { internal: 'nope' } }).join(), /not owner\/name/);
  process.env.PATH = PATH0; fs.rmSync(bin, { recursive: true, force: true }); m.cleanup();
});

test('a hand-authored, nested tokens.json is linted and audited by the names its stylesheet gets', async () => {
  const { m, proj } = await project();
  const d = path.join(proj, 'public', 'design');
  for (const f of ['system.json', 'overrides.json']) fs.rmSync(path.join(d, f));
  const flat = JSON.parse(fs.readFileSync(path.join(d, 'tokens.json'))); const nested = { themes: flat.themes };
  for (const [k, v] of Object.entries(flat)) if (k !== 'themes' && typeof v !== 'object') { const [g, ...rest] = k.split('-'); if (['color', 'space', 'size', 'font', 'weight', 'leading', 'radius'].includes(g)) (nested[g] ||= {})[rest.join('-')] = v; else nested[k] = v; }
  fs.writeFileSync(path.join(d, 'tokens.json'), JSON.stringify(nested));
  const r = (await station(['check', '--fix', '--cwd', proj])).result;
  assert.deepEqual(r.failures.filter((f) => f.area === 'design'), []);
  assert.ok(r.passes.some((p) => p.area === 'contrast'));
  m.cleanup();
});

test('a Keep a Changelog heading, `## [0.1.0]`, is read as the version, past an Unreleased section', async () => {
  const { m, proj } = await project();
  fs.writeFileSync(path.join(proj, 'CHANGELOG.md'), '# Changelog\n\nWhat changed.\n\n## [Unreleased]\n\n## [0.1.0] — 2026-09-03\n\n- First.\n');
  assert.deepEqual((await station(['check', '--cwd', proj])).result.failures, []);
  fs.writeFileSync(path.join(proj, 'CHANGELOG.md'), '# Changelog\n\nWhat changed.\n\n## [Unreleased]\n\nFirst release, in progress.\n');
  const un = (await station(['check', '--cwd', proj])).result;
  assert.equal(un.ok, true); assert.ok(un.warnings.some((x) => x.area === 'changelog' && /nothing released yet/.test(x.msg)));
  fs.writeFileSync(path.join(proj, 'CHANGELOG.md'), '# Changelog\n\n## [0.2.0] — 2026-09-03\n');
  assert.ok((await station(['check', '--cwd', proj])).result.failures.some((f) => f.area === 'changelog'));
  m.cleanup();
});

test('the value lint counts a name any stylesheet, markup, or script defines, and ignores print blocks and masks', async () => {
  const { m, proj } = await project();
  const pub = path.join(proj, 'public');
  w(path.join(pub, 'assets', 'site-tokens.css'), ':root { --site-gap: 4px; }\n');
  w(path.join(pub, 'assets', 'site.css'), '.a { gap: var(--site-gap); width: var(--from-markup); height: var(--from-script); mask-image: linear-gradient(#000, transparent); }\n@media print { body { background: #fff; color: #000; } .b { color: #111; } }\n');
  w(path.join(pub, 'assets', 'site.js'), "el.style.setProperty('--from-script', '1px');\n");
  fs.appendFileSync(path.join(pub, 'index.html'), '<div style="--from-markup: 2px"></div>\n');
  assert.deepEqual((await station(['check', '--cwd', proj])).result.failures, []);
  fs.appendFileSync(path.join(pub, 'assets', 'site.css'), ':root { --site-ink: oklch(0.2 0 0); --site-line: 1px solid #222; }\n');
  assert.deepEqual((await station(['check', '--cwd', proj])).result.failures, [], 'a literal that defines a custom property is a token definition');
  fs.appendFileSync(path.join(pub, 'assets', 'site.css'), '.c { color: #111; width: var(--nowhere); }\n');
  const f = (await station(['check', '--cwd', proj])).result.failures.map((x) => x.msg).join('\n');
  assert.match(f, /site\.css reads 1 property no token defines: --nowhere/); assert.match(f, /site\.css writes 1 colour as literals \(#111\)/);
  m.cleanup();
});

test('a repository whose public/, modules/, and docs/ mean something else says so, and is not misread', async () => {
  const { m, proj, manifest, setManifest } = await project();
  fs.renameSync(path.join(proj, 'public'), path.join(proj, 'site')); fs.rmSync(path.join(proj, 'index.html')); await station(['check', '--fix', '--cwd', proj]);
  w(path.join(proj, 'public', 'assets', 'app.css'), '.x { color: #123456; width: var(--not-a-token); }\n'); // a web app's own assets
  w(path.join(proj, 'modules', 'git', 'git.go'), 'package git\n');                                          // a Go package tree
  w(path.join(proj, 'modules', 'git', 'README.md'), '# git\n\n## Overview\n\nSimply a package.\n');
  w(path.join(proj, 'docs', 'upstream', 'CHANGELOG.md'), '# Changelog\n\n## Notes\n\nIn order to build, simply run make.\n');
  let r = (await station(['check', '--cwd', proj])).result;
  assert.ok(r.failures.some((f) => f.area === 'layout' && /public\/index\.html missing/.test(f.msg)), 'public/ is taken for the surface until the manifest says otherwise');
  assert.ok(r.failures.some((f) => /docs\/upstream/.test(f.msg)));
  assert.ok(!r.failures.some((f) => f.area === 'module'), 'a modules/ with no manifest in it is not Station\'s');
  setManifest({ ...manifest(), public: 'site', kept: ['docs/upstream'] });
  r = (await station(['check', '--cwd', proj])).result;
  assert.deepEqual(r.failures, []);
  assert.match(validateRepo({ ...manifest(), public: '../elsewhere' }).join(), /public is not a path inside/);
  w(path.join(proj, 'compose.yaml'), 'services: {}\n');
  assert.ok((await station(['check', '--cwd', proj])).result.failures.some((f) => /deployable, with no deployment folder/.test(f.msg)));
  fs.mkdirSync(path.join(proj, 'docker'));
  assert.deepEqual((await station(['check', '--cwd', proj])).result.failures, []);
  m.cleanup();
});

test('the logins guard finds a default login in code and fails until the guide names it', async () => {
  const { undocumented } = await import('../tools/logins/check.js');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'logins-'));
  w(path.join(dir, 'apps', 'api', 'src', 'seed.ts'), "const email = 'demo@acme.station.center';\nconst password = 'acme-demo-pass';\nconst contact = 'contact@station.center';\n");
  w(path.join(dir, 'compose.yaml'), 'services:\n  db:\n    environment:\n      POSTGRES_PASSWORD: acmepw\n      AUTH_SECRET: ${AUTH_SECRET:-change-me-please}\n');
  w(path.join(dir, 'test', 'seed.ts'), "const password = 'only-in-a-test';\n");
  assert.equal(undocumented(dir).guide, false);
  w(path.join(dir, 'docs', 'guides', 'dev-logins.md'), '# Development logins\n\n`demo@acme.station.center` / `acme-demo-pass`\n');
  let r = undocumented(dir);
  assert.deepEqual(r.missing.map(([v]) => v).sort(), ['acmepw', 'change-me-please']);
  assert.ok(!r.found.some(([v]) => v === 'contact@station.center' || v === 'only-in-a-test'), 'a contact address and a test fixture are not logins');
  fs.appendFileSync(path.join(dir, 'docs', 'guides', 'dev-logins.md'), 'PostgreSQL `acmepw`. `AUTH_SECRET` defaults to `change-me-please`.\n');
  assert.deepEqual(undocumented(dir).missing, []);
  fs.rmSync(dir, { recursive: true, force: true });
});


test('the public surface opens from disk: a root redirect of five lines, and nothing loaded from elsewhere', async () => {
  const { m, proj } = await project();
  const check = async () => (await station(['check', '--cwd', proj])).result.failures.map((f) => f.msg).join('\n');
  assert.equal(fs.readFileSync(path.join(proj, 'index.html'), 'utf8').trim().split('\n').length, 5);
  fs.writeFileSync(path.join(proj, 'index.html'), '<p>Something else</p>\n');
  assert.match(await check(), /does not redirect to public\/index\.html/);
  fs.rmSync(path.join(proj, 'index.html'));
  await station(['check', '--fix', '--cwd', proj]);
  assert.equal(await check(), '');
  const page = path.join(proj, 'public', 'index.html'), html = fs.readFileSync(page, 'utf8');
  fs.writeFileSync(page, html.replace('</head>', '<script src="https://cdn.example/x.js"></script></head>'));
  assert.match(await check(), /loads a file from elsewhere/);
  fs.writeFileSync(page, html.replace('</main>', '<a href="https://example.org">A link is not a load</a></main>'));
  assert.equal(await check(), '');
  fs.rmSync(path.join(proj, 'public', 'llms.txt'));
  assert.match(await check(), /llms\.txt missing/);
  fs.rmSync(path.join(proj, 'public'), { recursive: true }); fs.rmSync(path.join(proj, 'index.html'));
  assert.equal(await check(), '', 'a repository with no site or interface owes no public surface');
  m.cleanup();
});

test('one version: STATUS.md, CHANGELOG.md, package.json, and the latest git tag agree with the manifest', async () => {
  const { m, proj, manifest, setManifest } = await project();
  const git = (...a) => execFileSync('git', ['-C', proj, '-c', 'user.name=t', '-c', 'user.email=t@example.com', ...a], { stdio: 'pipe' });
  git('init', '-q'); git('add', '.'); git('commit', '-qm', 'x'); git('tag', 'v0.0.9'); git('tag', 'v0.0.10');
  let r = (await station(['check', '--cwd', proj])).result;
  assert.deepEqual(r.failures, []); assert.ok(r.warnings.some((x) => /0\.1\.0 is not tagged yet; the latest tag is v0\.0\.10/.test(x.msg)));
  git('tag', 'v0.2.0');
  assert.ok((await station(['check', '--cwd', proj])).result.failures.some((f) => /git tag v0\.2\.0 is newer/.test(f.msg)));
  git('tag', '-d', 'v0.2.0');
  setManifest({ ...manifest(), version: '0.1.1' });
  r = (await station(['check', '--cwd', proj])).result;
  assert.deepEqual(r.failures.map((f) => f.area).sort(), ['changelog', 'work']);
  m.cleanup();
});

test('a job names an owner who is a person or a team', async () => {
  const { m, proj } = await project();
  const session = path.join(proj, '.station', 'jobs', '001-first', 'SESSION.md');
  const template = fs.readFileSync(path.join(PKG, 'modules', 'work-agent', 'templates', 'SESSION.md'), 'utf8');
  const check = async (owner) => { w(session, template.replace('Owner: name', `Owner: ${owner}`)); return (await station(['check', '--cwd', proj])).result.failures.map((f) => f.msg).join(); };
  assert.equal(await check('Ada'), '');
  assert.match(await check('@work'), /is an agent/);
  assert.match(await check(''), /no Owner line/);
  m.cleanup();
});

test('policy fields are held to POLICY.md only when they are set', () => {
  const base = { id: 'ledger', name: 'Ledger', purpose: 'p', version: '0.1.0', status: 'stable' };
  assert.deepEqual(validateRepo(base), []);
  assert.deepEqual(validateRepo({ ...base, organization: 'acme', role: 'home-site', tier: 'internal', sponsor: null, formerly: ['Old'] }), []);
  assert.match(validateRepo({ ...base, tier: 'internal', sponsor: 'acme' }).join(), /internal repository sets sponsor to null/);
  assert.match(validateRepo({ ...base, tier: 'hosted' }).join(), /not one of open, internal/);
  assert.match(validateRepo({ ...base, role: 'Home Site' }).join(), /lowercase words joined by hyphens/);
  assert.match(validateRepo({ ...base, sponsor: { name: 'x' } }).join(), /sponsor is an id/);
});

test('the sponsor block is written by --fix, and becomes an open slot after its end date', async () => {
  const sponsors = [{ id: 'acme', name: 'Acme', url: 'https://acme.example', line: 'Makes <things>.', scope: '*', start: '2026-01-01', end: '2026-06-30' }];
  assert.match(sponsorBlock({ sponsor: 'acme' }, sponsors, { today: '2026-02-01' }), /\[\*\*Acme\*\*\]\(https:\/\/acme\.example\)/);
  assert.match(sponsorBlock({ sponsor: 'inherit' }, sponsors, { today: '2026-02-01', html: true }), /Makes &lt;things&gt;\./);
  assert.match(sponsorBlock({ sponsor: 'acme' }, sponsors, { today: '2026-07-01' }), /slot is open/);
  assert.match(sponsorBlock({ sponsor: null }, sponsors), /No sponsor is recorded/);
  const { m, proj, manifest, setManifest } = await project();
  setManifest({ ...manifest(), sponsor: 'inherit' });
  assert.ok((await station(['check', '--cwd', proj])).result.failures.some((f) => f.area === 'sponsor'));
  assert.deepEqual((await station(['check', '--fix', '--cwd', proj])).result.failures, []);
  const readme = fs.readFileSync(path.join(proj, 'README.md'), 'utf8');
  assert.match(readme, /## Sponsor\n\n<!-- station:sponsor -->\nThis sponsor slot is open\.\n<!-- \/station:sponsor -->\n$/);
  m.cleanup();
});

test('--badges writes six local files, and check fails when one drifts', async () => {
  const { m, proj, manifest, setManifest } = await project();
  const r = (await station(['check', '--badges', '--cwd', proj])).result;
  assert.deepEqual(r.badges.map((b) => path.basename(b)), ['check.svg', 'level.svg', 'standards.svg', 'tier.svg', 'verified.svg', 'version.svg']);
  assert.deepEqual((await station(['check', '--cwd', proj])).result.failures, []);
  setManifest({ ...manifest(), standards: ['WORK'] });
  assert.ok((await station(['check', '--cwd', proj])).result.failures.some((f) => /standards\.svg drifted/.test(f.msg)));
  m.cleanup();
});
