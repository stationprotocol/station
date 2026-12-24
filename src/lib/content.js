// CONTENT, the parts a program can hold a file to: headings that name content, and no filler.
const VAGUE = ['overview', 'introduction', 'miscellaneous', 'notes', 'other', 'details'];
const FILLER = ['simply', 'basically', 'in order to', 'it is important to note', 'please note', 'as mentioned above'];
const FILLER_RE = FILLER.map((f) => [f, new RegExp(`\\b${f.replace(/ /g, '\\s+')}\\b`, 'i')]);

/** Lines outside fenced code, frontmatter, and HTML comments, with their numbers. */
function prose(text) {
  const out = [];
  let fence = null, comment = false;
  const lines = String(text).split('\n');
  let start = 0;
  if (lines[0] === '---') { const end = lines.indexOf('---', 1); if (end > 0) start = end + 1; }
  for (let i = start; i < lines.length; i++) {
    const line = lines[i];
    const f = /^\s*(`{3,}|~{3,})/.exec(line);
    if (fence) { if (f && f[1][0] === fence[0] && f[1].length >= fence.length) fence = null; continue; }
    if (f) { fence = f[1]; continue; }
    let l = line;
    if (comment) { const end = l.indexOf('-->'); if (end < 0) continue; l = l.slice(end + 3); comment = false; }
    l = l.replace(/<!--[\s\S]*?-->/g, '');
    const open = l.indexOf('<!--');
    if (open >= 0) { l = l.slice(0, open); comment = true; }
    out.push({ n: i + 1, line: l });
  }
  return out;
}

/** The text of every heading at one level, in order. */
export function headings(text, level) {
  const re = new RegExp(`^#{${level}}\\s+(.+?)\\s*#*\\s*$`);
  return prose(text).map(({ line }) => re.exec(line)?.[1]).filter(Boolean);
}

export function lintMarkdown(text, file = '') {
  const at = (n) => (file ? `${file}:${n}` : `line ${n}`);
  const problems = [];
  for (const { n, line } of prose(text)) {
    const h = /^#{1,6}\s+(.+?)\s*#*\s*$/.exec(line);
    if (h) {
      const name = h[1].replace(/^[\d.]+\s+/, '').replace(/[:.]$/, '').trim().toLowerCase();
      if (VAGUE.includes(name)) problems.push(`${at(n)}: vague heading "${h[1]}"; name what the section holds`);
    }
    const plain = line.replace(/`[^`]*`/g, '').replace(/\]\([^)]*\)/g, ']');
    for (const [word, re] of FILLER_RE) if (re.test(plain)) problems.push(`${at(n)}: filler "${word}"; remove it`);
  }
  return problems;
}
