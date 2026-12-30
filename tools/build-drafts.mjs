// Draft stories: stories no two checkers have confirmed yet, for the "Not checked yet" reader (Sofia, 22 Dec 2026: "Stories only, behind a tap").
// Run: node tools/build-drafts.mjs [--check]     --check: fails if app/assets/drafts.js is not what the content folders give
// Reads every content/open/<topic>/story.json whose topic is not in app/assets/stories.js and writes app/assets/drafts.js.
// It is a file of its own so that nothing that reads STORIES (Practice, cards, links, search) can take a draft for checked content.
// Left out, so an unchecked line can do less harm:
//   - any point, linking line or closing line with a figure in it (doses, cut-offs, percentages, time windows);
//   - a linking or closing line that mostly repeats such a statement;
//   - any line on the by-hand list, content/open/draft-holds.csv;
//   - any point, and the big idea, resting on a statement that is held for its figure, or that a checker disputed;
//   - any whole story a checker has disputed a line of, until it is fixed and read again;
//   - questions, cards, tables and links: they wait for their checks.
import { unread } from './check-record.mjs'; // an "incomplete" verdict is no reading yet
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { heldRows } from './audit-holds.mjs';
import { repeats } from './repeats.mjs';
import { SOFT_HELP, HARD_HELP } from './help-lines.mjs';

export const ROOT = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, ROOT), 'utf8'), has = (p) => existsSync(new URL(p, ROOT));
export function csv(t) { const R = []; let r = [], c = '', q = false; for (let i = 0; i < t.length; i++) { const x = t[i];
  if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; }
  else if (x === '"') q = true; else if (x === ',') { r.push(c); c = ''; } else if (x === '\n') { r.push(c); R.push(r); r = []; c = ''; } else if (x !== '\r') c += x; }
  if (c || r.length) { r.push(c); R.push(r); } const h = R.shift() || []; return R.filter(r => r.length > 1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? '']))); }
const load = (p) => has(p) ? csv(read(p)) : [];

// Names that hold a digit but no figure: vitamins, types, proteins, genes, scores and vaccines.
const NAMES = /\b(?:B12|B6|B9|[Tt]ypes? [12]|T[1234]|[FTf]T[34]|C[345]|CA ?-?\d+(?:-\d)?|CD\d+|HER2|BRCA ?[12]?|p53|E[267]F?|E2F|HbA1c|HbS|IL-\d+|PD-?L?1|SGLT-?2|GLP-1|DPP-4|P2Y12|5-?HT\d?|5-ASA|H1|H2|M2|6-in-1|4 Ts|ROS1|CTLA-4|PKD[12]|MEN ?(?:type )?[12][AB]?|4AT|Ki-?67|G6PD|[Aa]quaporin-4|HLA-B27|PLA2R|[Aa]lpha-1|PCSK9|NF[12]|MSH6|PMS2|ABL1|AT1|PCV20|DSM-5|IGF-1|EBNA-1|VMAT2|PDE-?5|ACE2|[Tt]risomy (?:13|18|21)|MLH1|MSH2|CU?RB-65|BCL-?\d|JAK2|V617F|Q10|CYP\w+|COVID-19|SARS-CoV-2|HPV ?(?:16|18)|HSV-?[12]|HHV-?\d|HTLV-1|NS1|S100|TP53|KIT|999|111|D[23]|beta-[12]|[Pp]hosphodiesterase-\d|COX-[12]|factor [IVX]+a?|Xa|FEV1|CK-MB|ST2|K1|\w*\d\w*-HT)\b/g;
// Figures spelled out in words are figures too: "within two hours", "one in ten", "about half", "doubled", "once weekly".
const NUM = '(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|eighteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)', TIME = '(?:seconds?|minutes?|hours?|days?|weeks?|months?|years?|decades?)', TIMES = '(?:seconds|minutes|hours|days|weeks|months|years|decades)';
const WORDS = new RegExp(['per cent|percent|milligrams?|micrograms?|millilitres?|units? per', `${NUM}(?:[- ](?:to|or)[- ]${NUM})?[- ](?:more )?${TIME}`, `within (?:an? |half an? )?(?:minutes?|hour|day|week|month|year)`, `(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth) (?:decade|week|month)`,
  `${NUM} (?:in|out of) (?:every )?(?:${NUM}|a hundred|a thousand)`, `(?:about|around|nearly|almost|over|more than|less than|up to) (?:a |one )?(?:half|third|quarter)`, `(?:two|three)[- ](?:thirds|quarters|fifths)`, `a (?:third|quarter|fifth|tenth) of`, 'doubled|doubles the|tripled?s? the|\\w+fold|hundreds|thousands', `(?:once|twice|three times|four times)[- ](?:nightly|daily|weekly|monthly|yearly|(?:a|an|each|every|per|in) (?:hour|day|night|week|month|year))`, '(?:every other|alternate|every second) (?:day|week|month)s?',
  // a limit or a time window in words: "five or more", "at least two", "days or even weeks", "a few hours" (24 Dec 2026)
  `(?!one\\b)${NUM} or (?:more|fewer|less)`, `(?:at least|at most|fewer than|less than|up to|more than(?! one\\b)|over(?! one\\b)|under(?! one\\b)) ${NUM}`, `${TIMES},?(?: \\w+ \\w+,?)? (?:or|to|and)(?: even)? ${TIMES}`, '(?:a few|several) (?:minutes|hours)',
  // how many times the risk, and a length of time that ends in one: "twice the risk", "two to four times", "minutes to an hour" (24 Dec 2026)
  `${NUM} (?:to|or) ${NUM} times`, `${NUM} times (?:the|as|more|less|higher|lower|greater|larger|that)`, `(?:twice|double) (?:the|as|that)`, `(?:${NUM}|a single) (?:\\w+ ){0,2}(?:doses?|injections?)(?! at (?:the same time|once))`, `within (?:about|around) an? (?:minute|hour|day|week|month|year)`, `(?:up to|about|around) an? (?:minute|hour|day|week|month|year)`, `(?:minutes?|hours?|days?|weeks?|months?) (?:to|or) (?:an?|one) (?:hour|day|week|month|year)`,
  // an amount to take: "two tablets", "five times a day", "half the dose"
  `${NUM} (?:\\w+ )?(?:tablets?|capsules?|puffs?|grams?|drops?|sprays?|sachets?|spoonfuls?|times (?:a|an|each|every|per) \\w+|(?:working|calendar) days?)`, 'thrice', 'half (?:the|a|an|of the) (?:usual |normal )?(?:dose|tablet|hour)', `one[- ](?:half|third|quarter|fifth|tenth)`].map(x => `\\b(?:${x})\\b`).join('|') + '|[½¼¾⅓⅔]', 'i');
export const hasFigure = (t) => /\d|%/.test(String(t || '').replace(NAMES, '')) || WORDS.test(t || '');
// Lines left out by hand after a read-through, until the topic is fixed: content/open/draft-holds.csv (topic, line, why; a line of * holds the whole story).
export const HOLDS = new Set(load('content/open/draft-holds.csv').map(r => `${r.topic}|${r.line}`));

const ctx = {}; vm.runInNewContext(read('app/assets/stories.js') + ';this.S=STORIES', ctx);
const LIVE = new Set(Object.keys(ctx.S));
// A condition, a drug and an "In practice" topic each have a page that can show a draft; anything else waits until it is listed.
const PAGES = new Set(); { const t = read('app/assets/topics.js'); for (const k of ['TOPIC_RAW', 'DRUG_RAW', 'PRACTICE_RAW']) for (const l of t.split(`const ${k} = \``)[1].split('`')[0].split('\n')) PAGES.add(l.split('|')[0].trim()); }

export function draftOf(dir, live = LIVE) {
  const base = `content/open/${dir}/`; if (!has(base + 'story.json') || !has(base + 'statements.csv')) return null;
  const st = JSON.parse(read(base + 'story.json')); if (live.has(st.topic)) return null;
  if (HOLDS.has(`${st.topic}|*`)) return { topic: st.topic, off: 'held whole after a read-through' };
  const checks = readdirSync(new URL(base, ROOT)).filter(f => /^storycheck\..+\.csv$/.test(f));
  const texts = new Set([st.idea, ...(st.remember || []), ...st.steps.flatMap(s => [s.bridge, ...s.pts.map(p => p.short)])]);
  // a verdict counts only against the wording it read
  if (checks.some(f => load(base + f).some(v => v.verdict && !unread(v) && v.verdict !== 'confirmed' && texts.has(v.text)))) return { topic: st.topic, off: 'a checker disputed a line' };
  const claims = load(base + 'statements.csv'), rows = (n) => claims[n - 2];
  const bad = new Set([...load(base + 'numbers.csv').filter(r => r.result === 'held').map(r => +r.row), ...load(base + 'consensus.csv').filter(r => r.status === 'held' || r.disagreement /* a row still waiting for a second reader is not a disputed one */).map(r => +r.row), ...heldRows(base)]);
  const files = new Map(), src = (c) => { if (!files.has(c.source_id)) files.set(c.source_id, JSON.parse(read(`content/open-sources/${c.source_id}.json`))); return files.get(c.source_id); };
  const name = (j) => j.kind === 'article' ? `${(j.authors || '').split(',')[0].replace(/ et al$/, '').replace(/ [A-Z]{1,4}$/, '')} ${j.year}` : j.kind === 'nhs' ? 'NHS' : j.kind === 'govuk' ? 'GOV.UK' : j.title;
  // A linking or closing line names no row, so one that mostly repeats a held or disputed statement is found by its words.
  const words = (t) => new Set((String(t || '').toLowerCase().match(/[a-z]{4,}/g) || []).map(w => w.replace(/(ies|es|s|ed|ing)$/, '')));
  const badWords = [...bad].map(rows).filter(Boolean).map(c => words([c.subject, c.relation, c.object].join(' ')));
  const saysBad = (t) => { const w = [...words(t)]; return w.length > 2 && badWords.some(b => w.filter(x => b.has(x)).length >= w.length * 0.75); };
  const used = new Set(), out = [], drop = (x) => hasFigure(x) || HOLDS.has(`${st.topic}|${x}`);
  if (drop(st.idea)) return { topic: st.topic, off: 'the big idea has a figure or is held by hand' };
  // a big idea that rests on a held or disputed statement is left out by itself, like any other line; the rest of the draft stays
  const idea = (st.idea_rows || []).some(r => bad.has(r)) ? {} : { idea: st.idea };
  for (const s of st.steps) {
    const pts = s.pts.filter(p => p.short && !drop(p.short) && !bad.has(p.row) && rows(p.row)).map(p => { const c = rows(p.row); used.add(c.source_id); return { t: p.short, src: name(src(c)) }; });
    if (pts.length) out.push({ h: s.h, ...(!s.bridge || drop(s.bridge) || saysBad(s.bridge) || pts.some(p => repeats(s.bridge, p.t)) ? {} : { bridge: s.bridge }), ...(s.section ? { section: s.section } : {}), pts });
  }
  // Rule J: when the 999 line is hidden (held, disputed, or it has a figure), the softer "serious side effect: call 111" line goes too.
  if (!out.some(s => s.pts.some(p => HARD_HELP.test(p.t)))) { for (const s of out) s.pts = s.pts.filter(p => !SOFT_HELP.test(p.t)); for (let i = out.length - 1; i >= 0; i--) if (!out[i].pts.length) out.splice(i, 1); }
  if (out.length < 3) return { topic: st.topic, off: 'fewer than three steps left' };
  return { topic: st.topic, draft: { status: 'unchecked', written: '22 Dec 2026', ...idea, steps: out, remember: (st.remember || []).filter(t => !drop(t) && !saysBad(t)), gaps: (st.gaps || []).map(g => g.t), sources: [...used].map(id => files.get(id).credit || claims.find(c => c.source_id === id).source) } };
}

export function build() {
  const D = {}, off = []; for (const d of readdirSync(new URL('content/open/', ROOT)).sort()) { if (d.includes('.')) continue; const r = draftOf(d); if (!r) continue; if (r.draft && !PAGES.has(r.topic)) off.push(`${r.topic}: no page can show it yet`); else if (r.draft) D[r.topic] = r.draft; else off.push(`${r.topic}: ${r.off}`); }
  const text = '// Draft stories, NOT CHECKED: no two independent checkers have confirmed them. Built by tools/build-drafts.mjs; edit the topic\'s story.json, not this.\n// Never merge these into STORIES and never read them for questions, cards, links or search.\nconst DRAFTS = ' + JSON.stringify(Object.fromEntries(Object.entries(D).sort(([a], [b]) => a < b ? -1 : 1)), null, 1) + ';\n';
  return { D, off, text };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { D, off, text } = build(), f = new URL('app/assets/drafts.js', ROOT);
  if (process.argv.includes('--check')) { if (!existsSync(f) || readFileSync(f, 'utf8') !== text) { console.log('✗ app/assets/drafts.js is out of date. Run: node tools/build-drafts.mjs'); process.exit(1); } console.log('✓ app/assets/drafts.js is up to date'); }
  else { writeFileSync(f, text); console.log(`${Object.keys(D).length} draft stories written, ${Math.round(text.length / 1024)} KB`); off.forEach(x => console.log('  left out: ' + x)); }
}
