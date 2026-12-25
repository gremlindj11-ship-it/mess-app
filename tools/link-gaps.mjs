// Links pipeline L5 (claude/links-pipeline.md v2): what is missing, ranked by need, not by how many topics point there.
//   node tools/link-gaps.mjs [folder]   writes content/open/links-wanted.md (or into the folder given, for the test)
// Wanted links: a pair of topics with no agreed link (content/open/links.csv) that
//   3. a path needs (content/open/paths-wanted.json: pairs Sofia's plan names as path stages), then
//   2. is a look-alike pair (a "Confused with" item in a topic's coverage.csv that names another Mess topic), then
//   1. the topic web lists as related (app/assets/topics.js), between two topics Mess has written,
// and only then by how many of these reasons it has. Wanted links go to stage 1 (sources) of the content pipeline as things
// to look for; Wanted topics (links pointing at topics Mess hasn't written) go to the queue. Neither is filled from memory.
// Held: every link the log rejected, with why, so nobody suggests it again.
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { objs } from './rights.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url)), OPEN = join(ROOT, 'content', 'open'), OUT = process.argv[2] || OPEN;
const read = (f) => existsSync(f) ? objs(readFileSync(f, 'utf8')) : [];
const RAW = {}; vm.runInNewContext(readFileSync(join(ROOT, 'app/assets/topics.js'), 'utf8') + ';this.T=TOPIC_RAW', RAW);
const web = RAW.T.split('\n').filter(l => l.includes('|')).map(l => l.split('|')).map(([n, al, , rel]) => ({ name: n.trim(), names: [n.trim(), ...(al || '').split(',').map(x => x.trim()).filter(x => x.length > 2)], related: (rel || '').split(',').map(x => x.trim()).filter(Boolean) }));
const byName = new Map(web.map(t => [t.name, t]));
// a folder may name its topic by an alias ("Type 2 diabetes"): resolve it to the listed name (review on #378)
const alias = new Map(web.flatMap(t => t.names.map(n => [n.toLowerCase(), t.name]))), canon = (t) => alias.get(String(t || '').trim().toLowerCase()) || t;

// topics Mess has written: a content/open folder with at least one agreed row in evidence.js
const E = {}; vm.runInNewContext(readFileSync(join(ROOT, 'app/assets/evidence.js'), 'utf8') + ';this.E=EVIDENCE', E);
const written = new Set(Object.values(E.E).flat().map(x => canon(x.topic)));
const folders = readdirSync(OPEN, { withFileTypes: true }).filter(e => e.isDirectory() && existsSync(join(OPEN, e.name, 'statements.csv'))).map(e => e.name);
const topicOf = Object.fromEntries(folders.map(f => [f, canon((read(join(OPEN, f, 'statements.csv'))[0] || {}).topic)]).filter(([, t]) => t));

const LINKS = read(join(OPEN, 'links.csv'));
const pairKey = (a, b) => [canon(a), canon(b)].sort().join(' ↔ ');
const agreedPairs = new Set(LINKS.filter(l => l.status === 'agreed').map(l => pairKey(l.from_topic, l.to_topic)));
const logged = {}; for (const l of LINKS) (logged[pairKey(l.from_topic, l.to_topic)] ||= []).push(l.status);

const wanted = new Map();
const want = (a, b, weight, why) => { if (!a || !b || a === b) return; const k = pairKey(a, b); if (agreedPairs.has(k)) return;
  const w = wanted.get(k) || { pair: k, weight: 0, why: [] }; w.weight = Math.max(w.weight, weight); if (!w.why.includes(why)) w.why.push(why); wanted.set(k, w); };
const PATHS = existsSync(join(OPEN, 'paths-wanted.json')) ? JSON.parse(readFileSync(join(OPEN, 'paths-wanted.json'), 'utf8')).paths : [];
for (const p of PATHS) for (const [a, b] of p.pairs) want(a, b, 3, `${p.name} path`);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const lookNoTopic = [];
for (const f of folders) { const t = topicOf[f], cov = join(OPEN, f, 'coverage.csv'); if (!t || !existsSync(cov)) continue;
  for (const item of read(cov).filter(r => /confused/i.test(r.group))) {
    const hits = web.filter(o => o.name !== t && o.names.some(n => new RegExp(`(^|[^A-Za-z])${esc(n)}([^A-Za-z]|$)`, /^[A-Z]{2,5}$/.test(n) ? '' : 'i').test(item.item)));
    if (hits.length) hits.forEach(o => want(t, o.name, 2, `look-alike in ${f} checklist: "${item.item}"`)); else lookNoTopic.push(`${t}: ${item.item}`);
  } }
for (const t of web.filter(t => written.has(t.name))) for (const r of t.related) if (written.has(r)) want(t.name, r, 1, 'related in the topic web');

const ranked = [...wanted.values()].sort((x, y) => y.weight - x.weight || y.why.length - x.why.length || x.pair.localeCompare(y.pair));
const NEED = { 3: 'a path needs it', 2: 'look-alike pair', 1: 'related in the topic web' };

// wanted topics: link targets Mess hasn't written, ranked by need the same way
const pathTopics = new Set(PATHS.flatMap(p => p.pairs.flat()));
const tgt = {}; for (const l of LINKS.filter(l => l.to_status && l.to_status !== 'written')) { const t = (tgt[l.to_topic] ||= { from: new Set(), n: 0, kept: 0 }); t.from.add(l.from_topic); t.n++; if (!/^rejected/.test(l.status)) t.kept++; }
for (const t of pathTopics) if (!written.has(t) && !tgt[t]) tgt[t] = { from: new Set(), n: 0, kept: 0 };
const needOf = (t) => pathTopics.has(t) ? 3 : web.some(w => written.has(w.name) && w.related.includes(t)) ? 1 : 0;
const topics = Object.entries(tgt).sort((a, b) => needOf(b[0]) - needOf(a[0]) || b[1].from.size - a[1].from.size || a[0].localeCompare(b[0]));

const held = LINKS.filter(l => /^rejected/.test(l.status));
const why = {}; for (const h of held) { const r = h.status + ': ' + (h.reason || '').replace(/^.*?: /, '').slice(0, 80); why[r] = (why[r] || 0) + 1; }
writeFileSync(join(OUT, 'links-wanted.md'), [
  '# Links and topics wanted (links pipeline L5)', '',
  'Built by `node tools/link-gaps.mjs` from links.csv, coverage.csv "Confused with" items, the topic web and paths-wanted.json. Do not edit by hand.',
  'Ranked by need: a path needs it, then a look-alike pair, then related in the topic web; count only breaks ties. Nothing here is a claim: a wanted link is something to look for in a source (content pipeline stage 1), never to write from memory.', '',
  `## Wanted links (${ranked.length})`, '', '| Pair | Need | Why | In the log now |', '|---|---|---|---|',
  ...ranked.map(w => `| ${w.pair} | ${NEED[w.weight]} | ${w.why.join('; ')} | ${(logged[w.pair] || []).join(', ') || 'no candidate'} |`), '',
  `## Look-alikes with no Mess topic yet (${lookNoTopic.length})`, '', ...lookNoTopic.map(x => `- ${x}`), '',
  `## Wanted topics (${topics.length})`, '', '| Topic | Need | Linked from | Links (still in play) |', '|---|---|---|---|',
  ...topics.map(([t, v]) => `| ${t} | ${needOf(t) === 3 ? 'a path needs it' : needOf(t) === 1 ? 'related in the topic web' : 'linked only'} | ${[...v.from].sort().join(', ') || '(path plan)'} | ${v.n} (${v.kept}) |`), '',
  `## Held links (${held.length}): rejected, kept so they are not suggested again`, '', '| Why | Links |', '|---|---|',
  ...Object.entries(why).sort((a, b) => b[1] - a[1]).map(([r, n]) => `| ${r} | ${n} |`), 'Each one, with its row and full reason, is in links.csv.', ''].join('\n'));
console.log(`✓ links-wanted.md: ${ranked.length} wanted links (${[3, 2, 1].map(w => `${ranked.filter(x => x.weight === w).length} ${NEED[w]}`).join(', ')}); ${topics.length} wanted topics; ${held.length} held links`);
