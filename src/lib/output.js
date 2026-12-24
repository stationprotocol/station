// Arguments in, one answer out: lines for a person, JSON with --json.
const BOOLEAN = new Set(['json', 'fix', 'help', 'version', 'publish', 'cron', 'launchd', 'github', 'workspace', 'badges', 'record']);

export function parseArgs(argv) {
  const opts = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h') { opts.help = true; continue; }
    if (a === '-v') { opts.version = true; continue; }
    if (!a.startsWith('--') || a === '--') { opts._.push(a); continue; }
    const eq = a.indexOf('=');
    if (eq > 0) { opts[a.slice(2, eq)] = a.slice(eq + 1); continue; }
    const key = a.slice(2);
    if (key.startsWith('no-')) { opts[key.slice(3)] = false; continue; }
    const next = argv[i + 1];
    if (BOOLEAN.has(key) || next === undefined || next.startsWith('--')) opts[key] = true;
    else { opts[key] = next; i++; }
  }
  return opts;
}

export function emit(result, opts, write = (s) => process.stdout.write(s)) {
  if (opts.json || !Array.isArray(result.lines)) {
    const { lines, exitCode, ...rest } = result;
    write(JSON.stringify(rest, null, 2) + '\n');
    return;
  }
  if (result.lines.length) write(result.lines.join('\n') + '\n');
}
