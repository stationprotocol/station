#!/usr/bin/env node
// Are a repository's development logins documented?
//
//   node tools/logins/check.js <repository> [...]
//
// Reads seed scripts, compose files, env examples, and Makefiles for literals
// that look like a default login: an account address, a password or token
// default, a service credential. Each must appear in docs/guides/dev-logins.md.
// A guide that lists more than the code holds is fine; one that lists less fails.
import fs from 'node:fs';
import path from 'node:path';

const SKIP = new Set(['node_modules', '.git', 'dist', '.archives', 'test', 'tests', 'testdata', 'fixtures', '.github', 'examples', 'docs', 'site', 'public', 'web_src', 'templates', 'options', 'contrib']);
const READ = /(^|\/)(seed[^/]*\.(ts|js|mjs|go|sql)|[^/]*seed[^/]*\.(ts|js|mjs)|(docker-)?compose[^/]*\.ya?ml|\.env\.example|Makefile)$/;
const PATTERNS = [
  /['"`]([a-z0-9._+-]+@[a-z0-9-]+\.station\.center)['"`]/gi,                                   // a seeded account: <role>@<product>.station.center
  /(?:PASSWORD|PASSWD|SECRET|TOKEN|ROOT_USER|ACCESS_KEY|SECRET_KEY)\w*\s*[:=]\s*\$\{\w+:-([^}\s]{4,})\}/g, // ${VAR:-default}
  /(?:POSTGRES_PASSWORD|MINIO_ROOT_USER|MINIO_ROOT_PASSWORD|ADMIN_TOKEN|JWT_SECRET|[A-Z]+_TOKEN_SECRET)\s*[:=]\s*['"]?([A-Za-z0-9._!-]{4,})['"]?\s*$/gm,
  /(?:password|hashPassword)\s*(?:=|\(|\?\?)\s*['"]([^'"$\s]{6,})['"]/g,                     // a seeded password
];
const NOT_LOGINS = /^(you|ada|contact|noreply|hello|ops)@/i; // examples, contacts, and sample records

function* files(dir, root = dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP.has(e.name)) yield* files(path.join(dir, e.name), root); }
    else { const rel = path.relative(root, path.join(dir, e.name)); if (READ.test(rel)) yield rel; }
  }
}

export function undocumented(repo) {
  const guidePath = path.join(repo, 'docs', 'guides', 'dev-logins.md');
  if (!fs.existsSync(guidePath)) return { guide: false, found: [], missing: [] };
  const guide = fs.readFileSync(guidePath, 'utf8');
  const found = new Map();
  for (const rel of files(repo)) {
    const text = fs.readFileSync(path.join(repo, rel), 'utf8');
    for (const re of PATTERNS) for (const m of text.matchAll(re)) if (!NOT_LOGINS.test(m[1])) found.set(m[1], rel);
  }
  return { guide: true, found: [...found], missing: [...found].filter(([v]) => !guide.includes(v)) };
}

if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  let bad = 0;
  for (const repo of process.argv.slice(2)) {
    const r = undocumented(repo); const name = path.basename(path.resolve(repo));
    if (!r.guide) { console.log(`FAIL  ${name}: no docs/guides/dev-logins.md`); bad++; continue; }
    for (const [v, rel] of r.missing) { console.log(`FAIL  ${name}: \`${v}\` (${rel}) is not in the guide`); bad++; }
    if (!r.missing.length) console.log(`ok    ${name}: ${r.found.length} default${r.found.length === 1 ? '' : 's'} in code, all documented`);
  }
  process.exit(bad ? 1 : 0);
}
