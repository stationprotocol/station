// Tokens: a system's groups resolved to one flat set of custom properties, then tokens.css.
// Order is system, then brand, then overrides (DESIGN §10). References are `{group.token}`.

/** The names a page reads. Every system maps each one onto its own roles (ADR 0005). */
export const PORTABLE = [
  'color-page', 'color-panel', 'color-surface-2', 'color-text', 'color-muted', 'color-rule', 'color-outline', 'color-focus', 'color-link', 'color-accent',
  'font-body', 'font-code', 'weight-regular', 'weight-heavy', 'leading-body', 'leading-tight',
  'size-1', 'size-2', 'size-3', 'size-4', 'space-1', 'space-2', 'space-3', 'space-4', 'space-5', 'space-6', 'radius-1', 'duration-1', 'z-nav',
];
export const HEADER = '/* generated from tokens.json by station — do not edit */';

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const REF = /\{([A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)+)\}/g;
const WHOLE = /^\{([A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)+)\}$/;
const sortKeys = (o) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));

/** Nested groups to one level of names joined by `-`; `themes` is flattened per theme and kept apart. */
export function flattenTokens(tokens) {
  const flat = (o, pre = '', out = {}) => {
    for (const [k, v] of Object.entries(o || {})) {
      const name = pre ? `${pre}-${k}` : k;
      if (isObj(v)) flat(v, name, out); else out[name] = v;
    }
    return out;
  };
  const { themes, ...base } = tokens || {};
  const out = flat(base);
  if (isObj(themes)) out.themes = Object.fromEntries(Object.entries(themes).map(([t, v]) => [t, flat(v)]));
  return out;
}

const prop = (k) => (k === 'color-scheme' ? k : `--${k}`);
const block = (sel, flat) => `${sel} {\n${Object.entries(flat).map(([k, v]) => `  ${prop(k)}: ${v};`).join('\n')}${Object.keys(flat).length ? '\n' : ''}}\n`;

export function tokensToCss(tokens) {
  const { themes = {}, ...base } = flattenTokens(tokens);
  return [`${HEADER}\n${block(':root', base)}`, ...Object.entries(themes).map(([t, v]) => block(`[data-theme="${t}"]`, v))].join('\n');
}

/** A resolver over a system's groups: `{group.token}` becomes that token's value, found or failing loudly. */
function resolver(groups) {
  const done = new Map();
  const get = (ref, stack) => {
    if (done.has(ref)) return done.get(ref);
    if (stack.includes(ref)) throw new Error(`cycle: ${[...stack, ref].map((r) => `{${r}}`).join(' → ')}`);
    let v = groups;
    for (const part of ref.split('.')) v = isObj(v) ? v[part] : undefined;
    if (v === undefined) throw new Error(`{${ref}} does not resolve${stack.length ? ` (from {${stack[stack.length - 1]}})` : ''}`);
    const out = value(v, [...stack, ref]);
    done.set(ref, out);
    return out;
  };
  const value = (v, stack = []) => {
    if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, value(x, stack)]));
    if (typeof v !== 'string') return v;
    const whole = WHOLE.exec(v);
    if (whole) return get(whole[1], stack);
    return v.replace(REF, (_, ref) => { const r = get(ref, stack); if (isObj(r)) throw new Error(`{${ref}} is a composite and cannot sit inside a value`); return String(r); });
  };
  return { value, get };
}

const merge = (a = {}, b = {}) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b || {})) out[k] = isObj(v) && isObj(out[k]) ? { ...out[k], ...v } : v;
  return out;
};

/** One theme's roles: a key that names a role takes that role's group; any other is a colour name. */
function applyTheme(groups, theme, prefixOf) {
  const out = Object.fromEntries(Object.entries(groups).map(([g, v]) => [g, isObj(v) ? { ...v } : v]));
  const extra = {};
  const order = ['colors', ...Object.keys(groups).filter((g) => g !== 'colors')];
  const colour = prefixOf('colors');
  for (const [k, v] of Object.entries(theme || {})) {
    const g = order.find((x) => isObj(out[x]) && k in out[x]);
    if (g) out[g][k] = v;
    else extra[colour && !k.startsWith(`${colour}-`) ? `${colour}-${k}` : k] = v;
  }
  return { groups: out, extra };
}

function flatOf(groups, system, brandPortable, prefixOf) {
  const r = resolver(groups);
  const out = {};
  for (const [g, toks] of Object.entries(groups)) {
    if (!isObj(toks)) continue;
    const p = prefixOf(g);
    for (const [k, v] of Object.entries(toks)) {
      try { out[p ? `${p}-${k}` : k] = r.value(v, [`${g}.${k}`]); } catch (e) { throw new Error(`tokens.${g}.${k}: ${e.message}`); }
    }
  }
  for (const [name, tpl] of Object.entries(system.portable || {})) {
    try { out[name] = String(r.value(tpl)); } catch (e) { throw new Error(`portable ${name}: ${e.message}`); }
  }
  Object.assign(out, brandPortable || {});
  return out;
}

/**
 * A system resolved to flat tokens, sorted, with `themes` last. A theme overrides roles by name and is
 * resolved as a whole, so a role or a portable name that points at a themed role follows it.
 * A theme's entry holds what differs from the base.
 */
export function resolveSystem(system, overrides = {}, brand = null) {
  const prefixOf = (g) => (system.prefix && g in system.prefix ? system.prefix[g] : g);
  const groups = merge(system.tokens, overrides?.tokens);
  const themes = {};
  for (const [t, v] of Object.entries(system.themes || {})) themes[t] = { ...v };
  for (const [t, v] of Object.entries(overrides?.themes || {})) themes[t] = { ...(themes[t] || {}), ...v };
  const derived = brand ? deriveBrand(brand) : null;
  const base = flatOf(groups, system, derived?.portable, prefixOf);
  const out = sortKeys(base);
  const names = Object.keys(themes);
  if (names.length) {
    out.themes = {};
    for (const t of names) {
      const { groups: g, extra } = applyTheme(groups, themes[t], prefixOf);
      const flat = { ...flatOf(g, system, { ...(derived?.portable || {}), ...(derived?.themes?.[t] || {}) }, prefixOf), ...extra };
      const diff = {};
      for (const [k, v] of Object.entries(flat)) if (k in extra || JSON.stringify(v) !== JSON.stringify(base[k])) diff[k] = v;
      out.themes[t] = sortKeys(diff);
    }
  }
  return out;
}

const BRAND_FIELDS = ['id', 'name', 'purpose', 'version', 'note', 'color', 'type'];

/** A brand stores three numbers for colour and four values for type. Everything else is derived. */
export function validateBrand(b) {
  if (!isObj(b)) return ['brand.json is not an object'];
  const p = [];
  for (const k of Object.keys(b)) if (!BRAND_FIELDS.includes(k)) p.push(`"${k}" is derived or unknown; a brand stores color { lightness, chroma, hue } and type { display, body, ratio, base }`);
  const c = b.color, t = b.type;
  if (!isObj(c)) p.push('color is missing: { lightness, chroma, hue }');
  else {
    for (const k of Object.keys(c)) if (!['lightness', 'chroma', 'hue'].includes(k)) p.push(`color.${k} is derived or unknown`);
    if (!(typeof c.lightness === 'number' && c.lightness >= 0 && c.lightness <= 1)) p.push(`color.lightness is ${c.lightness}; it is a number from 0 to 1`);
    if (!(typeof c.chroma === 'number' && c.chroma >= 0 && c.chroma <= 0.5)) p.push(`color.chroma is ${c.chroma}; it is a number from 0 to 0.5`);
    if (!(typeof c.hue === 'number' && c.hue >= 0 && c.hue <= 360)) p.push(`color.hue is ${c.hue}; it is a number from 0 to 360`);
  }
  if (!isObj(t)) p.push('type is missing: { display, body, ratio, base }');
  else {
    for (const k of Object.keys(t)) if (!['display', 'body', 'ratio', 'base'].includes(k)) p.push(`type.${k} is derived or unknown`);
    for (const k of ['display', 'body']) if (typeof t[k] !== 'string' || !t[k]) p.push(`type.${k} is not a family name`);
    if (!(typeof t.ratio === 'number' && t.ratio > 1 && t.ratio < 2)) p.push(`type.ratio is ${t.ratio}; it is a number between 1 and 2`);
    if (!(typeof t.base === 'number' && t.base > 0)) p.push(`type.base is ${t.base}; it is a size in px`);
  }
  return p;
}

const STEPS = { display: 4, 'heading-1': 3, 'heading-2': 2, 'heading-3': 1, body: 0, small: -0.5, caption: -1 };
const round = (x, d = 3) => Number(x.toFixed(d));

/** What a brand's seven stored values become when read: an accent in each theme, two families, a type scale. */
export function deriveBrand(b) {
  const { lightness: L, chroma: C, hue: H } = b.color;
  const { display, body, ratio, base } = b.type;
  const scale = Object.fromEntries(Object.entries(STEPS).map(([k, n]) => { const px = Math.round(base * ratio ** n); return [k, { px, rem: `${round(px / 16, 4)}rem` }]; }));
  const accent = (l) => `oklch(${round(l)} ${C} ${H})`;
  return {
    portable: {
      'color-accent': accent(L),
      'font-body': `'${body}', system-ui, sans-serif`,
      'size-1': `${scale['heading-1'].px}px`, 'size-2': `${scale['heading-3'].px}px`, 'size-3': `${scale.body.px}px`, 'size-4': `${scale.small.px}px`,
    },
    themes: { dark: { 'color-accent': accent(Math.min(1, L + 0.12)) } },
    fonts: { display, body },
    scale,
  };
}
