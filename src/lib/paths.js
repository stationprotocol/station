// Where the package keeps what it ships: standards, modules, templates, the directory index.
import path from 'node:path';
import os from 'node:os';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const PKG = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const VERSION = JSON.parse(readFileSync(path.join(PKG, 'package.json'), 'utf8')).version;
/** What `.station/config.json` records under `standard`. */
export const STANDARD = 'station@1.0.0';
export const STANDARDS_DIR = path.join(PKG, 'standards');
export const MODULES_DIR = path.join(PKG, 'modules');
export const TEMPLATES_DIR = path.join(PKG, 'templates');
export const DIRECTORY_INDEX = path.join(PKG, 'directory', 'index.json');
export const SPONSORS = path.join(PKG, 'directory', 'sponsors.json');
/** Where `add` keeps what it clones or unpacks. */
export const cacheDir = () => process.env.STATION_CACHE || path.join(os.homedir(), '.station', 'cache');
