import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { run } from '../src/cli.js';

/** A fresh machine root in a temp dir, with STATION_ROOT pointed at it. */
export function tmpMachine() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'station-'));
  const root = path.join(dir, 'Station');
  fs.mkdirSync(root);
  process.env.STATION_ROOT = root;
  return { dir, root, cleanup: () => fs.rmSync(dir, { recursive: true, force: true }) };
}

/** Run a verb and capture its JSON result. */
export async function station(argv) {
  let out = '';
  const code = await run([...argv, '--json'], (s) => { out += s; });
  return { code, result: out ? JSON.parse(out) : null };
}
