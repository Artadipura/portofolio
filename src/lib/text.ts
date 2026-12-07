const TODO_GLOBAL = /\[\[TODO[^\]]*\]\]/g;

export type TextPart = { kind: 'text'; value: string } | { kind: 'todo' };

export function isTodo(value: string | null | undefined): boolean {
  return typeof value === 'string' && /^\s*\[\[TODO[^\]]*\]\]\s*$/.test(value);
}

export function hasTodo(value: string | null | undefined): boolean {
  return typeof value === 'string' && value.includes('[[TODO');
}

export function splitTodo(value: string): TextPart[] {
  const parts: TextPart[] = [];
  let cursor = 0;
  for (const match of value.matchAll(TODO_GLOBAL)) {
    const before = value.slice(cursor, match.index).trim();
    if (before) parts.push({ kind: 'text', value: before });
    parts.push({ kind: 'todo' });
    cursor = (match.index ?? 0) + match[0].length;
  }
  const rest = value.slice(cursor).trim();
  if (rest) parts.push({ kind: 'text', value: rest });
  return parts;
}

/** Plain text for attributes and metadata, where a "Coming soon" chip cannot be rendered. */
export function plainText(value: string, fallback = 'Coming soon'): string {
  const text = value.replace(TODO_GLOBAL, '').replace(/\s{2,}/g, ' ').trim();
  return text || fallback;
}

export function hasUrl(value: string | null | undefined): value is string {
  return typeof value === 'string' && /^(https?:\/\/|mailto:)\S+$/.test(value) && !hasTodo(value);
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function formatMonth(value: string, short = false): string {
  if (isTodo(value)) return value;
  const [year, month] = value.split('-');
  const name = MONTHS[Number(month) - 1] ?? '';
  return `${short ? name.slice(0, 3) : name} ${year}`;
}

/** Returns a string that may still hold a TODO marker, so RichText can show the chip. */
export function formatPeriod(start: string, end: string | null | undefined, short = false): string {
  const from = formatMonth(start, short);
  if (end === null) return `${from} – Present`;
  if (end === undefined || end === start) return from;
  return `${from} – ${formatMonth(end, short)}`;
}
