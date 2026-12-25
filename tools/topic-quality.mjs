// Topic quality: six checklists, each scored on its own (content pipeline v3, step 3; Sofia, 11 Dec 13:08), so a gap in one can't
// hide behind a high score in another. Writes content/open/topic-quality.md with six bars per topic and a "last checked" date.
//   1 Blueprint   the GMC MLA content map items that name the topic (app/assets/curricula.js): covered by a served story, half
//                 when the map marks the topic as covering the item only partly. First measure; it does not yet read the rows.
//   2 Story slots the parts a researched story has (big idea, at least 3 steps, a why line, an often-got-wrong line, a table or
//                 diagram, the guess-first question, the explain-later question, remember lines, named gaps), as served.
//   3 Coverage    the topic's own checklist (coverage.csv, written from several sources): items with an agreed statement, half
//                 for partly (from coverage.md, made by check-open.mjs).
//   4 Practice    served questions (target 8) and cards (target 15), each agreed by both seats (app/assets/items.js).
//   5 Safety      MUST be 100% before a topic is "complete": every statement row about urgent help (999, 111, A&E), red flags,
//                 "do not" and "never" points must be agreed and shown in the served story (content/open/trace.csv). Rows are
//                 found by keyword, so a few are not really safety points (an echo "red flag"): a person confirms the list.
//   6 Signals     wrong answers and "this confused me" taps from students: not measured until the app collects them (BUILD-APP).
// "Complete" = safety 100% and the other measured lists at or above the bar (BAR, raised over time).
//   node tools/topic-quality.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';
import { objs } from './rights.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url)), OPEN = join(ROOT, 'content', 'open');
export const BAR = 0.6, SAFETY = /\b(999|111|A&E|emergency department|urgent(ly)?|immediately|red flags?|call an ambulance|do not|should not|must not|never|life-threatening|medical emergency)\b/i;
const load = (f, n) => { const c = {}; vm.runInNewContext(readFileSync(join(ROOT, f), 'utf8').replace(new RegExp(`^(const|let|var)\\s+${n}\\b`, 'm'), `this.${n}`) + `;this.${n}=${n}`, c); return c[n]; };
const text = (r) => [r.subject, r.relation, r.object].join(' ').replace(/\s+/g, ' ').trim();

export function slots(st) {
  if (!st) return { score: 0, missing: ['no story served'] };
  const pts = (st.steps || []).flatMap(s => [...(s.pts || []), ...(s.more || [])]);
  const have = { 'big idea': !!st.idea, '3+ steps': (st.steps || []).length >= 3, 'why line': pts.some(p => p && typeof p === 'object' && p.why), 'often got wrong': pts.some(p => typeof p === 'string' && /^Often thought:/.test(p)),
    'table or diagram': (st.steps || []).some(s => s.table || s.flow), 'guess-first question': !!st.predict, 'explain-later question': !!st.explain, 'remember lines': (st.remember || []).length >= 2, 'named gaps': (st.gaps || []).length > 0 };
  const missing = Object.keys(have).filter(k => !have[k]); return { score: (9 - missing.length) / 9, missing };
}
export function coverage(md) {
  const m = /Checklist items: (\d+)\. \*\*With an agreed statement: (\d+)\.\*\* Partly: (\d+)/.exec(String(md || '')); if (!m || !+m[1]) return null;
  return Math.min(1, (+m[2] + 0.5 * +m[3]) / +m[1]);
}
export function safety(rows, agreedRows, servedRows) {
  const want = rows.map((r, i) => ({ n: i + 2, t: text(r) })).filter(r => SAFETY.test(r.t)); if (!want.length) return { score: null, missing: [] };
  const missing = want.filter(r => !(agreedRows.has(r.n) && servedRows.has(r.n))).map(r => `row ${r.n}${agreedRows.has(r.n) ? ' (agreed, not in the story)' : ' (not agreed or held)'}`);
  return { score: (want.length - missing.length) / want.length, missing, n: want.length };
}
export function build() {
  const stories = load('app/assets/stories.js', 'STORIES'), items = load('app/assets/items.js', 'ITEMS'), cur = load('app/assets/curricula.js', 'CURRICULA').gmc2026;
  const mla = {}; for (const list of Object.values(cur.areas || {})) for (const [, topics, part] of list) for (const t of topics || []) (mla[t] ||= []).push(part ? 0.5 : 1);
  const trace = existsSync(join(OPEN, 'trace.csv')) ? objs(readFileSync(join(OPEN, 'trace.csv'), 'utf8')) : [];
  const out = [];
  for (const f of readdirSync(OPEN).sort()) {
    const D = join(OPEN, f); if (!existsSync(join(D, 'statements.csv'))) continue;
    const rows = objs(readFileSync(join(D, 'statements.csv'), 'utf8')), name = (rows[0] || {}).topic || f, st = stories[name];
    const held = new Set((existsSync(join(D, 'numbers.csv')) ? objs(readFileSync(join(D, 'numbers.csv'), 'utf8')) : []).filter(r => r.result === 'held').map(r => +r.row));
    const agreed = new Set((existsSync(join(D, 'consensus.csv')) ? objs(readFileSync(join(D, 'consensus.csv'), 'utf8')) : []).filter(c => c.status === 'agreed' && !held.has(+c.row)).map(c => +c.row));
    const served = new Set(trace.filter(t => t.folder === f && t.kind.startsWith('agreed row') && t.row).map(t => +t.row));
    // rows a served table, diagram, big idea or remember line rests on are shown too (their wording was read against them)
    if (st && existsSync(join(D, 'story.json'))) { const sj = JSON.parse(readFileSync(join(D, 'story.json'), 'utf8'));
      for (const r of [...(sj.idea_rows || []), ...(sj.remember_rows || []).flat(), ...(sj.steps || []).flatMap(x => [...((x.table || {}).claims || []), ...((x.flow || {}).claims || [])])]) if (agreed.has(+r)) served.add(+r); }
    const bp = mla[name] ? mla[name].reduce((a, x) => a + (st ? x : 0), 0) / mla[name].length : null;
    const it = items[name] || {}, q = (it.questions || []).length, c = (it.cards || []).length, practice = Math.min(1, q / 8) * 0.5 + Math.min(1, c / 15) * 0.5;
    const sl = slots(st), cv = coverage(existsSync(join(D, 'coverage.md')) ? readFileSync(join(D, 'coverage.md'), 'utf8') : ''), sf = safety(rows, agreed, served);
    let last = ''; try { last = execFileSync('git', ['log', '-1', '--format=%cs', '--', `content/open/${f}/factcheck.*.csv`, `content/open/${f}/storycheck.*.csv`, `content/open/${f}/qcheck.*.csv`, `content/open/${f}/ccheck.*.csv`], { cwd: ROOT, encoding: 'utf8' }).trim(); } catch { }
    const measured = [bp, sl.score, cv, practice].filter(x => x !== null), complete = !!st && (sf.score === null || sf.score === 1) && measured.every(x => x >= BAR);
    out.push({ folder: f, name, live: !!st, blueprint: bp, slots: sl, coverage: cv, practice, q, c, safety: sf, complete, last });
  }
  return out;
}
const bar = (x) => x === null || x === undefined ? 'n/a' : `${'█'.repeat(Math.round(x * 5))}${'░'.repeat(5 - Math.round(x * 5))} ${Math.round(x * 100)}%`;
export function render(ts) {
  const live = ts.filter(t => t.live), L = ['# Topic quality: six checklists', '', `Each list is scored on its own. A topic is **complete** when safety is 100% and the other measured lists are at least ${Math.round(BAR * 100)}%. Made by \`node tools/topic-quality.mjs\` (see the tool for how each list is measured). Live topics: ${live.length} of ${ts.length}; complete: ${ts.filter(t => t.complete).length}.`, '',
    '| topic | live | 1 blueprint (MLA) | 2 story slots | 3 coverage list | 4 practice | 5 safety (must be 100%) | 6 student signals | complete | last checked |', '|---|---|---|---|---|---|---|---|---|---|'];
  for (const t of [...ts].sort((a, b) => b.live - a.live || a.name.localeCompare(b.name))) L.push(`| ${t.name} | ${t.live ? 'yes' : 'no'} | ${bar(t.blueprint)} | ${bar(t.slots.score)} | ${bar(t.coverage)} | ${bar(t.practice)} (${t.q} q, ${t.c} cards) | ${bar(t.safety.score)}${t.safety.n ? ` of ${t.safety.n}` : ''} | not measured yet | ${t.complete ? '✓' : ''} | ${t.last || ''} |`);
  L.push('', '## Safety rows not yet in a live story', '');
  for (const t of ts.filter(t => t.live && t.safety.missing.length)) L.push(`- **${t.name}**: ${t.safety.missing.join(', ')}`);
  L.push('', '## Story slots missing in live stories', ''); for (const t of live.filter(t => t.slots.missing.length)) L.push(`- **${t.name}**: ${t.slots.missing.join(', ')}`);
  return L.join('\n') + '\n';
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const ts = build(); writeFileSync(join(OPEN, 'topic-quality.md'), render(ts));
  console.log(`✓ content/open/topic-quality.md: ${ts.length} topics, ${ts.filter(t => t.live).length} live, ${ts.filter(t => t.complete).length} complete`);
}
