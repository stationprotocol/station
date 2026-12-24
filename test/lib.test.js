import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lintMarkdown, headings } from '../src/lib/content.js';
import { validateModule, validateRepo } from '../src/lib/manifest.js';
import { tokensToCss, resolveSystem } from '../src/lib/tokens.js';
import { buildIndex } from '../directory/build.js';
import { handle } from '../src/mcp/server.js';

test('content lint flags vague headings and filler but not quoted terms', () => {
  const p = lintMarkdown('# T\n\n## Overview\n\nIn order to go.\n\nUse `simply` here.\n', 'f.md');
  assert.equal(p.length, 2);
  assert.match(p[0], /vague heading/);
  assert.match(p[1], /in order to/);
  assert.deepEqual(headings('## A\n## B\n', 2), ['A', 'B']);
});

test('manifest validation', () => {
  assert.deepEqual(validateModule({ id: 'x-skill', name: 'x', purpose: 'p', version: '1.0.0', standard: 'WORK', status: 'stable', requires: [], provides: [] }, 'x-skill'), []);
  assert.ok(validateModule({ id: 'x-thing' }, 'x-thing').some((m) => /skill, agent, connector, plugin, asset/.test(m)));
  assert.ok(validateModule({ id: 'x-agent', name: 'x', purpose: 'p', version: '1.0.0', standard: 'WORK', status: 'stable', requires: [], provides: [] }, 'x-agent').some((m) => /schedules/.test(m)));
  assert.ok(validateRepo({ id: 'a', name: 'a', purpose: 'p', version: 'v1', status: 'draft', landing: '' }).length >= 3);
});

test('tokens.css is deterministic and carries a header', () => {
  const css = tokensToCss({ color: { text: '#000000' }, size: { 1: '1rem' } });
  assert.match(css, /^\/\* generated/);
  assert.match(css, /--color-text: #000000;/);
  assert.match(css, /--size-1: 1rem;/);
});

test('the directory index is stable across two builds', () => {
  const a = buildIndex(), b = buildIndex();
  assert.deepEqual(a, b);
  assert.equal(a.standards.length, 5);
  assert.ok(a.modules.find((m) => m.id === 'work-agent').schedules.length);
});

test('mcp lists its tools with annotations', async () => {
  let out = '';
  const orig = process.stdout.write.bind(process.stdout);
  process.stdout.write = (s) => { out += s; return true; };
  try { await handle({ jsonrpc: '2.0', id: 1, method: 'tools/list' }); } finally { process.stdout.write = orig; }
  const tools = JSON.parse(out).result.tools;
  assert.equal(tools.length, 7);
  assert.equal(tools.find((t) => t.name === 'station_remove').annotations.destructiveHint, true);
});

test('a design system resolves references, themes, and per-repository overrides', () => {
  const system = {
    id: 'demo-system', version: '1',
    prefix: { colors: 'color', spacing: '' },
    tokens: { colors: { primary: 'black', focus: '{colors.primary}' }, spacing: { 's-1': '4px' } },
    themes: { dark: { primary: 'white' } },
  };
  const plain = resolveSystem(system);
  assert.equal(plain['color-focus'], 'black', 'a reference resolves to its target value');
  assert.equal(plain['s-1'], '4px', 'an empty prefix emits a bare custom property');
  assert.equal(plain.themes.dark['color-primary'], 'white', 'a theme overrides by role name, prefixed');

  const themed = resolveSystem(system, { tokens: { colors: { primary: 'navy' } } });
  assert.equal(themed['color-focus'], 'navy', 'an override is merged before references resolve');

  const css = tokensToCss(plain);
  assert.ok(!/[{]colors\./.test(css), 'no unresolved reference reaches the stylesheet');
  assert.ok(css.includes('[data-theme="dark"]'), 'a theme emits its own block');

  assert.throws(() => resolveSystem({ prefix: {}, tokens: { a: { x: '{a.y}' } } }), /does not resolve/);
  assert.throws(() => resolveSystem({ prefix: {}, tokens: { a: { x: '{a.x}' } } }), /cycle/);
});

test('a connector lists its server, permissions, hosts, and credential names, and never a credential', () => {
  const c = { id: 'calendar-connector', name: 'c', purpose: 'p', version: '1.0.0', standard: 'WORK', status: 'active', requires: [], provides: [], server: 'https://mcp.example.org', permissions: ['read'], hosts: ['mcp.example.org'], credentials: ['CALENDAR_TOKEN'] };
  assert.deepEqual(validateModule(c, c.id), []);
  assert.match(validateModule({ ...c, server: undefined, hosts: undefined }, c.id).join(), /names its server.*lists its hosts/);
  assert.match(validateModule({ ...c, credentials: ['sk-live-abc123'] }, c.id).join(), /names such as CALENDAR_TOKEN, never values/);
});

test('a tool annotated as read cannot be handed an argument that writes', async () => {
  const { spawnSync } = await import('node:child_process');
  const { PKG } = await import('../src/lib/paths.js');
  const r = spawnSync('node', [`${PKG}/src/mcp/server.js`], { input: `${JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'station_check', arguments: { cwd: PKG, fix: true, badges: true } } })}\n`, encoding: 'utf8' });
  const out = JSON.parse(JSON.parse(r.stdout).result.content[0].text);
  assert.deepEqual([out.fixed, out.badges], [[], []]);
});
