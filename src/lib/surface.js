// The public surface (STATION §7): the root redirect, and a folder that opens from disk with nothing fetched from elsewhere.
import path from 'node:path';
import { exists, read, walk } from './fs.js';

/** The five-line index.html at a repository's root. */
export const redirectHtml = (surface) => `<!doctype html>
<meta charset="utf-8">
<title>Opening ${surface}/</title>
<meta http-equiv="refresh" content="0; url=${surface}/index.html">
<a href="${surface}/index.html">Open the project page</a>
`;

const AD_CODE = /adsbygoogle|doubleclick|googlesyndication/i;
const REMOTE = [
  /<script\b[^>]*\bsrc\s*=\s*["']?(?:https?:)?\/\/[^"'\s>]+/i,
  /<link\b(?=[^>]*\brel\s*=\s*["']?(?:stylesheet|preload|modulepreload|icon))[^>]*\bhref\s*=\s*["']?(?:https?:)?\/\/[^"'\s>]+/i,
  /<(?:img|source|video|audio|iframe)\b[^>]*\bsrc\s*=\s*["']?(?:https?:)?\/\/[^"'\s>]+/i,
  /(?:@import\s+(?:url\()?|url\()\s*["']?(?:https?:)?\/\/[^"')\s]+/i,
];

export function checkSurface(root, surface, fail) {
  const redirect = path.join(root, 'index.html');
  if (!exists(redirect)) fail('public', `index.html missing: a redirect to ${surface}/index.html (\`station check --fix\` writes it)`);
  else {
    const text = read(redirect);
    if (!/http-equiv\s*=\s*["']?refresh/i.test(text) || !text.includes(`${surface}/index.html`)) fail('public', `index.html does not redirect to ${surface}/index.html`);
    else if (text.trim().split('\n').length > 5) fail('public', 'index.html is longer than five lines; it only redirects');
  }
  const pub = path.join(root, surface);
  for (const rel of walk(pub)) {
    if (!/\.(html|css|js|mjs)$/.test(rel) || /(^|\/)vendor\//.test(rel)) continue;
    const text = read(path.join(pub, rel)).replace(/<!--[\s\S]*?-->/g, '');
    if (/\.(html|js|mjs)$/.test(rel) && AD_CODE.test(text)) fail('public', `${surface}/${rel} contains ad code`);
    if (/\.(html|css)$/.test(rel)) for (const re of REMOTE) { const hit = re.exec(text); if (hit) { fail('public', `${surface}/${rel} loads a file from elsewhere: ${hit[0].replace(/\s+/g, ' ').slice(-80)}`); break; } }
  }
}
