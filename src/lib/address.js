// Web addresses the command reads from or writes to. Plain http is allowed only on this machine.
const LOCAL = new Set(['localhost', '127.0.0.1', '[::1]']);

export const isWeb = (s) => /^https?:\/\//i.test(s);

/** Returns the address, or throws when it would cross a network unencrypted. */
export function secure(address, what) {
  const url = new URL(address);
  if (url.protocol === 'https:' || (url.protocol === 'http:' && LOCAL.has(url.hostname))) return address;
  throw new Error(`${what} ${address} is not an https address`);
}
