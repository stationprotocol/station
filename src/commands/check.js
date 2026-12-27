// station check [--level 1|2] [--fix] [--badges] [--cwd path]
// Every repository: its manifest, and a README with a name and one line. Level 2 adds the full layout (STATION §6, §11).
// Then the standards the manifest lists, or DIRECTORY and WORK when it lists none (STATION §3).
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { chain, folderOf, readConfig, PLACES, OPTIONAL_PLACES, nearest, lookup, projectsOf, modulesAt } from '../lib/scope.js';
import { CORE_PAIR, SHAPES, assetTypeOf, kindOf, readManifest, surfaceOf, unknownFields, validateModule, validateRepo } from '../lib/manifest.js';
import { badgeProblems, formerNames, sponsor, writeBadges } from '../lib/policy.js';
import { lintMarkdown, headings } from '../lib/content.js';
import { exists, isDir, read, readJson, lsDirs, ls, walk, writeJson, write, mkdir } from '../lib/fs.js';
import { tokensToCss, flattenTokens, resolveSystem, PORTABLE, validateBrand } from '../lib/tokens.js';
import { auditContrast } from '../lib/color.js';
import { SHELLS, checkDesignMd, compareTokens } from '../lib/designmd.js';
import { checkIdentity, validateIdentity } from '../lib/identity.js';
import { runHook, readLineage } from '../lib/hooks.js';
import { resolveDesign } from '../lib/design.js';
import { checkSurface, redirectHtml } from '../lib/surface.js';
import { checkWork } from '../lib/work.js';
import { checkWorkspace, checkZones, isWorkspace } from '../lib/workspace.js';
import { buildIndex } from '../../directory/build.js';
import { DIRECTORY_INDEX, PKG, STANDARD } from '../lib/paths.js';
import { FOLDER_DIRS } from './init.js';
import { machineMap } from './where.js';

const README_SECTIONS = ['Start', 'Layout', 'Links'];
// What the two shapes share at the root (STATION §6). README.md and station.json are checked at both levels.
const ROOT2 = ['AGENTS.md', 'ROADMAP.md', 'CHANGELOG.md', 'LICENSE', 'SECURITY.md', 'CONTRIBUTORS.md', '.station/STATUS.md', '.github', 'docs/decisions'];
const DEPLOY = ['deploy', 'infra', 'docker'];
const SOURCES = ['src', 'lib', 'app', 'cmd', 'pkg', 'packages'];
const SCHEMA_NAMES = ['schema', 'schemas', 'contracts'];
const OPENAPI = ['api/openapi.yaml', 'api/openapi.yml', 'api/openapi.json'];
const AGENT_PARTS = ['station.json', 'BRIEF.md', 'RULES.md', 'routines', 'templates'];
const README_LINES = 60;

const sha = (p) => crypto.createHash('sha256').update(read(p)).digest('hex');
const shapeOf = (root, m) => m?.shape || (isDir(path.join(root, 'apps')) && isDir(path.join(root, 'packages')) ? SHAPES[1] : SHAPES[0]);
/** modules/ is Station's when something in it carries a manifest. A Go or Python `modules/` package tree is not. */
const publishesModules = (root) => lsDirs(path.join(root, 'modules')).some((id) => exists(path.join(root, 'modules', id, 'station.json')));
const lineCount = (text) => text.trimEnd().split('\n').length;

function checkLayout(root, m, surface, fail, warn) {
  const has = (f) => exists(path.join(root, f)), dir = (d) => isDir(path.join(root, d));
  for (const f of ROOT2) if (!has(f)) fail('layout', `${f} missing (Level 2)${f === 'LICENSE' ? ': choose one and add it; no command writes it' : ''}`);
  const deploy = DEPLOY.some(dir);
  if (shapeOf(root, m) === 'monorepo') {
    for (const d of ['apps', 'packages', 'docs']) if (!dir(d)) fail('layout', `${d}/ missing (Level 2, monorepo shape)`);
    if (!deploy) fail('layout', 'infra/ missing (Level 2, monorepo shape; deploy/ or docker/ is accepted)');
    if (!has('Makefile')) fail('layout', 'Makefile missing (Level 2, monorepo shape)');
    // One schema package is the source of truth. It is found by name, or named in the manifest.
    const schema = m.schema || SCHEMA_NAMES.map((n) => `packages/${n}`).find(dir);
    if (!schema) fail('layout', `no schema package: packages/{${SCHEMA_NAMES.join(',')}}, or name one in station.json "schema"`);
    else if (!dir(schema) && !dir(`packages/${schema}`)) fail('layout', `station.json "schema" names ${schema}, which is not a directory`);
    const openapi = m.openapi || OPENAPI.find(has);
    if (!openapi) fail('layout', `no OpenAPI document: ${OPENAPI[0]}, or name one in station.json "openapi"`);
    else if (!has(openapi)) fail('layout', `station.json "openapi" names ${openapi}, which does not exist`);
  } else {
    if (!SOURCES.some(dir)) warn('layout', `no source directory (${SOURCES.join('/, ')}/)`);
    if (!deploy && ls(root).some((f) => /^(Dockerfile|(docker-)?compose\.ya?ml)$/.test(f))) fail('layout', `deployable, with no deployment folder: ${DEPLOY.join('/, ')}/`);
  }
  if (surface) {
    if (!has(`${surface}/index.html`)) fail('layout', `${surface}/index.html missing (Level 2; when ${surface}/ is not the public surface, name the one that is in station.json "public")`);
    else if (!has(`${surface}/llms.txt`)) fail('layout', `${surface}/llms.txt missing (Level 2)`);
  }
}

function checkReadme(root, level, fail) {
  const readme = path.join(root, 'README.md');
  if (!exists(readme)) { fail('readme', 'README.md missing (Level 1)'); return; }
  const text = read(readme);
  const h1 = /^# (.+)$/m.exec(text);
  if (!h1) { fail('readme', 'no title: a README opens with `# Name`'); return; }
  // Badges may sit above the name (STATION §6). Prose may not.
  const stray = text.slice(0, h1.index).split('\n').filter((l) => l.trim()).find((l) => !/^\s*(<\/?(div|p|picture|source|img|a|br|h1)\b[^>]*>\s*)+$|^\s*(\[?!\[[^\]]*\]\([^)]*\)(\]\([^)]*\))?\s*)+$|^\s*<!--.*-->\s*$/i.test(l));
  if (stray) fail('readme', `only badges may sit above the name; found "${stray.trim().slice(0, 40)}"`);
  const intro = text.slice(h1.index + h1[0].length).split(/^## /m)[0];
  if (!/^\s*[^\s#!<[]/m.test(intro)) fail('readme', 'no one-line summary under the name');
  if (level < 2) return;
  const h2 = headings(text, 2);
  const order = h2.at(-1) === 'Sponsor' ? h2.slice(0, -1) : h2;
  if (order.join('|') !== README_SECTIONS.join('|')) fail('readme', `sections are [${h2.join(', ')}]; expected [${README_SECTIONS.join(', ')}] in that order, with an optional Sponsor last`);
  for (const [, src] of intro.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)) if (!/^https?:/.test(src) && !exists(path.join(root, src))) fail('readme', `the picture ${src} does not exist`);
}

const semver = (v) => (/^v?(\d+)\.(\d+)\.(\d+)/.exec(v) || []).slice(1).map(Number);
const newer = (a, b) => { const x = semver(a), y = semver(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };

/** One version, in every place that states it (STATION §6). */
function checkVersion(root, m, fail, warn) {
  const cl = path.join(root, 'CHANGELOG.md');
  if (exists(cl)) {
    // Keep a Changelog writes the version in brackets, `## [0.1.0]`; both forms are read. `## [Unreleased]` is skipped.
    const text = read(cl), top = /^## \[?v?(\d+\.\d+\.\d+[^\s\]—]*)\]?/m.exec(text);
    // A repository that has not released yet has an Unreleased section and nothing to match; that is a state, not a fault.
    if (!top && /^## \[?Unreleased\]?/mi.test(text)) warn('changelog', `nothing released yet; ${m.version} will need an entry when it is`);
    else if (!top) fail('changelog', 'no version heading');
    else if (top[1] !== m.version) fail('changelog', `top entry ${top[1]} does not match station.json ${m.version}`);
  }
  const pkg = path.join(root, 'package.json');
  if (exists(pkg)) { const v = readJson(pkg).version; if (v && v !== m.version) fail('manifest', `package.json ${v} does not match station.json ${m.version}`); }
  if (exists(path.join(root, '.git'))) {
    const r = spawnSync('git', ['-C', root, 'tag', '--list'], { encoding: 'utf8' });
    const last = (r.stdout || '').split('\n').filter((t) => /^v?\d+\.\d+\.\d+$/.test(t)).reduce((a, b) => (a && !newer(b, a) ? a : b), null);
    if (r.status === 0 && !last) warn('manifest', `${m.version} is not tagged yet; this checkout has no version tag`);
    else if (last && newer(last, m.version)) fail('manifest', `git tag ${last} is newer than station.json ${m.version}`);
    else if (last && newer(m.version, last)) warn('manifest', `${m.version} is not tagged yet; the latest tag is ${last}`);
  }
}

function checkPolicy(root, m, level, standards, surface, fail, warn, ok) {
  for (const p of sponsor(root, m, surface)) fail('sponsor', p);
  for (const p of badgeProblems(root, m, level, standards)) fail('badges', p);
  if (m.formerly?.length) {
    const hits = formerNames(root, m.formerly, surface);
    if (hits.length) fail('name', `a former name is still shown to people: ${hits.slice(0, 4).join('; ')}${hits.length > 4 ? `; and ${hits.length - 4} more` : ''}`);
    else ok('name', `no trace of ${m.formerly.join(', ')} in what people see`);
  }
  if (!m.distribution?.internal) return;
  // Two copies of one repository. The hook compares them; a tool or a network that is missing is never a pass.
  const { internal, github } = m.distribution;
  const command = lookup('hooks', root)?.value?.lineage || ['gitbase-interop', 'diverge', internal, ...(github ? ['--github', github] : []), '--json'];
  const name = Array.isArray(command) ? command[0] : command.split(' ')[0];
  const v = readLineage(runHook(command, root, { STATION_INTERNAL: internal, STATION_GITHUB: github || '' }));
  if (v.state === 'unverified') warn('lineage', `not verified: \`${name}\` ${v.detail}`);
  else if (v.state === 'diverged') fail('lineage', `${internal} and its mirror have diverged: ${v.detail}`);
  else if (v.state === 'failed') fail('lineage', `${name}: ${v.detail}`);
  else ok('lineage', `${internal} and its mirror hold the same refs`);
}

function checkDesign(root, surface, fail, warn, ok) {
  if (!surface) { ok('design', 'no public surface, so no interface to check'); return; }
  const pub = path.join(root, surface), dir = path.join(pub, 'design');
  for (const f of ['DESIGN.md', 'tokens.json', 'tokens.css']) if (!exists(path.join(dir, f))) fail('design', `${surface}/design/${f} missing (DESIGN §1)`);
  const tokens = path.join(dir, 'tokens.json'), css = path.join(dir, 'tokens.css');
  // A repository that names a design system has generated tokens; one that does not writes tokens.json by hand.
  const design = resolveDesign(root);
  if (design?.error) fail('design', design.error);
  else if (design && exists(tokens) && JSON.stringify(readJson(tokens)) !== JSON.stringify(design.tokens)) fail('design', `${surface}/design/tokens.json drifted from ${design.id}`);
  if (!exists(tokens) || !exists(css)) return;
  if (read(css) !== tokensToCss(readJson(tokens))) fail('design', `${surface}/design/tokens.css drifted from tokens.json`);
  const flat = flattenTokens(readJson(tokens));
  checkRawValues(pub, flat, fail);
  // The resolved set is audited in every theme, with the system's own pairs added (DESIGN §6).
  const audit = auditContrast(flat, design?.contrast || []);
  for (const f of audit.failures) fail('contrast', f);
  if (!audit.checked) warn('contrast', `nothing audited: the token set maps no portable colour as a solid value (${audit.skipped} pairs skipped)`);
  else if (!audit.failures.length) ok('contrast', `${audit.checked} pairs pass in ${audit.themes.join(', ')}${audit.skipped ? `; ${audit.skipped} not solid colours, not audited` : ''}`);
}

/**
 * DESIGN §2, the value lint. Two failures, both with a file and a count:
 * a colour written as a literal, and a var() that names no token. The second is
 * the one that ships a page styled by nothing. A stylesheet may define its own
 * local properties; a name it defines itself is not a token reference.
 * Only stylesheets and <style> blocks are read, so an SVG fill or a code sample
 * in prose is left alone.
 */
const COLOR_LITERAL = /#[0-9a-fA-F]{3,8}\b|\b(?:rgb|rgba|hsl|hsla|oklch|oklab|lab|lch)\([^)]*\)/g;
function checkRawValues(pub, tokens, fail) {
  const { themes = {}, ...base } = tokens;
  const known = new Set([...Object.keys(base), ...Object.values(themes).flatMap(Object.keys)]);
  // Not colour on a screen, so not the lint's business: a print block, which
  // is black on white by intent, and a mask, whose "colour" is an alpha channel.
  const dropPrint = (css) => { let out = '', i = 0; for (;;) { const at = css.slice(i).search(/@media[^{]*\bprint\b[^{]*\{/); if (at < 0) return out + css.slice(i); out += css.slice(i, i + at); let j = css.indexOf('{', i + at) + 1, depth = 1; while (j < css.length && depth) { if (css[j] === '{') depth++; else if (css[j] === '}') depth--; j++; } i = j; } };
  const cssOf = (rel, text) => dropPrint((rel.endsWith('.css') ? text : [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((x) => x[1]).join('\n')).replace(/\/\*[\s\S]*?\*\//g, '')).replace(/(?:-webkit-)?mask(?:-image)?\s*:[^;}]*/g, '');
  const sheets = walk(pub).filter((rel) => /\.(html|css)$/.test(rel) && !/(^|\/)(vendor|demos)\//.test(rel)).map((rel) => ({ rel, css: cssOf(rel, read(path.join(pub, rel))) }));
  // A property any stylesheet here defines is defined: a site may build its own
  // token sheet beside design/tokens.css. What fails is a name defined nowhere.
  for (const { css } of sheets) for (const x of css.matchAll(/(?:^|[;{\s])--([a-zA-Z0-9-]+)\s*:/g)) known.add(x[1]);
  // A property may also be set from markup (style="--x: …") or from script (setProperty('--x', …)).
  for (const rel of walk(pub)) if (/\.(html|js|mjs)$/.test(rel) && !/(^|\/)vendor\//.test(rel)) for (const x of read(path.join(pub, rel)).matchAll(/(?:style\s*=\s*["'][^"']*?|setProperty\(\s*["'])--([a-zA-Z0-9-]+)/g)) known.add(x[1]);
  for (const { rel, css } of sheets) {
    const unknown = new Set([...css.matchAll(/var\(\s*--([a-zA-Z0-9-]+)\s*\)/g)].map((x) => x[1]).filter((n) => !known.has(n)));
    if (unknown.size) fail('design', `${rel} reads ${unknown.size} propert${unknown.size === 1 ? 'y' : 'ies'} no token defines: ${[...unknown].slice(0, 6).map((n) => `--${n}`).join(', ')}${unknown.size > 6 ? ', …' : ''}`);
    // A token sheet is where literals belong. Everywhere else a colour is a token.
    if (/(^|\/)(tokens|shells)\.css$/.test(rel)) continue;
    // A literal that is the value of a custom property is a token being defined, in whatever sheet it sits.
    const used = css.replace(/(^|[;{\s])--[a-zA-Z0-9-]+\s*:[^;}]*/g, '$1');
    const raw = (used.match(COLOR_LITERAL) || []).filter((v) => !/^#/.test(v) || [3, 4, 6, 8].includes(v.length - 1));
    if (raw.length) fail('design', `${rel} writes ${raw.length} colour${raw.length === 1 ? '' : 's'} as literals (${[...new Set(raw)].slice(0, 3).join(', ')}); use a token`);
  }
}

/** A system module: DESIGN.md in format v1.0, system.json that agrees with it, every portable name mapped, its own audit green. */
function checkSystemModule(dir, id, m, fail, ok) {
  const sys = path.join(dir, 'system.json'), design = path.join(dir, 'DESIGN.md');
  if (!exists(sys)) { fail('system', `${id}: no system.json`); return; }
  if (!exists(design)) { fail('system', `${id}: no DESIGN.md (DESIGN §1)`); return; }
  const system = readJson(sys);
  const { problems, data } = checkDesignMd(read(design));
  for (const p of problems) fail('system', `${id}: DESIGN.md ${p}`);
  if (data) for (const p of compareTokens(data, system).slice(0, 5)) fail('system', `${id}: ${p}`);
  const unmapped = PORTABLE.filter((n) => system.portable?.[n] === undefined);
  if (unmapped.length) fail('system', `${id}: portable names not mapped: ${unmapped.join(', ')}`);
  if (system.shells && JSON.stringify(system.shells) !== JSON.stringify(SHELLS)) fail('system', `${id}: shells are not the six in DESIGN §9`);
  let tokens; try { tokens = resolveSystem(system); } catch (e) { fail('system', `${id}: ${e.message}`); return; }
  const audit = auditContrast(tokens, system.contrast || []);
  for (const f of audit.failures) fail('contrast', `${id}: ${f}`);
  // A copy generated from a source elsewhere in the repository is checked for drift (DIRECTORY §7).
  for (const [file, src] of Object.entries(m.generated || {})) { const a = path.join(dir, file), b = path.resolve(dir, src); if (exists(b) && (!exists(a) || read(a) !== read(b))) fail('system', `${id}: ${file} drifted from ${src}`); }
  if (!problems.length && !unmapped.length && !audit.failures.length) ok('system', `${id}: DESIGN.md v1.0, ${PORTABLE.length} portable names, ${audit.checked} contrast pairs`);
}

function checkBrandModule(dir, id, fail, ok) {
  const p = path.join(dir, 'brand.json');
  if (!exists(p)) { fail('brand', `${id}: no brand.json`); return; }
  const problems = validateBrand(readJson(p));
  for (const x of problems) fail('brand', `${id}: ${x}`);
  if (!problems.length) ok('brand', `${id}: three numbers for colour, four values for type`);
}

/** One module directory, installed or published. */
function checkModule(dir, id, label, fail, warn, ok) {
  const m = readManifest(dir);
  if (!m) { fail('module', `${label}: no station.json`); return null; }
  const problems = validateModule(m, id);
  for (const p of problems) fail('module', `${label}: ${p}`);
  const kind = kindOf(id);
  if (kind === 'agent') for (const part of AGENT_PARTS) if (!exists(path.join(dir, part))) fail('agent', `${label}: ${part} missing`);
  if (kind === 'skill') {
    // A harness finds a skill by the `name` and `description` in its frontmatter; without them it is never loaded.
    const file = path.join(dir, 'SKILL.md');
    if (!exists(file)) fail('module', `${label}: no SKILL.md`);
    else {
      const fm = /^---\n([\s\S]*?)\n---\n/.exec(read(file))?.[1] || '';
      for (const f of ['name', 'description']) if (!new RegExp(`^${f}:\\s*\\S`, 'm').test(fm)) fail('module', `${label}/SKILL.md: frontmatter has no "${f}"`);
    }
  }
  if (assetTypeOf(m) === 'system') checkSystemModule(dir, id, m, fail, ok);
  if (assetTypeOf(m) === 'brand') checkBrandModule(dir, id, fail, ok);
  return problems.length ? null : m;
}

function checkAgent(dir, root, m, fail, warn, ok) {
  const id = m.id;
  for (const r of m.schedules || []) {
    if (!r.name || !r.cadence) fail('agent', `${id}: schedule needs name and cadence`);
    else if (!exists(path.join(dir, 'routines', `${r.name}.md`))) fail('agent', `${id}: routines/${r.name}.md missing`);
  }
  // Outputs against templates: every output file whose name matches a template must carry its headings.
  const outDir = m.output ? path.resolve(root, m.output) : null;
  const tplDir = path.join(dir, 'templates');
  if (outDir && isDir(outDir) && isDir(tplDir)) {
    for (const tpl of ls(tplDir).filter((f) => f.endsWith('.md'))) {
      const want = headings(read(path.join(tplDir, tpl)), 2);
      for (const rel of walk(outDir)) {
        if (path.basename(rel) !== tpl) continue;
        const have = headings(read(path.join(outDir, rel)), 2);
        const missing = want.filter((h) => !have.includes(h));
        if (missing.length) fail('agent', `${id}: ${rel} lacks headings [${missing.join(', ')}] from templates/${tpl}`);
      }
    }
  }
  // Protected files: RULES.md "never touch" list, hashed on first check, compared after.
  const rules = path.join(dir, 'RULES.md');
  if (exists(rules)) {
    const never = read(rules).split(/^## Never touch/m)[1]?.split(/^## /m)[0] || '';
    const files = [...never.matchAll(/`([^`]+)`/g)].map((x) => x[1]).filter((f) => exists(path.resolve(root, f)) && !isDir(path.resolve(root, f)));
    const stateFile = path.join(folderOf(root), 'runs', `${id}.protected.json`);
    const now = Object.fromEntries(files.map((f) => [f, sha(path.resolve(root, f))]));
    if (exists(stateFile)) {
      const before = readJson(stateFile);
      for (const [f, h] of Object.entries(before)) if (now[f] && now[f] !== h) fail('agent', `${id}: protected file ${f} changed since last check`);
    }
    if (files.length) writeJson(stateFile, now);
  }
  ok('agent', `@${id.replace(/-agent$/, '')} has six parts`);
}

function checkFolder(s, fail, warn, ok, from) {
  const folder = folderOf(s.root);
  const cfg = readConfig(s.root);
  if (!cfg || cfg.scope !== s.scope) fail('folder', `${folder}/config.json scope is "${cfg?.scope}"; position says "${s.scope}"`);
  if (cfg && cfg.standard !== STANDARD) fail('folder', `${folder}/config.json standard is ${JSON.stringify(cfg.standard)}; expected "${STANDARD}" (\`station check --fix\` sets it)`);
  for (const id of modulesAt(s.root)) {
    const dir = path.join(folder, 'modules', id);
    const m = checkModule(dir, id, id, fail, warn, ok);
    if (m && kindOf(id) === 'agent') checkAgent(dir, s.root, m, fail, warn, ok);
  }
  // Identity: who commits here. Declared at any scope; the nearest wins.
  if (cfg?.identity != null) for (const p of validateIdentity(cfg.identity)) fail('identity', `${s.scope}: ${p}`);
  if (s.scope === 'project') { const r = checkIdentity(s.root); if (r?.problem) fail('identity', r.problem); else if (r) ok('identity', `${r.email} (from ${r.scope})`); }
  if (s.scope === 'machine') {
    const map = machineMap(s.root);
    checkZones(s.root, map, fail, warn);
    // The project `check` started in is reported as the project, not a second time here.
    for (const proj of projectsOf(s.root, map)) { if (proj === from) continue; const r = checkIdentity(proj); if (r?.problem) fail('identity', `Projects/${path.basename(proj)}: ${r.problem}`); }
    ok('machine', `zones checked at ${s.root}`);
  }
  ok('folder', `${s.scope} at ${s.root}`);
}

function checkContent(root, m, fail) {
  const files = ls(root).filter((f) => f.endsWith('.md')).map((f) => path.join(root, f));
  const mine = publishesModules(root);
  // modules/ and templates/ are read only where they are Station's.
  for (const d of ['docs', 'standards', '.station', ...(mine ? ['modules', 'templates'] : [])]) for (const rel of walk(path.join(root, d))) if (rel.endsWith('.md')) files.push(path.join(root, d, rel));
  // `kept` names paths held as they were received. They are preserved, not edited, so they are not linted.
  const kept = (m?.kept || []).map((k) => path.join(root, k));
  for (const f of files) {
    // A DESIGN.md has fixed section names (CONTENT §2).
    if (path.basename(f) === 'DESIGN.md' || kept.some((k) => f === k || f.startsWith(k + path.sep))) continue;
    for (const p of lintMarkdown(read(f), path.relative(root, f))) fail('content', p);
  }
  if (mine) for (const id of lsDirs(path.join(root, 'modules'))) { const r = path.join(root, 'modules', id, 'README.md'); if (exists(r) && lineCount(read(r)) > README_LINES) fail('content', `modules/${id}/README.md is longer than one screen (${README_LINES} lines)`); }
}

function checkPublished(root, fail, warn, ok) {
  if (publishesModules(root)) for (const id of lsDirs(path.join(root, 'modules'))) checkModule(path.join(root, 'modules', id), id, `modules/${id}`, fail, warn, ok);
  if (path.resolve(root) !== PKG) return;
  const want = buildIndex();
  if (!exists(DIRECTORY_INDEX) || JSON.stringify(readJson(DIRECTORY_INDEX)) !== JSON.stringify(want)) fail('directory', 'directory/index.json drifted; run `npm run directory`');
  else ok('directory', `index lists ${want.modules.length} modules, ${want.standards.length} standards`);
}

/** Station works beside a project, never inside it: only the protocol's own packages may depend on the command at runtime. */
function checkStandalone(root, fail) {
  const pkg = path.join(root, 'package.json');
  if (!exists(pkg)) return;
  const p = readJson(pkg);
  if ((p.name || '').startsWith('@stationprotocol/')) return;
  if ({ ...p.dependencies, ...p.peerDependencies }['@stationprotocol/station']) fail('standalone', 'depends on @stationprotocol/station at runtime; keep it in devDependencies');
}

/** Repairs with one right answer: generated files and missing directories. Returns what was fixed. */
function fix(repoRoot, level, scopes) {
  const fixed = [];
  const make = (p, label) => { if (!exists(p)) { mkdir(p); fixed.push(`${label} created`); } };
  const put = (p, want, label) => { if (!exists(p) || read(p) !== want) { write(p, want); fixed.push(`${label} regenerated`); } };
  if (repoRoot) {
    const m = readManifest(repoRoot), surface = surfaceOf(repoRoot, m);
    if (surface) {
      const tokens = path.join(repoRoot, surface, 'design', 'tokens.json'), css = path.join(repoRoot, surface, 'design', 'tokens.css');
      const design = resolveDesign(repoRoot);
      if (design?.tokens) put(tokens, JSON.stringify(design.tokens, null, 2) + '\n', `${surface}/design/tokens.json`);
      if (exists(tokens)) put(css, tokensToCss(readJson(tokens)), `${surface}/design/tokens.css`);
      // Only a missing redirect is written. An index.html that says something else is a person's to settle.
      if (level >= 2 && exists(path.join(repoRoot, surface, 'index.html')) && !exists(path.join(repoRoot, 'index.html'))) put(path.join(repoRoot, 'index.html'), redirectHtml(surface), 'index.html');
    }
    if (path.resolve(repoRoot) === PKG) put(DIRECTORY_INDEX, JSON.stringify(buildIndex(), null, 2) + '\n', 'directory/index.json');
    if (level >= 2) for (const d of ['docs/decisions', '.github']) make(path.join(repoRoot, d), `${d}/`);
    fixed.push(...sponsor(repoRoot, m, surface, true));
  }
  for (const s of scopes) {
    for (const d of FOLDER_DIRS[s.scope]) make(path.join(folderOf(s.root), d), `${s.scope} .station/${d}/`);
    const cfg = readConfig(s.root);
    if (cfg && cfg.standard !== STANDARD) { writeJson(path.join(folderOf(s.root), 'config.json'), { ...cfg, standard: STANDARD }); fixed.push(`${s.scope} .station/config.json standard set`); }
    if (s.scope === 'machine') { const map = machineMap(s.root); for (const place of PLACES) if (!OPTIONAL_PLACES.includes(place)) make(path.resolve(s.root, map[place]), `${map[place]}/`); }
  }
  return fixed;
}

export default function check(opts) {
  const from = path.resolve(opts.cwd || process.cwd());
  const failures = [], warnings = [], passes = [];
  const fail = (area, msg) => failures.push({ area, msg });
  const warn = (area, msg) => warnings.push({ area, msg });
  const ok = (area, msg) => passes.push({ area, msg });
  const guard = (area, fn) => { try { fn(); } catch (e) { fail(area, `could not read: ${e.message}`); } };

  const scopes = chain(from);
  const near = nearest(from);
  const repoRoot = [from, near].find((d) => d && exists(path.join(d, 'station.json'))) || null;
  let m = null;
  if (repoRoot) guard('manifest', () => { m = readManifest(repoRoot); });
  if (opts.level !== undefined && ![1, 2].includes(Number(opts.level))) throw new Error('--level is 1 or 2');
  const level = Number(opts.level || (m?.level === 2 ? 2 : 1));
  const standards = Array.isArray(m?.standards) ? m.standards : CORE_PAIR;
  const follows = (s) => standards.includes(s);

  let fixed = [];
  if (opts.fix) guard('fix', () => { fixed = fix(m ? repoRoot : null, level, scopes); });
  if (isWorkspace(from)) guard('workspace', () => checkWorkspace(from, fail, warn, ok));
  if (m) {
    const surface = surfaceOf(repoRoot, m);
    guard('manifest', () => {
      for (const p of validateRepo(m)) fail('manifest', p);
      const unknown = unknownFields(m);
      if (unknown.length) warn('manifest', `no text defines ${unknown.join(', ')}; a custom field starts with x-`);
      checkVersion(repoRoot, m, fail, warn);
      checkStandalone(repoRoot, fail);
    });
    guard('readme', () => checkReadme(repoRoot, level, fail));
    if (level >= 2) guard('layout', () => { checkLayout(repoRoot, m, surface, fail, warn); if (surface && exists(path.join(repoRoot, surface, 'index.html'))) checkSurface(repoRoot, surface, fail); });
    guard('policy', () => checkPolicy(repoRoot, m, level, standards, surface, fail, warn, ok));
    if (follows('DIRECTORY')) guard('module', () => checkPublished(repoRoot, fail, warn, ok));
    if (follows('DESIGN')) guard('design', () => checkDesign(repoRoot, surface, fail, warn, ok));
    if (follows('CONTENT')) guard('content', () => checkContent(repoRoot, m, fail));
    ok('repository', `${m.id} ${m.version}: ${standards.join(', ') || 'no standards'}`);
  } else if (!repoRoot && !scopes.length && !isWorkspace(from)) fail('scope', 'nothing to check: no station.json, no STATION.md, and no .station/ reachable from here');
  // A folder without a manifest has no repository rules to meet. Say so, so `green` is not read as a layout that passed.
  else if (!repoRoot && scopes[0]?.scope === 'project') warn('repository', 'no station.json here: the folder was checked, the repository was not');
  const projectRoot = scopes.find((x) => x.scope === 'project')?.root;
  for (const s of scopes) {
    const own = s.root === repoRoot;
    if (!own || follows('DIRECTORY')) guard('folder', () => checkFolder(s, fail, warn, ok, projectRoot));
    if (s.scope === 'project' && (!own || follows('WORK'))) guard('work', () => checkWork(s.root, folderOf(s.root), own ? m?.version : readManifest(s.root)?.version, fail, ok));
  }

  const green = failures.length === 0;
  const badges = opts.badges && m ? writeBadges(repoRoot, m, level, standards, green) : [];
  const lines = [
    ...fixed.map((f) => `fixed ${f}`),
    ...badges.map((f) => `wrote ${f}`),
    ...passes.map((p) => `ok    ${p.area.padEnd(10)} ${p.msg}`),
    ...warnings.map((w) => `warn  ${w.area.padEnd(10)} ${w.msg}`),
    ...failures.map((f) => `FAIL  ${f.area.padEnd(10)} ${f.msg}`),
    green ? `green (level ${level})` : `red: ${failures.length} failure${failures.length === 1 ? '' : 's'}`,
  ];
  return { ok: green, level, standards, root: repoRoot, scopes: scopes.map((s) => s.scope), fixed, badges, failures, warnings, passes, lines, exitCode: green ? 0 : 1 };
}
