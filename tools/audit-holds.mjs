// Live content taken off the site by hand, because it matched its source and still taught something unsafe or wrong.
// The two checkers ask "does this line say what its source says?". On 23 Dec 2026 a read of every live topic asked "what
// would a student take away?" instead, and found lines that pass the first question and fail the second.
//
// content/open/audit-holds.csv: folder, kind, id, gap, why, since
//   kind "row"   a fact row: every story point, table, flow chart, question and card resting on it goes
//   kind "item"  one question or card, by its id; the fact under it stays
// A line leaves this list only when its replacement has a source and two checkers. The verdicts already given are kept.
import { readFileSync, existsSync } from 'node:fs';
import { basename, resolve } from 'node:path';

export const HOLDS_FILE = new URL('../content/open/audit-holds.csv', import.meta.url);
const cells = (line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map(m => m[1].replace(/^"|"$/g, '').replace(/""/g, '"'));
export function readHolds(text) {
  const [head, ...rows] = String(text).split(/\r?\n/).filter(Boolean); if (!head) return [];
  const h = cells(head); return rows.map(r => { const c = cells(r); return Object.fromEntries(h.map((k, i) => [k, (c[i] || '').trim()])); });
}
const ALL = existsSync(HOLDS_FILE) ? readHolds(readFileSync(HOLDS_FILE, 'utf8')) : [];
// content/open/must-know.csv: folder, missing, since. What a student could be unsafe without and the topic does not teach
// yet. It names the subject and never states a fact, so it needs no source. The story shows it at the top, not the end.
const MUST_FILE = new URL('../content/open/must-know.csv', import.meta.url);
const MUST = existsSync(MUST_FILE) ? readHolds(readFileSync(MUST_FILE, 'utf8')) : [];
export const mustKnow = (dir) => MUST.filter(x => x.folder === basename(resolve(String(dir)))).map(x => x.missing);
const of = (dir, kind) => ALL.filter(x => x.folder === basename(resolve(String(dir))) && x.kind === kind).map(x => x.id);
export const heldRows = (dir) => of(dir, 'row').map(Number);
export const heldItemIds = (dir) => new Set(of(dir, 'item'));
