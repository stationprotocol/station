// Hooks: a command `check` runs and reads. The lineage hook is `gitbase-interop diverge`, or `hooks.lineage` in config.json.
import { spawnSync } from 'node:child_process';

/** Run a command (an argv list, or a string for the shell). A command that is not installed says so. */
export function runHook(command, cwd, env = {}) {
  const opts = { cwd, env: { ...process.env, ...env }, encoding: 'utf8', timeout: 60000 };
  const r = Array.isArray(command) ? spawnSync(command[0], command.slice(1), opts) : spawnSync(command, { ...opts, shell: true });
  if (r.error?.code === 'ENOENT' || (!Array.isArray(command) && r.status === 127)) return { missing: true };
  if (r.error) return { code: -1, stdout: '', output: r.error.message };
  return { code: r.status ?? -1, stdout: r.stdout || '', output: `${r.stdout || ''}${r.stderr || ''}` };
}

const NOT_VERIFIABLE = /is required|token|network|could not connect|connection refused|resolve host|unauthori[sz]ed|timed? ?out/i;
const firstLine = (s) => String(s || '').trim().split('\n')[0];

function jsonOf(stdout) {
  const s = String(stdout || '').trim();
  try { return JSON.parse(s); } catch {}
  const at = s.indexOf('{');
  try { return at >= 0 ? JSON.parse(s.slice(at)) : null; } catch { return null; }
}

/**
 * The verdict of a lineage run. `gitbase-interop diverge --json` exits 0 whether or not the
 * repositories have diverged, so `converged` in its JSON decides. A hook that prints no JSON is read by its exit code.
 */
export function readLineage(r) {
  if (r.missing) return { state: 'unverified', detail: 'is not installed' };
  const doc = jsonOf(r.stdout);
  if (doc && typeof doc === 'object' && 'converged' in doc) {
    if (doc.converged === true || doc.converged === 'true') return { state: 'converged', detail: '' };
    const refs = [...(doc.branches || []), ...(doc.tags || [])].filter((x) => x && (x.State ?? x.state) !== 'same').map((x) => `${x.Name ?? x.name} ${x.State ?? x.state}`);
    return { state: 'diverged', detail: refs.join(', ') || 'the refs differ' };
  }
  if (r.code === 0) return { state: 'converged', detail: '' };
  if (r.code === 1 || NOT_VERIFIABLE.test(r.output)) return { state: 'unverified', detail: firstLine(r.output) || `exited ${r.code}` };
  return { state: 'failed', detail: firstLine(r.output) || `exited ${r.code}` };
}
