// station remove <name>-<kind> [--scope s]
import path from 'node:path';
import { folderOf } from '../lib/scope.js';
import { kindOf } from '../lib/manifest.js';
import { targetScope } from './add.js';
import { exists, rm } from '../lib/fs.js';

export default function remove(opts) {
  const id = opts._[1];
  // The kind and the character set keep the path inside .station/modules/.
  if (!id || !/^[a-z0-9-]+$/.test(id) || !kindOf(id)) throw new Error('usage: station remove <name>-<kind>');
  const target = targetScope(opts, opts.cwd);
  const dest = path.join(folderOf(target.root), 'modules', id);
  if (!exists(dest)) throw new Error(`${id} is not installed at ${target.scope}`);
  rm(dest);
  return { ok: true, id, scope: target.scope, root: target.root, lines: [`removed ${id} from ${target.scope} (${target.root})`] };
}
