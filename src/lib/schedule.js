// A cron line as launchd's StartCalendarInterval, which has no steps, ranges, or lists: each time is its own entry.
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const FIELDS = [
  { key: 'Minute', min: 0, max: 59 },
  { key: 'Hour', min: 0, max: 23 },
  { key: 'Day', min: 1, max: 31 },
  { key: 'Month', min: 1, max: 12, names: MONTHS },
  { key: 'Weekday', min: 0, max: 7, names: DAYS },
];

/** The values one cron field matches, or null when it matches every value. */
function expand(text, { key, min, max, names }) {
  const bad = () => new Error(`cron ${key.toLowerCase()} "${text}" is not valid`);
  const number = (s) => {
    const named = names ? names.indexOf(s.toLowerCase()) : -1;
    const n = named >= 0 ? named + min : /^\d+$/.test(s) ? Number(s) : NaN;
    if (!(n >= min && n <= max)) throw bad();
    return n;
  };
  const top = key === 'Weekday' ? 6 : max; // 7 is a second name for Sunday
  const values = new Set();
  for (const part of text.split(',')) {
    const [, range, step] = /^([^/]+)(?:\/(\d+))?$/.exec(part) || [];
    if (!range || step === '0' || Number(step) === 0) throw bad();
    const ends = range.split('-');
    if (ends.length > 2) throw bad();
    const from = range === '*' ? min : number(ends[0]);
    const to = range === '*' ? top : ends.length === 2 ? number(ends[1]) : step ? top : from;
    if (from > to) throw bad();
    for (let n = from; n <= to; n += Number(step || 1)) values.add(key === 'Weekday' ? n % 7 : n);
  }
  return values.size === top - min + 1 ? null : [...values].sort((a, b) => a - b);
}

/** Five cron fields to a list of { Minute, Hour, Day, Month, Weekday }; a key that is absent matches every value. */
export function calendarIntervals(cron) {
  const parts = cron.trim().split(/\s+/);
  if (parts.length !== 5) throw new Error(`cron "${cron}" does not have five fields`);
  const fields = FIELDS.map((f, i) => ({ key: f.key, values: expand(parts[i], f) }));
  const product = (fs) => fs.reduce((rows, { key, values }) => (values ? rows.flatMap((r) => values.map((v) => ({ ...r, [key]: v }))) : rows), [{}]);
  const [minute, hour, day, month, weekday] = fields;
  if (!day.values || !weekday.values) return product(fields);
  // Cron runs on either day when both are named, and only on both when one starts with `*`. launchd cannot say the second.
  if (parts[2].startsWith('*') || parts[4].startsWith('*')) throw new Error(`cron "${cron}" needs a day and a weekday at once, which launchd cannot express`);
  return [...product([minute, hour, day, month]), ...product([minute, hour, month, weekday])];
}
