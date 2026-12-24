// Runs `station check` with the first Station it finds: $STATION_HOME, a global `station`, then npx.
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
const args = ['check', ...process.argv.slice(2)];
const candidates = [
  ...(process.env.STATION_HOME ? [['node', [join(process.env.STATION_HOME, 'src', 'cli.js'), ...args]]] : []),
  ['station', args],
  ['npx', ['-y', '@stationprotocol/station@1', ...args]],
];
const shell = process.platform === 'win32';
for (const [cmd, a] of candidates) {
  if (spawnSync(cmd, ['--version'], { shell }).status !== 0) continue;
  process.exit(spawnSync(cmd, a, { stdio: 'inherit', shell }).status ?? 1);
}
console.error('no station and no npx found');
process.exit(1);
