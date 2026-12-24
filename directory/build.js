#!/usr/bin/env node
// Builds directory/index.json from standards/, modules/, and directory/apps.json. Nothing else lists modules (ADR 0003).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PKG, STANDARDS_DIR, MODULES_DIR, DIRECTORY_INDEX, STANDARD } from '../src/lib/paths.js';
import { ls, lsDirs, read, readJson, writeJson } from '../src/lib/fs.js';
import { STANDARDS, assetTypeOf, kindOf, readManifest } from '../src/lib/manifest.js';
import { splitFrontmatter, parseYaml } from '../src/lib/yaml.js';

// A package's scope is the GitHub organization of the repository that publishes it.
export const REPOSITORY = 'github.com/stationprotocol/station';
const SCOPE = `@${REPOSITORY.split('/')[1]}`;

export function buildIndex() {
  const standards = STANDARDS.filter((id) => ls(STANDARDS_DIR).includes(`${id}.md`)).map((id) => {
    const { yaml } = splitFrontmatter(read(path.join(STANDARDS_DIR, `${id}.md`)));
    return { id, version: String(parseYaml(yaml).version), path: `standards/${id}.md` };
  });
  const modules = lsDirs(MODULES_DIR).map((id) => {
    const m = readManifest(path.join(MODULES_DIR, id)) || {};
    const kind = kindOf(id);
    return { id, name: m.name, purpose: m.purpose, kind, ...(kind === 'asset' ? { type: assetTypeOf(m) } : {}), version: m.version, status: m.status, standard: m.standard, requires: m.requires, provides: m.provides, ...(m.schedules ? { schedules: m.schedules } : {}), package: `${SCOPE}/${id}`, source: `${REPOSITORY}/modules/${id}` };
  });
  // An app is listed after review, and is never installed with `station add`.
  const { apps } = readJson(path.join(PKG, 'directory', 'apps.json'));
  return { generator: 'directory/build.js', standard: STANDARD, standards, modules, apps };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const index = buildIndex();
  writeJson(DIRECTORY_INDEX, index);
  console.log(`directory/index.json: ${index.standards.length} standards, ${index.modules.length} modules, ${index.apps.length} apps`);
}
