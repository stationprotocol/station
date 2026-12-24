// The YAML that DESIGN.md frontmatter and STATION.md use, and nothing more: block maps and lists,
// flow lists and maps, quoted and plain scalars, folded and literal blocks, comments. Anchors,
// aliases, tags, and merge keys are refused rather than misread.

const outside = (n, line) => new Error(`line ${n}: "${line.trim()}" is outside the DESIGN.md subset`);
const indentOf = (s) => /^ */.exec(s)[0].length;
const blank = (s) => /^\s*(#.*)?$/.test(s);

function scalar(s) {
  if (s === '' || s === '~' || s === 'null') return null;
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(s)) return Number(s);
  return s;
}

function unquote(s, n, line) {
  if (s[0] === "'") {
    const m = /^'((?:[^']|'')*)'/.exec(s);
    if (!m) throw outside(n, line);
    return [m[1].replace(/''/g, "'"), s.slice(m[0].length)];
  }
  const m = /^"((?:[^"\\]|\\.)*)"/.exec(s);
  if (!m) throw outside(n, line);
  return [JSON.parse(`"${m[1].replace(/\\'/g, "'")}"`), s.slice(m[0].length)];
}

/** A flow collection or scalar at the start of `s`: [value, rest]. */
function flow(s, n, line) {
  s = s.trimStart();
  if (s[0] === '"' || s[0] === "'") return unquote(s, n, line);
  if (s[0] === '[' || s[0] === '{') {
    const list = s[0] === '[', close = list ? ']' : '}';
    const out = list ? [] : {};
    s = s.slice(1).trimStart();
    while (s[0] !== close) {
      if (!s.length) throw outside(n, line);
      let key;
      if (!list) {
        let k;
        if (s[0] === '"' || s[0] === "'") [k, s] = unquote(s, n, line);
        else { const m = /^([^:,{}[\]]+?)\s*(?=:)/.exec(s); if (!m) throw outside(n, line); k = m[1]; s = s.slice(m[0].length); }
        s = s.trimStart();
        if (s[0] !== ':') throw outside(n, line);
        s = s.slice(1);
        key = k;
      }
      let v;
      [v, s] = flow(s, n, line);
      if (list) out.push(v); else out[key] = v;
      s = s.trimStart();
      if (s[0] === ',') s = s.slice(1).trimStart();
      else if (s[0] !== close) throw outside(n, line);
    }
    return [out, s.slice(1)];
  }
  const m = /^[^,\]}]*/.exec(s);
  return [scalar(m[0].trim()), s.slice(m[0].length)];
}

export function parseYaml(text) {
  const lines = String(text).replace(/\r\n?/g, '\n').split('\n');
  let i = 0;
  const skip = () => { while (i < lines.length && blank(lines[i])) i++; };
  const isItem = (s) => /^\s*-(\s|$)/.test(s);

  function value(rest, n, line, indent) {
    rest = rest.trim();
    if (/^[&*!]/.test(rest) || rest === '---') throw outside(n, line);
    if (rest === '' || rest[0] === '#') return nested(indent);
    const block = /^([|>])([+-]?)\s*(#.*)?$/.exec(rest);
    if (block) return blockScalar(block[1], block[2], indent);
    if (rest[0] === '"' || rest[0] === "'" || rest[0] === '[' || rest[0] === '{') {
      const [v, after] = flow(rest, n, line);
      if (!blank(after)) throw outside(n, line);
      return v;
    }
    return scalar(rest.replace(/\s+#.*$/, '').trim());
  }

  function nested(indent) {
    skip();
    if (i >= lines.length) return null;
    const d = indentOf(lines[i]);
    if (d > indent) return isItem(lines[i]) ? seq(d) : map(d);
    if (d === indent && isItem(lines[i])) return seq(d);
    return null;
  }

  function blockScalar(kind, chomp, indent) {
    const body = [];
    let at = null;
    while (i < lines.length && (lines[i].trim() === '' || indentOf(lines[i]) > indent)) {
      if (lines[i].trim() !== '' && at === null) at = indentOf(lines[i]);
      body.push(lines[i]); i++;
    }
    while (body.length && body[body.length - 1].trim() === '') body.pop();
    const rows = body.map((l) => l.slice(at ?? 0));
    let s = kind === '|' ? rows.join('\n') : rows.reduce((acc, r, k) => (k === 0 ? r : r === '' ? `${acc}\n` : acc.endsWith('\n') ? acc + r : `${acc} ${r}`), '');
    if (chomp !== '-') s += '\n';
    return s;
  }

  function map(indent) {
    const out = {};
    for (;;) {
      skip();
      if (i >= lines.length) break;
      const line = lines[i], n = i + 1, d = indentOf(line);
      if (d < indent || (d === indent && isItem(line))) break;
      if (d > indent || /^\s*---\s*$/.test(line)) throw outside(n, line);
      const m = /^\s*("(?:[^"\\]|\\.)*"|'(?:[^']|'')*'|[^\s#:"'&*!][^:]*?)\s*:(?:\s+(.*)|$)$/.exec(line);
      if (!m) throw outside(n, line);
      const key = /^["']/.test(m[1]) ? unquote(m[1], n, line)[0] : m[1];
      if (key === '<<') throw outside(n, line);
      i++;
      out[key] = value(m[2] || '', n, line, indent);
    }
    return out;
  }

  function seq(indent) {
    const out = [];
    for (;;) {
      skip();
      if (i >= lines.length) break;
      const line = lines[i], n = i + 1, d = indentOf(line);
      if (d !== indent || !isItem(line)) break;
      const rest = line.slice(d + 1);
      if (/^\s*("(?:[^"\\]|\\.)*"|'(?:[^']|'')*'|[^\s#:"'[{&*!|>][^:]*?)\s*:(\s|$)/.test(rest)) {
        lines[i] = ' '.repeat(d + 1) + rest;
        out.push(map(d + 1 + indentOf(rest)));
      } else { i++; out.push(value(rest, n, line, d)); }
    }
    return out;
  }

  skip();
  if (i >= lines.length) return {};
  const top = isItem(lines[i]) ? seq(indentOf(lines[i])) : map(indentOf(lines[i]));
  skip();
  if (i < lines.length) throw outside(i + 1, lines[i]);
  return top;
}

/** A Markdown file's frontmatter and body: { yaml, body }, yaml null when there is none. */
export function splitFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(String(text));
  return m ? { yaml: m[1], body: text.slice(m[0].length) } : { yaml: null, body: String(text) };
}
