// DESIGN.md format 1.0 (DESIGN §1): YAML frontmatter whose tokens are normative, then a Markdown body
// with no duplicate headings and the core sections in order. Others may sit between them.
import { parseYaml, splitFrontmatter } from './yaml.js';
import { headings } from './content.js';

/** The six shells, the named regions of a screen (DESIGN §9). */
export const SHELLS = ['app', 'browse', 'canvas', 'reading', 'site', 'focus'];
export const CORE = [
  ['Overview', /^overview\b/i], ['Colors', /^colou?rs?\b/i], ['Typography', /^typography\b/i], ['Layout', /^layout\b/i],
  ['Elevation & Depth', /^elevation\b/i], ['Shapes', /^shapes?\b/i], ['Components', /^components?\b/i], ["Do's and Don'ts", /^do'?s and don'?ts\b/i],
];
const CLOSING = [/^assumptions\b/i, /^open questions\b/i];
const NOT_TOKENS = ['version', 'name', 'description', 'themes', 'components'];
const REF = /\{([A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)+)\}/g;
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** The frontmatter text and the body. */
export function splitDesign(text) {
  const { yaml, body } = splitFrontmatter(text);
  return { frontmatter: yaml, body };
}

function strings(v, out = []) {
  if (typeof v === 'string') out.push(v);
  else if (v && typeof v === 'object') for (const x of Object.values(v)) strings(x, out);
  return out;
}

const at = (data, ref) => ref.split('.').reduce((v, k) => (isObj(v) ? v[k] : undefined), data);

export function checkDesignMd(text) {
  const problems = [];
  const { frontmatter, body } = splitDesign(text);
  if (frontmatter === null) return { problems: ['no YAML frontmatter; format 1.0 opens with it'], data: null };
  let data;
  try { data = parseYaml(frontmatter); } catch (e) { return { problems: [`frontmatter: ${e.message}`], data: null }; }
  if (!isObj(data)) return { problems: ['frontmatter is not a map'], data: null };
  if (!data.name) problems.push('frontmatter has no name');
  const unresolved = [...new Set(strings(data).flatMap((s) => [...s.matchAll(REF)].map((m) => m[1])).filter((r) => at(data, r) === undefined))];
  if (unresolved.length) problems.push(`unresolved references: ${unresolved.map((r) => `{${r}}`).join(', ')}`);
  const h2 = headings(body, 2);
  const dup = [...new Set(h2.filter((h, i) => h2.indexOf(h) !== i))];
  if (dup.length) problems.push(`duplicate headings: ${dup.join(', ')}`);
  const found = CORE.map(([name, re]) => [name, h2.findIndex((h) => re.test(h))]);
  for (const [name, i] of found) if (i < 0) problems.push(`no "${name}" section`);
  const present = found.filter(([, i]) => i >= 0);
  for (let k = 1; k < present.length; k++) if (present[k][1] < present[k - 1][1]) problems.push(`sections out of order: "${present[k][0]}" comes before "${present[k - 1][0]}"`);
  const close = h2.findIndex((h) => CLOSING.some((re) => re.test(h)));
  if (close >= 0 && h2.slice(close).some((h) => !CLOSING.some((re) => re.test(h)))) problems.push('Assumptions and Open Questions close the document; nothing follows them');
  return { problems, data };
}

/** Where system.json disagrees with the DESIGN.md it was built from. */
export function compareTokens(data, system) {
  const out = [];
  const tokens = system?.tokens || {};
  for (const [g, v] of Object.entries(data)) {
    if (NOT_TOKENS.includes(g) || !isObj(v)) continue;
    if (!isObj(tokens[g])) { out.push(`DESIGN.md group ${g} is not in system.json`); continue; }
    for (const k of new Set([...Object.keys(v), ...Object.keys(tokens[g])])) {
      if (!(k in tokens[g])) out.push(`DESIGN.md ${g}.${k} is not in system.json`);
      else if (!(k in v)) out.push(`system.json ${g}.${k} is not in DESIGN.md`);
      else if (JSON.stringify(v[k]) !== JSON.stringify(tokens[g][k])) out.push(`system.json ${g}.${k} is ${JSON.stringify(tokens[g][k])}; DESIGN.md says ${JSON.stringify(v[k])}`);
    }
  }
  return out;
}
