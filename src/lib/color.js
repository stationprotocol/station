// Colour for the contrast audit (DESIGN §6): hex, rgb(), and OKLCH to sRGB, and WCAG 2 contrast.
// Only a solid colour is audited; one with alpha below 1 depends on what is under it and is skipped.

const clamp = (x) => Math.min(1, Math.max(0, x));
const encode = (x) => (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055);
const decode = (x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
const NAMED = { black: '#000000', white: '#ffffff' };

const num = (s, scale = 1) => (s.endsWith('%') ? (parseFloat(s) / 100) * scale : parseFloat(s));
const opaque = (a) => a === undefined || num(a) >= 1;

function oklch(L, C, H) {
  const h = (H * Math.PI) / 180, a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return {
    r: clamp(encode(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s)),
    g: clamp(encode(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s)),
    b: clamp(encode(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)),
  };
}

/** A solid colour as { r, g, b } in 0..1, or null. */
export function parseColor(value) {
  const s = String(value ?? '').trim().toLowerCase();
  if (NAMED[s]) return parseColor(NAMED[s]);
  let m = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(s);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    if (h.length === 8 && parseInt(h.slice(6), 16) < 255) return null;
    return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 };
  }
  m = /^(rgba?|oklch)\(\s*([^)]*)\)$/.exec(s);
  if (!m) return null;
  const [main, alpha] = m[2].split('/').map((x) => x.trim());
  const parts = main.split(/[\s,]+/).filter(Boolean);
  let a = alpha;
  if (m[1].startsWith('rgb') && parts.length === 4) a = parts.pop();
  if (parts.length !== 3 || !opaque(a) || parts.some((p) => Number.isNaN(parseFloat(p)))) return null;
  if (m[1] === 'oklch') return oklch(num(parts[0]), num(parts[1], 0.4), parseFloat(parts[2]));
  const [r, g, b] = parts.map((p) => clamp(num(p, 255) / 255));
  return { r, g, b };
}

export const toHex = (c) => `#${[c.r, c.g, c.b].map((x) => Math.round(clamp(x) * 255).toString(16).padStart(2, '0')).join('').toUpperCase()}`;
export const luminance = (c) => 0.2126 * decode(c.r) + 0.7152 * decode(c.g) + 0.0722 * decode(c.b);
export function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** The pairs every page is held to, by portable name: text 4.5:1, control boundaries and focus 3:1. */
export const PAIRS = [
  ['color-text', 'color-page', 4.5],
  ['color-text', 'color-panel', 4.5],
  ['color-muted', 'color-page', 4.5],
  ['color-link', 'color-page', 4.5],
  ['color-focus', 'color-page', 3],
];

/** Audit a flat token set in every theme it declares. A pair whose token is absent is not audited; one that is not a solid colour is skipped. */
export function auditContrast(tokens, extra = []) {
  const { themes = {}, ...base } = tokens || {};
  const names = Object.keys(themes).length ? Object.keys(themes) : ['default'];
  const out = { checked: 0, skipped: 0, failures: [], themes: names };
  const seen = new Set();
  const pairs = [...PAIRS, ...extra].filter(([f, b]) => { const k = `${f}|${b}`; if (seen.has(k)) return false; seen.add(k); return true; });
  for (const theme of names) {
    const t = { ...base, ...(themes[theme] || {}) };
    for (const [fg, bg, min = 4.5] of pairs) {
      if (t[fg] === undefined || t[bg] === undefined) continue;
      const a = parseColor(t[fg]), b = parseColor(t[bg]);
      if (!a || !b) { out.skipped++; continue; }
      out.checked++;
      const ratio = contrast(a, b);
      if (ratio < min) out.failures.push(`${theme}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1, needs ${min}:1`);
    }
  }
  return out;
}
