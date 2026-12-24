#!/usr/bin/env node
// MCP server over stdio. The same seven verbs, with read / write / destructive annotations. No dependencies.
import { VERBS } from '../cli.js';
import { VERSION } from '../lib/paths.js';

const TOOLS = [
  { name: 'station_status', description: 'Active scopes, installed modules, open jobs, and when each agent last ran.', annotations: { readOnlyHint: true, destructiveHint: false }, inputSchema: { type: 'object', properties: { cwd: { type: 'string' } } } },
  { name: 'station_check', description: 'Validate manifests, layout, the active standards, templates, and drift. Repairs nothing.', annotations: { readOnlyHint: true, destructiveHint: false }, inputSchema: { type: 'object', properties: { cwd: { type: 'string' }, level: { type: 'integer', enum: [1, 2] } } } },
  { name: 'station_where', description: 'Resolve a zone, a kind, or an @agent to a path.', annotations: { readOnlyHint: true, destructiveHint: false }, inputSchema: { type: 'object', properties: { name: { type: 'string' }, cwd: { type: 'string' } }, required: ['name'] } },
  { name: 'station_run', description: 'What a routine run loads: BRIEF, RULES, the routine, skills, templates. Records the run time.', annotations: { readOnlyHint: false, destructiveHint: false }, inputSchema: { type: 'object', properties: { agent: { type: 'string' }, routine: { type: 'string' }, cwd: { type: 'string' } }, required: ['agent', 'routine'] } },
  { name: 'station_init', description: 'Create a .station/ folder at a scope; optionally the Level 2 project layout.', annotations: { readOnlyHint: false, destructiveHint: false }, inputSchema: { type: 'object', properties: { cwd: { type: 'string' }, scope: { type: 'string', enum: ['project', 'machine', 'team'] }, plugin: { type: 'string', enum: ['project'], description: 'Write the Level 2 repository layout, leaving existing files alone.' } } } },
  { name: 'station_add', description: 'Install a module by <name>-<kind>, @org/<name>-<kind>, or a local path.', annotations: { readOnlyHint: false, destructiveHint: false }, inputSchema: { type: 'object', properties: { id: { type: 'string' }, cwd: { type: 'string' }, scope: { type: 'string' }, directory: { type: 'string', description: 'A directory index to install from.' }, to: { type: 'string', enum: ['openclaw', 'hermes', 'claude', 'agents'], description: 'Install a skill into this harness instead of a .station/ folder.' } }, required: ['id'] } },
  { name: 'station_remove', description: 'Remove an installed module.', annotations: { readOnlyHint: false, destructiveHint: true }, inputSchema: { type: 'object', properties: { id: { type: 'string' }, cwd: { type: 'string' }, scope: { type: 'string' } }, required: ['id'] } },
];

const PROTOCOLS = ['2025-06-18', '2025-03-26', '2024-11-05']; // tools over stdio are the same in all three

async function call(name, args = {}) {
  const tool = TOOLS.find((t) => t.name === name);
  if (!tool) throw new Error(`unknown tool ${name}`);
  const verb = name.replace(/^station_/, '');
  const fn = VERBS[verb];
  // Only declared arguments pass, so a tool annotated as read cannot be handed --fix or --publish.
  args = Object.fromEntries(Object.entries(args).filter(([k]) => k in tool.inputSchema.properties));
  const positional = { where: [verb, args.name], add: [verb, args.id], remove: [verb, args.id], run: [verb, args.agent, args.routine] }[verb] || [verb];
  const result = await fn({ ...args, _: positional, json: true });
  delete result.lines;
  return result;
}

const reply = (id, result) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result }) + '\n');
const fail = (id, code, message) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, error: { code, message } }) + '\n');

export async function handle(msg) {
  const { id, method, params } = msg;
  // Answer in the client's protocol version when it is one this server speaks; otherwise offer the newest it does.
  if (method === 'initialize') return reply(id, { protocolVersion: PROTOCOLS.includes(params?.protocolVersion) ? params.protocolVersion : PROTOCOLS[0], capabilities: { tools: {} }, serverInfo: { name: 'station', version: VERSION } });
  if (method === 'notifications/initialized' || method === 'ping') return id !== undefined ? reply(id, {}) : undefined;
  if (method === 'tools/list') return reply(id, { tools: TOOLS });
  if (method === 'tools/call') {
    try {
      const r = await call(params.name, params.arguments);
      return reply(id, { content: [{ type: 'text', text: JSON.stringify(r, null, 2) }], isError: r.ok === false });
    } catch (e) { return reply(id, { content: [{ type: 'text', text: e.message }], isError: true }); }
  }
  if (id !== undefined) fail(id, -32601, `method not found: ${method}`);
}

if (process.argv[1] && /server\.js$|station-mcp$/.test(process.argv[1])) {
  let buf = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', async (chunk) => {
    buf += chunk;
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (!line) continue;
      try { await handle(JSON.parse(line)); } catch (e) { fail(null, -32700, e.message); }
    }
  });
}
