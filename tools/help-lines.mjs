// Help lines: a live story must not lose a line that tells the reader when to call 999, go to A&E, call NHS 111 or see a GP
// urgently. On 26 Dec 2026 a rewritten cholecystitis story went live without its "urgent GP or NHS 111" line: both checkers
// had passed every line that was there, and no test looked for the one that was gone.
//   node tools/help-lines.mjs          checks content/open/help-lines.csv against the live stories (app/assets/stories.js)
//   node tools/help-lines.mjs --add    adds every help fact a live story shows today that the list does not have yet
//   node tools/help-lines.mjs --unshown "<why>"   adds every agreed help fact that a live story does NOT show, with that reason,
//                                      so that each one is on record until somebody puts it in the story or keeps it out
// The list names a fact by its folder, source and quote address, never by its row number, which moves when rows are added.
// A line may leave a story on purpose: fill in removed_why for it, and the check lets it go.
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { objs } from './rights.mjs';
import { heldRows } from './audit-holds.mjs';

// A help fact tells the reader where to go and how fast. Clinical timing ("endoscopy as soon as possible") is not one.
export const HELP = /\b999\b|\b111\b|A&E|urgent GP|GP urgently|ambulance|same[- ]day appointment|(urgent|immediate) medical (help|attention)/i;
// Rule J (content rules, 29 Dec 2026): no softer help line without its 999 line. A page that sends "a serious side effect" to
// NHS 111, a GP or a pharmacist must also show a line that sends the worst version to 999. pairLost returns the lone softer line.
export const SOFT_HELP = /serious side effects?[^.]{0,80}\b(111|GP|pharmacist)\b|\b(111|GP|pharmacist)\b[^.]{0,80}serious side effects?/i, HARD_HELP = /\b999\b|ambulance/i;
// A line waiting for its UK check (uk: 0, tools/uk-check.mjs) sits behind a tap, so it is not "shown".
const strings = (v, out = []) => { if (typeof v === 'string') out.push(v); else if (v && typeof v === 'object' && v.uk !== 0) for (const x of Object.values(v)) strings(x, out); return out; };
// only what a reader is told: the big idea, the steps and the closing lines (a gaps list saying "when to call 999" is not a 999 line)
export const shownText = (story) => strings([story.idea, story.steps, story.remember]);
export const pairLost = (story) => { const t = shownText(story), soft = t.find(x => SOFT_HELP.test(x)); return soft && !t.some(x => HARD_HELP.test(x)) ? soft : ''; };
// What a step's own words must still carry for its help line to count as shown: the same, or plain urgency words.
const URGENT = new RegExp(HELP.source + '|emergency|straight away|as soon as possible|urgent', 'i');
const cell = (v) => /[",\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
const factOf = (r) => [r.subject, r.relation, r.object].join(' ');
const rowsOf = (dir) => existsSync(join(dir, 'statements.csv')) ? objs(readFileSync(join(dir, 'statements.csv'), 'utf8')).map((r, i) => ({ ...r, row: i + 2 })) : [];
const json = (p) => existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null;
export const storiesOf = (root) => { const c = {}; vm.runInNewContext(readFileSync(join(root, 'app/assets/stories.js'), 'utf8') + ';this.S = STORIES', c); return c.S; };
// The rows whose help line a live story really shows: the row is one a step rests on, and that step's own words still carry
// a help word. A step can keep citing a row after a rewrite has dropped "call 999" from the line, so the row alone is not enough.
const shown = (story) => new Set((story.steps || []).filter(s => URGENT.test(JSON.stringify(s))).flatMap(s => (s.rows || []).map(Number)));
// rows two checkers agree on (consensus.csv); a fact that is not agreed cannot be in a live story, so it is nobody's lost line
const agreed = (dir) => new Set(existsSync(join(dir, 'consensus.csv')) ? objs(readFileSync(join(dir, 'consensus.csv'), 'utf8')).filter(c => c.status === 'agreed').map(c => +c.row) : []);

// Every problem with the list, as sentences. open: the folder that holds the topic folders; stories: the live stories by topic name.
export function check(open, stories, list) {
  const bad = [];
  for (const h of list) {
    const at = `${h.folder} (${h.source_id} ${h.source_at})`, dir = join(open, h.folder), story = json(join(dir, 'story.json'));
    if (h.removed_why) continue;
    if (!story) { bad.push(`${at}: no such folder or story`); continue; }
    const live = stories[story.topic];
    if (!live) { bad.push(`${at}: "${story.topic}" has no live story any more. If that is meant, say why in removed_why`); continue; }
    const rows = rowsOf(dir).filter(r => r.source_id === h.source_id && r.source_at === h.source_at);
    if (!rows.length) { bad.push(`${at}: no fact has this source and quote address now. If it was re-addressed, update the list; if it was dropped, say why in removed_why`); continue; }
    const on = shown(live);
    if (!rows.some(r => on.has(r.row))) bad.push(`${at}: the live story no longer shows this help line: "${factOf(rows[0]).slice(0, 110)}". Put it back, or say why in removed_why`);
  }
  return bad;
}

// Help facts a live story shows today that the list does not name yet.
export function missing(open, stories, list) {
  const have = new Set(list.map(h => [h.folder, h.source_id, h.source_at].join('|'))), out = [];
  for (const folder of readdirSync(open).sort()) {
    const story = json(join(open, folder, 'story.json')); if (!story || !stories[story.topic]) continue;
    const on = shown(stories[story.topic]);
    for (const r of rowsOf(join(open, folder))) {
      const k = [folder, r.source_id, r.source_at].join('|');
      if (on.has(r.row) && HELP.test(factOf(r)) && !have.has(k)) { have.add(k); out.push({ folder, source_id: r.source_id, source_at: r.source_at, fact: factOf(r), removed_why: '' }); }
    }
  }
  return out;
}

// Agreed help facts of a live topic that its story does not show and the list does not name. Each is either a line the story
// should have (the cholecystitis one was) or one left out on purpose; either way somebody decides, and the list records it.
export function unshown(open, stories, list) {
  const have = new Set(list.map(h => [h.folder, h.source_id, h.source_at].join('|'))), out = [];
  for (const folder of readdirSync(open).sort()) {
    const dir = join(open, folder), story = json(join(dir, 'story.json')); if (!story || !stories[story.topic]) continue;
    // a fact held off the site on purpose (content/open/audit-holds.csv) is not a gap: nobody should put it back to get a pass
    const on = shown(stories[story.topic]), ok = agreed(dir), held = new Set(heldRows(dir));
    for (const r of rowsOf(dir)) {
      const k = [folder, r.source_id, r.source_at].join('|');
      if (ok.has(r.row) && !held.has(r.row) && !on.has(r.row) && HELP.test(factOf(r)) && !have.has(k)) { have.add(k); out.push({ folder, source_id: r.source_id, source_at: r.source_at, fact: factOf(r), removed_why: '' }); }
    }
  }
  return out;
}

// Lines recorded as not shown that a live story shows again (the cholecystitis line, once it was put back): the reason must
// come off, so that the line is guarded from then on.
export const back = (open, stories, list) => list.filter(h => h.removed_why && !check(open, stories, [{ ...h, removed_why: '' }]).length);

export const COLS = ['folder', 'source_id', 'source_at', 'fact', 'removed_why'];
export const write = (list) => COLS.join(',') + '\n' + list.map(h => COLS.map(c => cell(h[c] || '')).join(',')).join('\n') + '\n';

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('..', import.meta.url)), open = join(root, 'content', 'open'), file = join(open, 'help-lines.csv');
  const list = existsSync(file) ? objs(readFileSync(file, 'utf8')) : [], stories = storiesOf(root);
  const sort = (l) => l.sort((a, b) => a.folder.localeCompare(b.folder) || a.source_at.localeCompare(b.source_at));
  if (process.argv.includes('--unshown')) {
    const why = process.argv[process.argv.indexOf('--unshown') + 1]; if (!why || why.startsWith('--')) { console.log('✗ help lines: --unshown needs the reason in quotes'); process.exit(1); }
    const more = unshown(open, stories, list).map(h => ({ ...h, removed_why: why }));
    writeFileSync(file, write(sort([...list, ...more]))); console.log(`✓ help lines: ${more.length} unshown help facts put on record`);
  } else if (process.argv.includes('--add')) {
    const more = missing(open, stories, list);
    writeFileSync(file, write(sort([...list, ...more])));
    console.log(`✓ help lines: ${more.length} added, ${list.length + more.length} on the list`);
  } else {
    const bad = [...check(open, stories, list), ...back(open, stories, list).map(h => `${h.folder} (${h.source_id} ${h.source_at}): the live story shows this line again; clear its removed_why so it is guarded`), ...unshown(open, stories, list).map(m => `${m.folder} (${m.source_id} ${m.source_at}): an agreed help fact that the live story does not show and the list does not name: "${m.fact.slice(0, 110)}"`)];
    if (bad.length) { console.log('✗ help lines:\n  ' + bad.join('\n  ')); process.exit(1); }
    console.log(`✓ help lines: ${list.filter(h => !h.removed_why).length} help lines are in their live stories, ${list.filter(h => h.removed_why).length} taken off with a reason`);
  }
}
