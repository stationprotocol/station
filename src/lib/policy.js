// The FiftyTwo Software policy fields (POLICY.md). Each is read only when a manifest sets it; outside adopters set none.
import path from 'node:path';
import { exists, ls, read, readJson, write, isDir } from './fs.js';
import { SPONSORS, VERSION } from './paths.js';
import { headings } from './content.js';

export const POLICY_FIELDS = ['organization', 'role', 'tier', 'sponsor', 'formerly', 'distribution'];
export const TIERS = ['open', 'internal'];
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const REPO = /^[\w.-]+\/[\w.-]+$/;

export function validatePolicy(m) {
  const p = [];
  if (m.organization !== undefined && !SLUG.test(String(m.organization))) p.push(`organization "${m.organization}" is not a GitHub organization name`);
  if (m.role !== undefined && !SLUG.test(String(m.role))) p.push(`role "${m.role}" is not lowercase words joined by hyphens`);
  if (m.tier !== undefined && !TIERS.includes(m.tier)) p.push(`tier "${m.tier}" is not one of ${TIERS.join(', ')}`);
  if (m.sponsor !== undefined && m.sponsor !== null && !SLUG.test(String(m.sponsor))) p.push('sponsor is an id from sponsors.json, "inherit", or null');
  if (m.tier === 'internal' && m.sponsor !== null) p.push('an internal repository sets sponsor to null');
  if (m.formerly !== undefined && (!Array.isArray(m.formerly) || m.formerly.some((n) => typeof n !== 'string' || !n))) p.push('formerly is not a list of names');
  const d = m.distribution;
  if (d !== undefined) {
    if (!d || typeof d !== 'object' || Array.isArray(d)) p.push('distribution is not an object');
    else for (const k of ['internal', 'github']) if (d[k] !== undefined && !REPO.test(d[k])) p.push(`distribution.${k} "${d[k]}" is not owner/name`);
  }
  return p;
}

// Sponsors. The block between the two markers is written by `check --fix` from directory/sponsors.json.
const OPEN = '<!-- station:sponsor -->', CLOSE = '<!-- /station:sponsor -->';
const BLOCK = /<!-- station:sponsor -->[\s\S]*?<!-- \/station:sponsor -->/;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const isCurrent = (s, today) => (!s.start || s.start <= today) && (!s.end || today <= s.end);

/** The sponsor a manifest resolves to today: a row of sponsors.json, or null for an open slot. */
export function sponsorFor(m, sponsors, today = new Date().toISOString().slice(0, 10)) {
  const row = m.sponsor === 'inherit' ? sponsors.find((s) => isCurrent(s, today) && (s.scope === m.organization || s.scope === '*')) : sponsors.find((s) => s.id === m.sponsor);
  return row && isCurrent(row, today) ? row : null;
}

export function sponsorBlock(m, sponsors, { html = false, today } = {}) {
  let line;
  if (m.sponsor === null) line = 'No sponsor is recorded.';
  else {
    const s = sponsorFor(m, sponsors, today);
    if (!s) line = 'This sponsor slot is open.';
    else line = html ? `<a href="${esc(s.url)}">${esc(s.name)}</a>${s.line ? ` · ${esc(s.line)}` : ''}` : `[**${s.name}**](${s.url})${s.line ? ` · ${s.line}` : ''}`;
  }
  return `${OPEN}\n${line}\n${CLOSE}`;
}

const readSponsors = () => (exists(SPONSORS) ? readJson(SPONSORS).sponsors || [] : []);
const sponsorFiles = (root, surface) => ['README.md', ...(surface ? [path.join(surface, 'index.html')] : [])].filter((f) => exists(path.join(root, f)));

/** Problems with the sponsor block; with `fix`, writes the block and returns the files written instead. */
export function sponsor(root, m, surface, fix = false) {
  if (m.sponsor === undefined) return [];
  const sponsors = readSponsors(), out = [];
  if (!fix && m.sponsor !== null && m.sponsor !== 'inherit' && !sponsors.some((s) => s.id === m.sponsor)) out.push(`sponsor "${m.sponsor}" is not in directory/sponsors.json`);
  for (const f of sponsorFiles(root, surface)) {
    const p = path.join(root, f), text = read(p), html = f.endsWith('.html');
    const want = sponsorBlock(m, sponsors, { html });
    const have = BLOCK.exec(text)?.[0];
    if (have === want) continue;
    if (!have) {
      // Null needs no block, and a page without the markers has not given the block a place.
      if (html || m.sponsor === null) continue;
      if (headings(text, 2).includes('Sponsor')) { if (!fix) out.push(`${f} § Sponsor has no ${OPEN} block`); continue; }
      if (fix) { write(p, `${text.trimEnd()}\n\n## Sponsor\n\n${want}\n`); out.push(`${f} sponsor block added`); } else out.push(`${f} has no sponsor block; run \`station check --fix\``);
      continue;
    }
    if (fix) { write(p, text.replace(BLOCK, () => want)); out.push(`${f} sponsor block regenerated`); } else out.push(`${f} sponsor block drifted; run \`station check --fix\``);
  }
  return out;
}

// Badges. Local files, so a README view is never logged by a third party.
const BADGES = path.join('docs', 'badges');
const width = (s) => Math.round(String(s).length * 6.6) + 14;
function badge(label, value) {
  const a = width(label), b = width(value);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${a + b}" height="20" role="img" aria-label="${esc(label)}: ${esc(value)}">
<!-- generated by station check --badges; do not edit -->
<rect width="${a + b}" height="20" rx="3" fill="#121212"/><rect x="${a}" width="${b}" height="20" rx="3" fill="#ededed"/>
<g font-family="system-ui,sans-serif" font-size="11" text-anchor="middle"><text x="${a / 2}" y="14" fill="#ffffff">${esc(label)}</text><text x="${a + b / 2}" y="14" fill="#121212">${esc(value)}</text></g>
</svg>
`;
}

/** The badges the manifest alone determines. `check.svg` also needs a result, so only `--badges` writes it. */
const badgesOf = (m, level, standards) => ({
  'level.svg': badge('station', `level ${level}`), 'version.svg': badge('version', m.version), 'tier.svg': badge('tier', m.tier || 'open'),
  'standards.svg': badge('standards', standards.join(' ')), 'verified.svg': badge('verified with', `station ${VERSION}`),
});

export function writeBadges(root, m, level, standards, green) {
  const all = { ...badgesOf(m, level, standards), 'check.svg': badge('station check', green ? 'green' : 'red') };
  for (const [f, svg] of Object.entries(all)) write(path.join(root, BADGES, f), svg);
  return Object.keys(all).sort().map((f) => path.join(BADGES, f));
}

/** `verified.svg` names the Station that wrote it, which a newer Station does not make untrue; it only has to be there. */
export function badgeProblems(root, m, level, standards) {
  const dir = path.join(root, BADGES);
  if (!isDir(dir) || !ls(dir).includes('level.svg')) return [];
  return Object.entries(badgesOf(m, level, standards)).filter(([f, svg]) => !exists(path.join(dir, f)) || (f !== 'verified.svg' && read(path.join(dir, f)) !== svg)).map(([f]) => `docs/badges/${f} drifted; run \`station check --badges\``);
}

/** Files a person reads, where a retired name may not appear. */
const RENDERED = /\.(html|tsx|jsx|vue|svelte|astro)$/;
const SKIP = new Set(['node_modules', 'dist', 'build', '.git', 'coverage', 'storybook-static']);
export function formerNames(root, names, surface) {
  const hits = [];
  const visit = (dir) => {
    for (const e of ls(dir)) {
      if (SKIP.has(e)) continue;
      const p = path.join(dir, e);
      if (isDir(p)) { visit(p); continue; }
      if (!RENDERED.test(e)) continue;
      // In a component, only what reaches the screen counts: text between tags, and the attributes a person reads or hears.
      const raw = read(p);
      const text = e.endsWith('.html') ? raw : [...raw.matchAll(/>([^<>{}]+)</g), ...raw.matchAll(/\b(?:title|alt|aria-label|placeholder|label)=["']([^"']+)["']/g)].map((x) => x[1]).join('\n');
      for (const n of names) if (new RegExp(`(^|[^A-Za-z])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^A-Za-z]|$)`).test(text)) hits.push(`${path.relative(root, p)} says "${n}"`);
    }
  };
  for (const d of new Set(['apps', 'src', 'web', ...(surface ? [surface] : [])])) visit(path.join(root, d));
  return hits;
}
