// The trace check (content pipeline v3, step 2). Reads what the app actually serves (app/assets/stories.js), not story.json,
// and traces every line back on its own, without the story builder:
//   - a point given word for word must be an agreed row of that topic (app/assets/evidence.js: two checkers, not the writer);
//   - every line in Mess's own words (big idea, short versions, linking lines, tables, diagrams, remember lines, the guess-first
//     answer, the explain checklist, memory aids) must have been confirmed, as served, by readers that fill both checker seats
//     (storycheck.<reader>.csv, tools/checkers.mjs), and none of them may dispute it;
//   - each agreed row then leads to its quote and its source address (statements.csv), which tools/check-open.mjs checks word
//     for word against the saved source.
// It writes content/open/trace.csv, the dependency graph: one line per served line, with a stable id, the rows it rests on and
// their sources, so a later change to a source or a row can be followed to every line it touches (and back, with rests-on.csv).
// Labels (step headings, the guess-first question's wrong options, captions' source notes, gaps, the status line) are listed
// as labels: they are not facts a reader checked, and the report counts them so a fact can't hide there unnoticed.
//   node tools/trace.mjs            check and write content/open/trace.csv (exit 1 if any line is untraced)
//   node tools/trace.mjs --check    also fail when trace.csv is out of date
import { fileURLToPath, pathToFileURL } from 'node:url';
import { unread } from './check-record.mjs'; // an "incomplete" verdict is no reading yet
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { objs } from './rights.mjs';
import { seat, blocked } from './checkers.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url)), OPEN = join(ROOT, 'content', 'open');
const load = (f, name) => { const c = {}; vm.runInNewContext(readFileSync(join(ROOT, f), 'utf8').replace(new RegExp(`^(const|let|var)\\s+${name}\\b`, 'm'), `this.${name}`) + `;this.${name}=${name}`, c); return c[name]; };
const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim().replace(/[.;]\s*$/, '').trim();
const untag = (s) => String(s).replace(/\s*\[[^\]]+\]\s*$/, '');
const lc1 = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const id12 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);

export function trace({ stories = load('app/assets/stories.js', 'STORIES'), evidence = load('app/assets/evidence.js', 'EVIDENCE'), open = OPEN } = {}) {
  const folderOf = {}; for (const d of readdirSync(open)) { const f = join(open, d, 'story.json'); if (existsSync(f)) folderOf[JSON.parse(readFileSync(f, 'utf8')).topic] = d; }
  const lines = [], bad = [], labels = {};
  for (const [topic, st] of Object.entries(stories)) {
    const dir = folderOf[topic]; if (!dir) { bad.push(`${topic}: served, but no content/open/*/story.json names it`); continue; }
    const D = join(open, dir), writer = JSON.parse(readFileSync(join(D, 'story.json'), 'utf8')).writer || '';
    const rows = existsSync(join(D, 'statements.csv')) ? objs(readFileSync(join(D, 'statements.csv'), 'utf8')) : [];
    const ev = new Map((evidence[topic] || []).map(e => [norm(e.text).toLowerCase(), e]));
    const rowOf = (text) => { const i = rows.findIndex(r => norm([r.subject, r.relation, r.object].join(' ')).toLowerCase() === norm(text).toLowerCase()); return i < 0 ? null : { n: i + 2, source: rows[i].source_id, at: rows[i].source_at }; };
    // reads: text as judged → readers who confirmed it, readers who disputed it
    const conf = new Map(), disp = new Map();
    for (const f of readdirSync(D)) { const m = /^storycheck\.([a-z0-9-]+)\.csv$/.exec(f); if (!m) continue;
      for (const r of objs(readFileSync(join(D, f), 'utf8')).filter(r => !unread(r))) { const t = norm(r.text), to = r.verdict === 'confirmed' ? conf : disp; to.set(t, [...(to.get(t) || []), m[1]]); } }
    const add = (path, text, kind, extra = {}) => lines.push({ id: id12([topic, path, text].join('\u001f')), topic, folder: dir, path, kind, text, ...extra });
    const agreed = (path, text) => { const e = ev.get(norm(text).toLowerCase()), r = rowOf(text);
      if (!e) { bad.push(`${topic} ${path}: "${text.slice(0, 90)}" is given word for word but is not an agreed row of ${topic}`); return; }
      add(path, text, 'agreed row', { evidence: e.id, row: r ? r.n : '', source: r ? `${r.source} ${r.at}` : '' }); };
    const summary = (path, text) => { const t = norm(text), who = conf.get(t) || [], no = blocked(disp.get(t) || [], [writer]), s = seat(who, [writer]); /* a dispute blocks only from a pool family; trial readers such as nemotron are data */
      if (no.length) bad.push(`${topic} ${path}: "${text.slice(0, 90)}" is disputed by ${no.join(' and ')}`);
      else if (!s) bad.push(`${topic} ${path}: "${text.slice(0, 90)}" is in Mess's own words but ${who.length ? 'only ' + who.join(', ') + ' confirmed it' : 'no reader confirmed it as served'}`);
      else add(path, text, 'summary', { readers: Object.values(s).join(' and ') }); };
    const label = (path, text) => { labels[path.replace(/\[\d+\]/g, '[]')] = (labels[path.replace(/\[\d+\]/g, '[]')] || 0) + 1; add(path, text, 'label'); };
    // learn tags (understand/link): "why" or "hook" is served text made of whole agreed rows, one after another. A hook can hang on
    // another topic's agreed row: the tag's "at" names that topic, so only that topic's rows are looked in
    const learnLine = (l, path) => { if (!l) return; const text = l.why || l.hook; if (!text) return; let rest = norm(text).toLowerCase().replace(/\.$/, ''), ids = [];
      const from = [...new Set([topic, ...(l.hook ? (l.at || []).map(x => x.n) : [])])], ev = new Map(from.flatMap(n => (evidence[n] || []).map(e => [norm(e.text).toLowerCase(), e])));
      while (rest) { const k = [...ev.keys()].filter(k => rest.startsWith(k.replace(/\.$/, ''))).sort((a, b) => b.length - a.length)[0]; if (!k) break; ids.push(ev.get(k).id); rest = rest.slice(k.replace(/\.$/, '').length).replace(/^[.\s]+/, ''); }
      if (rest || !ids.length) bad.push(`${topic} ${path}.learn: "${text.slice(0, 90)}" is not made of agreed rows of ${from.join(' or ')}`);
      else add(path + '.learn', text, 'agreed row', { evidence: ids.join(' ') }); };
    const point = (p, path) => {
      if (typeof p === 'string') { const t = untag(p);
        if (/^Often thought: /.test(t)) { const m = /In fact, (.*)$/.exec(t); if (!m) { bad.push(`${topic} ${path}: an "often thought" line with no "In fact"`); return; } const full = m[1]; const e = [...ev.keys()].find(k => k === norm(full).toLowerCase() || lc1(k) === norm(full).toLowerCase()); if (!e) { bad.push(`${topic} ${path}: the "in fact" half is not an agreed row: "${full.slice(0, 80)}"`); return; } add(path, t, 'agreed row (often got wrong)', { evidence: ev.get(e).id }); return; }
        if (/^Memory aid/.test(t)) return summary(path, t);
        return agreed(path, t); }
      if (p && typeof p === 'object') { learnLine(p.learn, path);
        if (!p.full) return point(untag(p.t), path);
        agreed(path + '.full', p.full); summary(path + '.t', untag(p.t)); if (p.why) { const r = rows.find(x => norm(x.why_it_matters) === norm(p.why) || norm(x.mechanism_why) === norm(p.why)); r ? add(path + '.why', p.why, 'row why line') : summary(path + '.why', p.why); } } };
    if (st.idea) summary('idea', st.idea);
    (st.remember || []).forEach((r, i) => summary(`remember[${i}]`, typeof r === 'string' ? r : r.t)); // a line waiting for its UK check is { t, uk: 0 } (tools/uk-check.mjs)
    (st.steps || []).forEach((s, k) => { const P = `steps[${k}]`;
      if (s.h) label(P + '.h', s.h); if (s.bridge) summary(P + '.bridge', s.bridge);
      (s.pts || []).forEach((p, i) => point(p, `${P}.pts[${i}]`)); (s.more || []).forEach((p, i) => point(p, `${P}.more[${i}]`));
      if (s.table) { const t = s.table; summary(P + '.table', `${t.cap}. Columns: ${t.head.join(' | ')}. ` + t.rows.map(r => r.join(' | ')).join('. ')); if (t.rule) summary(P + '.table.rule', t.rule); }
      if (s.flow) { const f = s.flow; summary(P + '.flow', `${f.cap}. ` + f.steps.map(x => x.t ? `Box: ${x.t}` : `Question: ${x.ask} ` + x.paths.map(p => `If ${p.if}: ${p.then || 'carry on to the next step'}`).join('; ')).join('. ')); } });
    if (st.predict) { const p = st.predict; summary('predict', `${p.q} Answer: ${p.opts[p.a]}. ${p.why || ''}`.trim()); p.opts.forEach((o, i) => { if (i !== p.a) label(`predict.opts[${i}]`, o); }); }
    for (const k of ['explain', 'explain2']) if (st[k]) { summary(k, `${st[k].q} A good answer covers: ${st[k].check.join('; ')}.`); if (st[k].full) summary(k + '.full', st[k].full); }
    (st.gaps || []).forEach((g, i) => label(`gaps[${i}]`, g.t || g));
  }
  return { lines, bad, labels };
}
const C = ['id', 'topic', 'folder', 'path', 'kind', 'evidence', 'row', 'source', 'readers', 'text'], cq = (s) => /[",\n]/.test(String(s ?? '')) ? '"' + String(s ?? '').replace(/"/g, '""') + '"' : String(s ?? '');
export const render = (lines) => C.join(',') + '\n' + lines.map(l => C.map(c => cq(l[c])).join(',')).join('\n') + '\n';

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { lines, bad, labels } = trace(), out = join(OPEN, 'trace.csv'), csv = render(lines);
  const k = (x) => lines.filter(l => l.kind.startsWith(x)).length;
  if (process.argv.includes('--check') && (!existsSync(out) || readFileSync(out, 'utf8') !== csv)) bad.push('content/open/trace.csv is out of date: run node tools/trace.mjs');
  else if (!process.argv.includes('--check')) writeFileSync(out, csv);
  console.log(`${bad.length ? '✗' : '✓'} ${lines.length} served story lines traced: ${k('agreed row')} agreed rows (each to its quote and source), ${k('summary')} lines in Mess's own words confirmed by both seats, ${k('row why')} why lines from rows, ${k('label')} labels (${Object.entries(labels).map(([p, n]) => p + ' ' + n).join(', ')})`);
  bad.forEach(b => console.log('  ✗ ' + b)); process.exit(bad.length ? 1 : 0);
}
