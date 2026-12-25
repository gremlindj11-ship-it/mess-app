// Second-source pipeline, stage 2 (claude/second-sources-pipeline.md, Sofia 11 Dec 2026): for every held figure, look for
// another open source that gives the same figure, so tools/check-numbers.mjs can find it and the row can be released.
// Searches only: nothing found here goes to a model. It runs in mess-app's "Find second sources" Action (the cloud session
// can't reach Europe PMC or Wikipedia). The Action then saves what this lists with tools/fetch-open.mjs, which reads each
// licence from the source itself and refuses anything not open, exactly as it does for any other save.
//
//   node tools/find-seconds.mjs plan [--topics a,b|all] [--max-topic 6] [--max 60] [--minutes 45]   searches, then writes the two files below
//   node tools/find-seconds.mjs queue                       adds what was saved to each topic's "(figures)" row in queue.md
//   node tools/find-seconds.mjs queries [--topics a,b]      prints the searches it would run (no network)
//
// Engines, each tried for every held figure:
//   europepmc   full-text search for the figure written every way ("5-6 months", "5 to 6 months", "five to six months") in
//               CC BY or CC0 open-access articles whose title or abstract names the statement's subject or the topic
//   citation    the same figure phrases, limited to the articles the row's own source cites (its reference list on
//               Europe PMC), so the original study is found when it is open
//   wikipedia   the figure phrase and the subject across English Wikipedia. Wikipedia is a second source only, and never for
//               a dose, threshold or time window (Sofia, 7 Dec), so those figures skip it
// A bare number with no unit ("4", "65") is not searched: no phrase search can tell one "4" from another.
//
// Three gates before a source is listed:
//   licence   Europe PMC's licence field must say cc by or cc0 (fetch-open reads the article's own licence statement again
//             when it saves it, and refuses the rest); Wikipedia is in the register as a second source
//   register  a host the rights register marks frozen or link-only is never listed
//   sentence  the source's own text is fetched and must hold a sentence that tools/check-numbers.mjs would count: the same
//             figure (or, for a figure that is not a dose, threshold or time window, a range that contains it) and at least
//             two of the statement's content words. So a listed source is one the numbers check will find, not just a
//             paper that mentions "5%" somewhere.
//
// Writes content/open-sources/wanted.txt (one PMCID or address per line, for the save step) and content/open/seconds-found.csv
// (topic, row, figure, engine, target, match, sentence, title, licence: why each source was listed).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { objs, REGISTER, journalRefused } from './rights.mjs';
import { figures, kindOf, tokens, inSentence, nearIn, clean } from './check-numbers.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), OPEN = join(ROOT, 'content', 'open'), SRC = join(ROOT, 'content', 'open-sources');
const ACT = new Set(['dose', 'threshold', 'time window']);
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const SYN = [['cancer', 'carcinoma'], ['tumour', 'tumor'], ['anaemia', 'anemia'], ['oesophag', 'esophag'], ['haem', 'hem'], ['oedema', 'edema'], ['diarrhoea', 'diarrhea'], ['paediatric', 'pediatric'], ['ischaem', 'ischem'], ['coeliac', 'celiac']];

// ---- what is wanted ----
// "70% [other]; 20 to 30% [other] (near match to review: …)" → [{ raw: '70%', kind: 'other' }, …]
export function parseMissing(s) {
  return [...String(s || '').matchAll(/(?:^|;\s+)(.+?) \[(dose|threshold|time window|other)\]/g)].map(m => ({ raw: m[1].trim(), kind: m[2] }));
}
// Every way a source might write the figure: digits and words, every dash, "to", "%" and "per cent"
export function variants(raw) {
  const r = String(raw).replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim(), out = new Set([r]);
  const word = (n) => Number.isInteger(+n) && +n >= 0 && +n < NUMW.length ? NUMW[+n] : null, num = (x) => NUMW.indexOf(String(x).toLowerCase());
  const units = (u) => !u ? [''] : u === '%' ? ['%', ' per cent', ' percent'] : [' ' + u];
  let m;
  if ((m = /^(\d+(?:\.\d+)?)\s?(?:-|to)\s?(\d+(?:\.\d+)?)\s?(.*)$/.exec(r))) {
    const [, a, b, u] = m;
    for (const t of units(u)) { out.add(`${a}-${b}${t}`); out.add(`${a}–${b}${t}`); out.add(`${a} to ${b}${t}`); }
    if (u === '%') { out.add(`${a}% to ${b}%`); out.add(`${a}%-${b}%`); out.add(`${a}%–${b}%`); }
    if (word(a) && word(b) && u && u !== '%') out.add(`${word(a)} to ${word(b)} ${u}`);
  } else if ((m = /^([a-z]+) to ([a-z]+)\s?(.*)$/i.exec(r)) && num(m[1]) > 0 && num(m[2]) > 0) {
    const a = num(m[1]), b = num(m[2]), u = m[3] ? ' ' + m[3] : ''; out.add(`${a}-${b}${u}`); out.add(`${a}–${b}${u}`); out.add(`${a} to ${b}${u}`);
  } else if ((m = /^(\d+(?:\.\d+)?)\s?(.*)$/.exec(r))) {
    const [, a, u] = m; for (const t of units(u)) out.add(`${a}${t}`); if (word(a) && u && u !== '%') out.add(`${word(a)} ${u}`);
  } else if ((m = /^([a-z]+)\s(.+)$/i.exec(r)) && num(m[1]) > 0) out.add(`${num(m[1])} ${m[2]}`);
  return [...out];
}
// The phrases that name what the statement is about: its subject when short, and the topic's name; British and American spellings
export function subjectPhrases(subject, topic) {
  const tidy = (s) => String(s || '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9' -]+/g, ' ').replace(/^(the|a|an|most|some|many|people with|untreated|severe|acute|chronic)\s+/, '').replace(/\s+/g, ' ').trim();
  const base = [tidy(subject), tidy(topic)].filter((p, i, a) => p && p.split(' ').length <= 4 && a.indexOf(p) === i); if (!base.length && tidy(topic)) base.push(tidy(topic)); // a long name is still better than none
  const out = new Set(base);
  for (const p of base) for (const [uk, us] of SYN) { if (p.includes(uk)) out.add(p.replaceAll(uk, us)); }
  return [...out];
}
const q = (s) => `"${String(s).replace(/"/g, '')}"`;
export function epmcQuery(fig, phrases, { cites = [] } = {}) {
  const f = '(' + variants(fig.raw).map(q).join(' OR ') + ')';
  const about = cites.length ? '(' + cites.map(id => `EXT_ID:${id}`).join(' OR ') + ')' : '(' + phrases.flatMap(p => [`TITLE:${q(p)}`, `ABSTRACT:${q(p)}`]).join(' OR ') + ')';
  return `${f} AND ${about} AND (LICENSE:"cc by" OR LICENSE:"cc0") AND OPEN_ACCESS:y`;
}
export const wikiQuery = (fig, phrases) => `${q(variants(fig.raw)[0])} ${q(phrases[0] || '')}`;
export const licenceOk = (l) => /^cc[ -]?(by|0)$/i.test(String(l || '').trim()) || String(l) === 'cc by or cc0 (search filter)';

// The sentence gate: the same test tools/check-numbers.mjs applies to a saved source, run on the source's text before it is saved.
// Returns { match: 'exact' | 'near', sentence } for the best sentence, or null.
export function findSentence(text, statement, figRaw, { topic = '' } = {}) {
  const fig = figures(statement).find(f => f.raw === figRaw) || figures(figRaw)[0]; if (!fig) return null;
  const kind = kindOf(fig, statement), skip = new Set(String(topic).toLowerCase().match(/[a-z]{5,}/g) || []), words = tokens(statement, skip);
  let best = null;
  for (const s of String(text).split(/(?<=[.!?])\s+(?=[A-Z0-9("'])|\s*={2,}[^=]*={2,}\s*|\n+/)) {
    if (s.length > 1200) continue;
    const exact = inSentence(fig, s), near = !exact && !ACT.has(kind) && nearIn(fig, s); if (!exact && !near) continue;
    const n = [...tokens(s, skip)].filter(w => words.has(w)).length; if (n < (exact ? 2 : 3)) continue;   // a near match needs more shared words
    const score = n + (exact ? 100 : 0); if (!best || score > best.score) best = { match: exact ? 'exact' : 'near', sentence: s.replace(/\s+/g, ' ').trim().slice(0, 400), score };
  }
  return best && { match: best.match, sentence: best.sentence };
}
// JATS XML or HTML to plain text: references and tables out (a reference list is other people's titles; a table has no sentences)
export const plain = (xml) => clean(String(xml).replace(/<ref-list[\s\S]*?<\/ref-list>/g, ' ').replace(/<table-wrap[\s\S]*?<\/table-wrap>/g, ' ').replace(/<xref[^>]*>[\s\S]*?<\/xref>/g, '')
  .replace(/<\/(p|title|sec|abstract|li|h\d)>/g, '. ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x2013;|&#8211;|&ndash;/g, '-').replace(/&#x0?25;|&#37;|&percnt;/g, '%').replace(/&nbsp;|&#160;|&#xa0;/gi, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+\./g, '.').replace(/\.(\s*\.)+/g, '.').replace(/\s+/g, ' '));

// held rows to work on, from figures-wanted.csv (written by check-numbers --all)
// ---- independence: a second source must not be the first one again ----
// Authors as "surname initials" keys. Any shared author means the two papers are not independent (strict on purpose:
// a common name costs one candidate, a missed overlap costs a false "two sources agree").
export const authorKeys = (s) => String(s || '').replace(/\.$/, '').split(',').map(a => a.trim().toLowerCase().normalize('NFKD').replace(/[^a-z ]/g, '')).filter(a => a.length > 3);
export const sharedAuthors = (a, b) => { const B = new Set(authorKeys(b)); return authorKeys(a).filter(x => B.has(x)); };
const flat = (t) => String(t).toLowerCase().replace(/[^a-z0-9%]+/g, ' ').trim();
// Does the candidate cite the row's own source (by PMID or DOI)? 'sentence' = for the matched sentence itself (then it
// is the same figure passed on, not a second source); 'elsewhere' = somewhere else in the paper; '' = not at all.
// A numbered range such as [3-7] names only its ends in the XML, so a source inside a range is not seen: stated limit.
export function citesOwn(xml, own, sentence) {
  const X = String(xml), ids = [own && own.pmid && new RegExp(`pub-id-type="pmid"[^>]*>\\s*${own.pmid}\\s*<`), own && own.doi && new RegExp(own.doi.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*<', 'i')].filter(Boolean);
  if (!ids.length) return '';
  const rids = [...X.matchAll(/<ref\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/ref>/g)].filter(m => ids.some(re => re.test(m[2]))).map(m => m[1]);
  if (!rids.length) return '';
  const body = X.replace(/<ref-list[\s\S]*?<\/ref-list>/g, ' '), S = flat(sentence);
  for (const m of body.matchAll(/<xref\b[^>]*\brid="([^"]+)"[^>]*>/g)) {
    if (!m[1].split(/\s+/).some(r => rids.includes(r))) continue;
    const tail = flat(plain(body.slice(Math.max(0, m.index - 700), m.index).replace(/^[^<]*>/, ''))).split(' ').slice(-6).join(' ');
    if (tail && S.includes(tail)) return 'sentence';
  }
  return 'elsewhere';
}

export function wanted({ topics = [] } = {}) {
  const f = join(OPEN, 'figures-wanted.csv'); if (!existsSync(f)) throw new Error('content/open/figures-wanted.csv is missing: run node tools/check-numbers.mjs --all');
  const rows = objs(readFileSync(f, 'utf8')).filter(r => !topics.length || topics.includes(r.topic)), stmts = {};
  return rows.map(r => {
    const st = stmts[r.topic] ||= objs(readFileSync(join(OPEN, r.topic, 'statements.csv'), 'utf8')), s = st[Number(r.row) - 2] || {};
    return { topic: r.topic, name: (st[0] || {}).topic || r.topic, row: Number(r.row), statement: r.statement, own: s.source_id || '', phrases: subjectPhrases(s.subject || '', (st[0] || {}).topic || r.topic), figs: parseMissing(r.missing) };
  });
}

// ---- network (the Action only) ----
const EPMC = 'https://www.ebi.ac.uk/europepmc/webservices/rest', UA = { 'user-agent': 'mess-find-seconds/1 (free study app; open-licensed sources only)' };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const cache = new Map(), once = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };
const stats = { requests: 0, failed: 0, ms: {}, s2: { calls: 0, snippets: 0, inPmc: 0, open: 0 }, oa: { calls: 0, works: 0, inPmc: 0, open: 0 } };
async function get(u, as = 'json', what = 'other', headers = {}) {
  const t0 = Date.now(); stats.requests++;
  try { for (let t = 0; t < 2; t++) { try { const r = await fetch(u, { headers: { ...UA, ...headers }, signal: AbortSignal.timeout(20000) }); if (r.ok) { const v = as === 'json' ? await r.json() : await r.text(); await sleep(120); return v; } if (r.status < 500 && r.status !== 429) break; } catch { } await sleep(1500); } stats.failed++; return null; }
  finally { stats.ms[what] = (stats.ms[what] || 0) + Date.now() - t0; }
}
async function epmcSearch(query, n = 8) {
  const d = await once('s' + n + query, () => get(`${EPMC}/search?` + new URLSearchParams({ query, format: 'json', pageSize: String(n), resultType: 'lite' }), 'json', 'search'));
  return ((d && d.resultList && d.resultList.result) || []).filter(x => x.pmcid && !journalRefused({ journal: x.journalTitle, doi: x.doi })).map(x => ({ id: String(x.pmcid).toUpperCase(), title: x.title || '', licence: x.license || 'cc by or cc0 (search filter)', authors: x.authorString || '' }));
}
const epmcXml = (pmcid) => once('t' + pmcid, async () => { const x = await get(`${EPMC}/${pmcid}/fullTextXML`, 'text', 'fulltext'); return x ? { xml: x, text: plain(x) } : { xml: '', text: '' }; });
const ownMeta = (own) => once('m' + own, async () => {
  if (!/^pmc\d+$/i.test(own || '')) return {};
  const a = await get(`${EPMC}/search?` + new URLSearchParams({ query: `PMCID:${own.toUpperCase()}`, format: 'json', resultType: 'lite' }), 'json', 'refs'), r = a && a.resultList && a.resultList.result[0];
  return r ? { pmid: r.pmid || '', doi: r.doi || '', authors: r.authorString || '' } : {};
});
const citedIds = (own) => once('c' + own, async () => {
  if (!/^pmc\d+$/i.test(own || '')) return [];
  const { pmid } = await ownMeta(own); if (!pmid) return [];
  const d = await get(`${EPMC}/MED/${pmid}/references?format=json&pageSize=1000`, 'json', 'refs');
  return ((d && d.referenceList && d.referenceList.reference) || []).filter(x => x.source === 'MED' && x.id).map(x => x.id).slice(0, 160);
});
// Semantic Scholar snippet search (discovery only: a hit counts only as a Europe PMC CC BY / CC0 full text, which is then
// fetched and gated like any other). Sofia's key allows 1 request a second: every S2 call waits its turn (at least 1.1 s
// apart, one at a time), and a 429 backs off 5, 10, then 20 s. No key, no S2 (S2_KEY, a mess-app secret).
const S2 = 'https://api.semanticscholar.org/graph/v1', S2KEY = process.env.S2_KEY || '';
let s2last = 0, s2chain = Promise.resolve();
export const s2Opts = { gap: 1100, backoff: 5000 };            // tests shorten the backoff, never the gap
export function s2(path, body) {
  const run = async () => {
    for (let t = 0; t < 4; t++) {
      const wait = s2last + s2Opts.gap - Date.now(); if (wait > 0) await sleep(wait); s2last = Date.now();
      const t0 = Date.now(); stats.requests++;
      try { const r = await fetch(S2 + path, { method: body ? 'POST' : 'GET', headers: { ...UA, 'x-api-key': S2KEY, ...(body ? { 'content-type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(20000) });
        if (r.status === 429) { await sleep(s2Opts.backoff * 2 ** t); continue; }
        if (r.ok) return await r.json(); stats.failed++; return null; }
      catch { await sleep(2000); }
      finally { stats.ms.s2 = (stats.ms.s2 || 0) + Date.now() - t0; }
    }
    stats.failed++; return null;
  };
  const p = s2chain.then(run, run); s2chain = p.catch(() => null); return p;
}
async function s2Search(fig, phrases) {
  if (!S2KEY) return [];
  const d = await s2('/snippet/search?' + new URLSearchParams({ query: `${variants(fig.raw)[0]} ${phrases[0] || ''}`.trim(), limit: '6' }));
  stats.s2.calls++; const ids = [...new Set(((d && d.data) || []).map(x => x.paper && x.paper.corpusId).filter(Boolean))]; stats.s2.snippets += ids.length; if (!ids.length) return [];
  const papers = await s2('/paper/batch?fields=externalIds,title,authors', { ids: ids.map(i => 'CorpusId:' + i) }) || [];
  const out = [];
  for (const p of papers) { const pmc = p && p.externalIds && p.externalIds.PubMedCentral; if (!pmc) continue;
    stats.s2.inPmc++; const id = 'PMC' + String(pmc).replace(/^PMC/i, ''); const ok = await epmcSearch(`PMCID:${id} AND (LICENSE:"cc by" OR LICENSE:"cc0")`, 1);
    if (ok.length) stats.s2.open++;
    if (ok.length) out.push({ ...ok[0], authors: ok[0].authors || (p.authors || []).map(a => a.name).join(', ') }); }
  return out;
}
// OpenAlex search (discovery only, like S2): works whose full text or abstract has the figure, kept only when they are in
// PMC and Europe PMC confirms CC BY or CC0. The free key (OPENALEX_KEY, a mess-app secret) allows $1 a day, a search costs
// $0.001, so a run makes at most oaOpts.max searches. The key goes in a header, never in a URL that could be logged.
const OA = 'https://api.openalex.org/works', OAKEY = process.env.OPENALEX_KEY || '';
export const oaOpts = { max: 400 };
export const oaPmcid = (w) => { const m = String((w && w.ids && w.ids.pmcid) || '').match(/(?:PMC|\/|^)(\d+)\/?$/i); return m ? 'PMC' + m[1] : ''; };
async function oaSearch(fig, phrases) {
  if (!OAKEY || stats.oa.calls >= oaOpts.max) return [];
  stats.oa.calls++;
  const d = await get(OA + '?' + new URLSearchParams({ search: `"${variants(fig.raw)[0]}" ${phrases[0] || ''}`.trim(), filter: 'is_oa:true', per_page: '8', select: 'id,ids,title,authorships' }), 'json', 'openalex', { authorization: 'Bearer ' + OAKEY });
  const works = (d && d.results) || []; stats.oa.works += works.length;
  const out = [];
  for (const w of works) { const id = oaPmcid(w); if (!id) continue;
    stats.oa.inPmc++; const ok = await epmcSearch(`PMCID:${id} AND (LICENSE:"cc by" OR LICENSE:"cc0")`, 1);
    if (!ok.length) continue; stats.oa.open++;
    out.push({ ...ok[0], authors: ok[0].authors || (w.authorships || []).map(a => a.author && a.author.display_name).filter(Boolean).join(', ') }); }
  return out;
}
async function wikiSearch(query, n = 3) {
  const d = await get('https://en.wikipedia.org/w/api.php?' + new URLSearchParams({ action: 'query', list: 'search', srsearch: query, srlimit: String(n), srnamespace: '0', format: 'json' }), 'json', 'wikisearch');
  return ((d && d.query && d.query.search) || []).map(x => ({ id: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(x.title.replace(/ /g, '_')), title: x.title, licence: 'CC BY-SA 4.0' }));
}
const wikiText = (title) => once('w' + title, async () => { const d = await get('https://en.wikipedia.org/w/api.php?' + new URLSearchParams({ action: 'query', prop: 'extracts', explaintext: '1', redirects: '1', titles: title, format: 'json' }), 'json', 'wikitext'); const p = d && d.query && Object.values(d.query.pages || {})[0]; return clean((p && p.extract) || ''); });

export const wikiId = (url) => 'wikipedia-' + decodeURIComponent(String(url).split('/wiki/')[1] || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const savedId = (r) => r.engine === 'wikipedia' ? wikiId(r.target) : String(r.target).toLowerCase();
const saved = (id) => existsSync(join(SRC, id + '.json'));
const NOHOSTS = (REGISTER.sources || []).filter(s => s.use === 'frozen' || s.use === 'link').flatMap(s => s.hosts || []);
export const blockedHost = (u) => { try { const h = new URL(u).hostname; return NOHOSTS.some(d => h === d || h.endsWith('.' + d)); } catch { return true; } };

async function plan({ topics, maxTopic, max, minutes }) {
  const out = [], list = [], perTopic = {}, skipped = [], same = [], t0 = Date.now(), all = wanted({ topics }); let done = 0, unsearched = 0;
  for (const w of all) {
    done++;
    // a time budget: what is not reached tonight is searched on the next run (the list is worked from the top, so vary --topics)
    const late = () => Date.now() - t0 > minutes * 60000;
    if (late()) { unsearched++; continue; }
    if (done % 10 === 0) console.log(`  ${done} of ${all.length} held rows, ${out.length} hits, ${Math.round((Date.now() - t0) / 1000)} s, ${stats.requests} requests (${stats.failed} failed)`);
    for (const f of w.figs) {
      if (late()) break;                                                                         // the budget holds inside a row too
      if (!/[%a-z]/i.test(f.raw.replace(/\bto\b/gi, ''))) { skipped.push(`${w.topic} row ${w.row}: ${f.raw}`); continue; }
      const hits = [];
      for (const h of await epmcSearch(epmcQuery(f, w.phrases))) hits.push({ ...h, engine: 'europepmc' });
      const cites = await citedIds(w.own);
      for (let i = 0; i < cites.length; i += 80) for (const h of await epmcSearch(epmcQuery(f, [], { cites: cites.slice(i, i + 80) }), 5)) hits.push({ ...h, engine: 'citation' });
      for (const h of await s2Search(f, w.phrases)) hits.push({ ...h, engine: 's2' });
      for (const h of await oaSearch(f, w.phrases)) hits.push({ ...h, engine: 'openalex' });
      if (!ACT.has(f.kind)) for (const h of await wikiSearch(wikiQuery(f, w.phrases))) hits.push({ ...h, engine: 'wikipedia' });
      // engines take turns, so the 6 full texts a figure gets are not all from one engine
      const turn = {}; hits.forEach(h => { h.k = (turn[h.engine] = (turn[h.engine] || 0) + 1); }); hits.sort((a, b) => a.k - b.k);
      const seen = new Set(); let fetched = 0;
      for (const h of hits) {
        if (late() || fetched >= 6) break;                                                      // at most 6 full texts a figure
        const r = { topic: w.topic, row: w.row, figure: f.raw, engine: h.engine, target: h.id, title: h.title.replace(/\s+/g, ' ').slice(0, 160), licence: h.licence };
        if (seen.has(h.id) || savedId(r) === w.own) continue; seen.add(h.id);
        if (h.engine === 'wikipedia' ? blockedHost(h.id) : !licenceOk(h.licence)) continue;                       // licence and register gates
        const own = h.engine === 'wikipedia' ? {} : await ownMeta(w.own), both = sharedAuthors(h.authors, own.authors);
        if (both.length) { same.push(`${w.topic} row ${w.row}: ${h.id} shares an author with ${w.own} (${both[0]})`); continue; }   // independence gate 1
        fetched++;
        const doc = h.engine === 'wikipedia' ? { xml: '', text: await wikiText(h.title) } : await epmcXml(h.id);
        const m = findSentence(doc.text, w.statement, f.raw, { topic: w.name }); if (!m) continue;                      // sentence gate
        const cites = citesOwn(doc.xml, own, m.sentence);
        if (cites === 'sentence') { same.push(`${w.topic} row ${w.row}: ${h.id} cites ${w.own} for this very sentence`); continue; }  // independence gate 2
        const note = [cites === 'elsewhere' ? "cites the row's source elsewhere" : '', h.engine === 'citation' ? "cited by the row's source" : ''].filter(Boolean).join('; ');
        out.push({ ...r, match: m.match, sentence: m.sentence, note });
        if (!saved(savedId(r)) && !list.includes(h.id) && (perTopic[w.topic] || 0) < maxTopic && list.length < max) { list.push(h.id); perTopic[w.topic] = (perTopic[w.topic] || 0) + 1; }
      }
    }
  }
  console.log(`  time by kind of request (s): ${Object.entries(stats.ms).map(([k, v]) => k + ' ' + Math.round(v / 1000)).join(', ')}; ${stats.requests} requests, ${stats.failed} failed${S2KEY ? `; Semantic Scholar: ${stats.s2.calls} searches, ${stats.s2.snippets} papers, ${stats.s2.inPmc} in PMC, ${stats.s2.open} CC BY or CC0` : ''}${OAKEY ? `; OpenAlex: ${stats.oa.calls} searches, ${stats.oa.works} works, ${stats.oa.inPmc} in PMC, ${stats.oa.open} CC BY or CC0` : ''}`);
  return { out, list, skipped, unsearched, same };
}
const C = ['topic', 'row', 'figure', 'engine', 'target', 'match', 'sentence', 'title', 'licence', 'note'], cell = (s) => /[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s);

// After the save step: each topic gets one "(figures)" row in queue.md's last table, naming the sources saved for it, so
// check-numbers searches them. Only sources that were really saved (fetch-open may have refused one) are added.
export function addToQueue(found, queueText, { isSaved = saved, nameOf = (t) => t } = {}) {
  const by = {}; for (const r of found) { const id = savedId(r); if (isSaved(id)) (by[r.topic] ||= new Set()).add(id); }
  const lines = queueText.replace(/\n+$/, '').split('\n');
  for (const [topic, ids] of Object.entries(by)) {
    const i = lines.findIndex(l => l.startsWith('|') && l.split('|')[1].trim() === topic && /\(figures\)\s*$/.test(l.split('|')[2] || ''));
    const have = i >= 0 ? lines[i].split('|')[3].split(/[\s,]+/).filter(Boolean) : [], all = [...new Set([...have, ...ids])].sort();
    const line = `| ${topic} | ${nameOf(topic)} (figures) | ${all.join(', ')} |`;
    if (i >= 0) lines[i] = line; else lines.push(line);
  }
  return lines.join('\n') + '\n';
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const [cmd, ...rest] = process.argv.slice(2), opt = (k, d) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : d; };
  const tv = opt('--topics', 'all'), topics = tv === 'all' ? [] : tv.split(',').map(x => x.trim()).filter(Boolean);
  if (topics.some(t => !/^[a-z0-9-]+$/.test(t))) { console.log('✗ --topics takes folder names separated by commas, or "all"'); process.exit(2); }
  if (cmd === 'queries') {
    for (const w of wanted({ topics })) for (const f of w.figs) console.log(`${w.topic} row ${w.row} ${f.raw} [${f.kind}]\n  epmc: ${epmcQuery(f, w.phrases)}${ACT.has(f.kind) ? '' : `\n  wiki: ${wikiQuery(f, w.phrases)}`}`);
  } else if (cmd === 'plan') {
    const { out, list, skipped, unsearched, same } = await plan({ topics, maxTopic: Number(opt('--max-topic', 6)), max: Number(opt('--max', 60)), minutes: Number(opt('--minutes', 45)) });
    writeFileSync(join(OPEN, 'seconds-found.csv'), [C.join(','), ...out.map(o => C.map(c => cell(o[c] ?? '')).join(','))].join('\n') + '\n');
    writeFileSync(join(SRC, 'wanted.txt'), `# find-seconds ${new Date().toISOString().slice(0, 10)} (${tv}): ${list.length} sources with a sentence that gives a held figure\n` + list.join('\n') + (list.length ? '\n' : ''));
    const rows = new Set(out.map(o => o.topic + '|' + o.row + '|' + o.figure));
    for (const x of same) console.log('  not independent, left out: ' + x);
    console.log(`✓ ${rows.size} held figures have a candidate sentence (${out.filter(o => o.match === 'exact').length} exact and ${out.filter(o => o.match === 'near').length} near hits; ${['europepmc', 'citation', 's2', 'openalex', 'wikipedia'].map(e => e + ' ' + out.filter(o => o.engine === e).length).join(', ')}); ${list.length} new sources listed in content/open-sources/wanted.txt; ${same.length} left out as not independent; ${skipped.length} bare numbers not searched${unsearched ? `; ${unsearched} held rows not reached in the time allowed` : ''}`);
  } else if (cmd === 'queue') {
    const f = join(OPEN, 'seconds-found.csv'); if (!existsSync(f)) { console.log('no seconds-found.csv: run plan first'); process.exit(1); }
    const qf = join(OPEN, 'queue.md'), nameOf = (t) => { try { return objs(readFileSync(join(OPEN, t, 'statements.csv'), 'utf8'))[0].topic || t; } catch { return t; } };
    writeFileSync(qf, addToQueue(objs(readFileSync(f, 'utf8')), readFileSync(qf, 'utf8'), { nameOf })); console.log('✓ queue.md (figures) rows updated');
  } else { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).join('\n')); process.exit(cmd ? 2 : 0); }
}
