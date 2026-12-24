#!/usr/bin/env node
// station — one command: init · add · remove · status · check · where · run
import { parseArgs, emit } from './lib/output.js';
import init from './commands/init.js';
import add from './commands/add.js';
import remove from './commands/remove.js';
import status from './commands/status.js';
import check from './commands/check.js';
import where from './commands/where.js';
import run_ from './commands/run.js';
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { VERSION } from './lib/paths.js';

export const VERBS = { init, add, remove, status, check, where, run: run_ };

const HELP = `station <verb> [args] [--json]

  init     [--scope project|machine|team] [--plugin project]   create a folder at the current scope
  init     --workspace [--owner name]                          a STATION.md and six zones, where a dotfolder is inconvenient
  add      <name>-<kind> | @org/<name>-<kind> | ./path         install a module [--scope s] [--directory url] [--to harness]
  remove   <name>-<kind> [--scope s]                           remove a module
  status   [--publish] [--cron|--launchd|--github]             what is installed, open jobs, last runs; or a scheduler file
  check    [--level 1|2] [--fix] [--badges]                    validate everything; --fix repairs what has one right answer
  where    <place|kind|@agent>                                 resolve a name to a path
  run      @<agent> <routine>                                  print what a run loads, and record the run
`;

export async function run(argv, write = (s) => process.stdout.write(s)) {
  const opts = parseArgs(argv);
  const verb = opts._[0];
  // --version is answered before help: it arrives without a verb.
  if (opts.version) { write(`${VERSION}\n`); return 0; }
  if (!verb || opts.help) { write(HELP); return 0; }
  const fn = VERBS[verb];
  if (!fn) { process.stderr.write(`unknown verb "${verb}"\n${HELP}`); return 2; }
  try {
    const result = await fn(opts);
    emit(result, opts, write);
    return result.exitCode ?? 0;
  } catch (e) {
    if (opts.json) emit({ ok: false, error: e.message }, opts, write); else process.stderr.write(`error: ${e.message}\n`);
    return 1;
  }
}

// Run when this file is the entry point. realpath follows the symlink npm
// writes for a bin, and compares paths rather than URLs, so a space in the
// path or a Windows drive letter does not defeat the test.
const entry = (() => { try { return realpathSync(process.argv[1]); } catch { return null; } })();
if (entry === fileURLToPath(import.meta.url)) {
  run(process.argv.slice(2)).then((code) => process.exit(code));
}
