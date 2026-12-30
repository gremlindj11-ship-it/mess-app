// Statements written from open sources: builds them, checks every quote word for word, and reports coverage.
// Run: node tools/check-open.mjs content/open/<topic> [--fill]
//   --fill   build statements.csv from statements.src.txt, copying each quote from the saved source by its address.
//            Quotes are copied by script and never typed, so a quote cannot drift from its source.
//   (none)   check statements.csv: every quote is still, word for word, the text at its address in the saved source;
//            no quote holds a set-aside marker or names guidance a model may not read; every source is one the rights
//            register allows; and write coverage.md (how much of coverage.csv has an agreed statement).
// A statement is "agreed" only when consensus.csv says two checkers that are not the writer both confirmed it.
// The columns match the old claims files, so tools/ai-factcheck.mjs and tools/consensus.mjs check these unchanged.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { quoteAt, guidanceProblem, guidanceAt, SET_ASIDE, SET_ASIDE_ART, RESTRICTED } from './fetch-open.mjs';
import { byId, mayWrite, OPEN, objs, ROOT, licenceOk } from './rights.mjs';

const args = process.argv.slice(2), dir = args.find(a => !a.startsWith('--')), FILL = args.includes('--fill');
if (!dir) { console.log('Usage: node tools/check-open.mjs content/open/<topic> [--fill]'); process.exit(2); }
const COLS = ['topic', 'step', 'subject', 'relation', 'object', 'how_often_or_sure', 'condition_or_population', 'numbers', 'level', 'misconception', 'mechanism_why', 'why_it_matters', 'source', 'source_version', 'source_url', 'source_quote', 'checked_on', 'also_in', 'disagreement', 'jurisdiction', 'status', 'source_id', 'source_at', 'covers'];
const STEPS = ['risk factors', 'pathophysiology', 'clinical features', 'consequences', 'investigations', 'management', 'complications', 'differential', 'prognosis', 'prevention', 'mechanism', 'indications', 'side effects', 'cautions', 'interactions', 'monitoring'];
const SURE = ['case', 'always', 'most', 'usually', 'often', 'some', 'sometimes', 'rarely', 'never', 'must', 'should', 'may', 'consider', 'do not'];
const q = (s) => '"' + String(s ?? '').replace(/"/g, '""') + '"', errs = [];
const docs = new Map(), doc = (id) => { if (!docs.has(id)) { const p = new URL(`content/open-sources/${id}.json`, ROOT); docs.set(id, existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null); } return docs.get(id); };
// NHS website terms (checked 1 Dec 2026): the quote is unchanged but not refreshed every 7 days, so it is "Information from the
// NHS website, as at DDMMYY"; Mess's own wording is adapted, so it carries the OGL line and is never credited to the NHS.
const asAt = (d) => { const [y, m, dd] = String(d || '').split('-'); return dd ? dd + m + y.slice(2) : ''; };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const readable = (d) => { const [y, m, dd] = String(d || '').split('-'); return dd ? `${Number(dd)} ${MONTHS[Number(m) - 1]} ${y}` : ''; };
// The credit keeps the terms' exact "as at DDMMYY"; the readable date comes after it, outside the credit's wording.
const label = (d) => d.kind === 'nhs' ? `Information from the NHS website, as at ${asAt(d.fetched)} (${readable(d.fetched)}): ${d.title}. Mess's wording contains public sector information licensed under the Open Government Licence v3.0.` : d.kind === 'govuk' ? 'GOV.UK: ' + d.title : d.kind === 'law' ? 'legislation.gov.uk: ' + d.title : `Article: ${d.authors}. ${d.title}. ${d.journal} ${d.year}`;
const srcFile = join(dir, 'statements.src.txt'), csvFile = join(dir, 'statements.csv');
// Jurisdiction comes from the saved source, never "UK" by default (content rules, 29 Dec 2026: every line used to be
// stamped "UK", so a line from an American or European paper read as the UK's). A statement is "UK" only when its
// source is a UK public body's page (UK_REGISTERS) or it is a "UK guidance recommends" line that passes guidanceProblem.
// Otherwise it takes the saved source's "jurisdiction" field (what the source as a whole is about; a paper that says UK
// gives "GB"), and "unknown" when the source has none. A statement that covers an "Elsewhere in the world" checklist item takes its own 10th part
// ("| @LMIC"), read from its quote, or else the source's field, and is refused without either. Allowed: "all",
// "unknown", country codes like IN or US, or one of REGIONS (check-claims.mjs holds the same list).
// A UK society's own position paper also counts (rules thread, 29 Dec 2026): its saved source names the society in "uk_society".
export const UK_REGISTERS = new Set(['nhs-website', 'gov-uk', 'legislation-gov-uk', 'mhra-par']);
// A "UK guidance" line is the UK's only when its quote says so too: kept guidance sentences of an open article (guidanceAt),
// or a quote that itself names the UK. The words "UK guidance" in Mess's own line prove nothing by themselves.
const ukLine = (d, where, quote, claim) => /\bUK guidance\b/.test(claim) && !guidanceProblem(d, where, quote, claim) && (guidanceAt(d, where).ok || /\b(UK|United Kingdom|British|NHS)\b/.test(quote));
// A paper about people in Britain is not UK practice: its lines say "GB" (the country), never "UK" (what the UK does).
const placeOf = (d, where, quote, claim) => UK_REGISTERS.has(d.register) || d.uk_society || ukLine(d, where, quote, claim) ? 'UK' : !d.jurisdiction ? 'unknown' : d.jurisdiction === 'UK' ? 'GB' : d.jurisdiction;
export const REGIONS = ['global', 'LMIC', 'high-income', 'Europe', 'North America', 'Latin America', 'sub-Saharan Africa', 'South Asia'];
const GEO = new RegExp(`^(all|unknown|${REGIONS.join('|')}|[A-Z]{2})(\\s*[,;]\\s*(${REGIONS.join('|')}|[A-Z]{2}))*$`);
const elsewhereItems = () => { const f = join(dir, 'coverage.csv'); if (!existsSync(f)) return new Set();
  return new Set(readFileSync(f, 'utf8').split('\n').slice(1).map(l => l.split(',')).filter(c => /^elsewhere in the world$/i.test((c[1] || '').trim())).map(c => c[0].trim())); };
const isElsewhere = (covers, items) => String(covers || '').split(/[;,\s]+/).filter(Boolean).some(x => items.has(x.replace(/p$/, '')));

if (FILL) {
  const lines = readFileSync(srcFile, 'utf8').split('\n'), short = {}, rows = [];
  // The header says which short name stands for which saved source: "N1 nhs-high-blood-pressure, T bihs-2025-...".
  for (const l of lines.filter(l => l.startsWith('#'))) for (const m of l.matchAll(/\b([A-Z][A-Z0-9]{0,3}) ([a-z0-9][a-z0-9-]{4,})/g)) short[m[1]] = m[2];
  // the topic's name is the first heading line, up to its colon ("# Parkinson's disease: ...", "# Pre-eclampsia: ...")
  const topic = (lines.find(l => /^# [A-Z][^:]*:/.test(l)) || '# Topic:').slice(2).split(':')[0].trim();
  const away = elsewhereItems();
  lines.forEach((l, i) => { if (!l.trim() || l.startsWith('#')) return; const p = l.split(' | ').map(x => x.trim()), at = `${srcFile} line ${i + 1}`;
    const geo = p.length === 10 && p[9].startsWith('@') ? p.pop().slice(1).trim() : null;
    if (p.length !== 9) return errs.push(`${at}: expected 9 parts separated by " | " (and an optional 10th, "@" and a geography), got ${p.length}`);
    if (geo !== null && (!GEO.test(geo) || geo === 'unknown')) return errs.push(`${at}: geography "${geo}" should be "all", a country code or one of ${REGIONS.join(', ')}`);
    const [covers, step, sure, level, s, where, subject, relation, object] = p, id = short[s] || s, d = doc(id);
    if (!d) return errs.push(`${at}: no saved source "${id}"`);
    const quote = quoteAt(d, where); if (!quote) return errs.push(`${at}: nothing at ${where} in ${id}`);
    const elsewhere = isElsewhere(covers, away);
    if (geo !== null && !elsewhere) return errs.push(`${at}: a geography is only for lines that cover an "Elsewhere in the world" item`);
    if (elsewhere && !geo && !d.jurisdiction) return errs.push(`${at}: covers an "Elsewhere in the world" item: add "| @" and the geography its quote is about, or a "jurisdiction" to content/open-sources/${id}.json`);
    const jurisdiction = elsewhere ? (geo || d.jurisdiction) : placeOf(d, where, quote, [subject, relation, object].join(' '));
    rows.push({ topic, step, subject, relation, object, how_often_or_sure: sure, numbers: '', level, source: label(d), source_version: d.updated || d.fetched, source_url: d.url, source_quote: quote, checked_on: d.fetched, jurisdiction, status: 'draft', source_id: id, source_at: where, covers }); });
  if (errs.length) { errs.forEach(e => console.log('✗ ' + e)); process.exit(1); }
  writeFileSync(csvFile, COLS.map(q).join(',') + '\n' + rows.map(r => COLS.map(c => q(r[c])).join(',')).join('\n') + '\n');
  console.log(`✓ ${csvFile}: ${rows.length} statements, quotes copied from ${new Set(rows.map(r => r.source_id)).size} saved sources`);
}

if (!existsSync(csvFile)) { console.log(`${dir}: no statements yet (statements.csv is not written)`); process.exit(0); }
const rows = objs(readFileSync(csvFile, 'utf8')), norm = (s) => String(s).replace(/\s+/g, ' ').trim(), seen = new Map();
rows.forEach((r, i) => { const at = `${csvFile} row ${i + 2}`, d = doc(r.source_id), claim = norm([r.subject, r.relation, r.object].join(' '));
  for (const c of ['topic', 'step', 'subject', 'relation', 'object', 'how_often_or_sure', 'level', 'source', 'source_url', 'source_quote', 'checked_on', 'jurisdiction', 'status', 'source_id', 'source_at']) if (!r[c]) errs.push(`${at}: ${c} is empty`);
  if (r.step && !STEPS.includes(r.step)) errs.push(`${at}: step "${r.step}" is not one of the steps`);
  if (r.how_often_or_sure && !SURE.includes(r.how_often_or_sure)) errs.push(`${at}: how_often_or_sure "${r.how_often_or_sure}" is not allowed`);
  if (!['core', 'extension'].includes(r.level)) errs.push(`${at}: level should be core or extension`);
  const away = elsewhereItems();
  if (r.jurisdiction && isElsewhere(r.covers, away) && r.jurisdiction === 'UK') errs.push(`${at}: covers an "Elsewhere in the world" item, so its jurisdiction can't be "UK" (refill: --fill)`);
  if (isElsewhere(r.covers, away) && r.jurisdiction === 'unknown') errs.push(`${at}: covers an "Elsewhere in the world" item, so it must say which part of the world (its own "| @" geography, or a "jurisdiction" on its source)`);
  if (r.jurisdiction === 'UK' && d && !isElsewhere(r.covers, away) && placeOf(d, r.source_at, r.source_quote, claim) !== 'UK') errs.push(`${at}: jurisdiction is "UK" but its source ${r.source_id} is not a UK public body's page and the line is not a "UK guidance recommends" line (refill: --fill)`);
  if (r.jurisdiction && !GEO.test(r.jurisdiction)) errs.push(`${at}: jurisdiction "${r.jurisdiction}" should be "all", a country code or one of ${REGIONS.join(', ')}`);
  if (r.status !== 'draft') errs.push(`${at}: status must be draft. A statement is only ever "agreed" through consensus.csv`);
  if (!d) return errs.push(`${at}: no saved source "${r.source_id}" in content/open-sources/`);
  const reg = byId(d.register); if (!mayWrite(reg) || !licenceOk(reg, d.licence)) errs.push(`${at}: ${r.source_id} is not a source a model may write from (${d.register}, ${d.licence})`);
  if (r.source_url !== d.url) errs.push(`${at}: source_url is not the saved source's address`);
  const real = quoteAt(d, r.source_at);
  if (!real) errs.push(`${at}: nothing at ${r.source_at} in ${r.source_id}`);
  else if (norm(real) !== norm(r.source_quote)) errs.push(`${at}: the quote is not, word for word, the text at ${r.source_at} in ${r.source_id}`);
  if (r.source_quote.includes(SET_ASIDE) || r.source_quote.includes(SET_ASIDE_ART)) errs.push(`${at}: the quote includes a sentence that was set aside`);
  // Restricted guidance may be named in one case only (Sofia, 29 Dec 2026): see guidanceProblem in tools/fetch-open.mjs.
  { const why = guidanceProblem(d, r.source_at, r.source_quote, claim); if (why) errs.push(`${at}: ${why}`); }
  if (norm(r.source_quote).toLowerCase() === claim.toLowerCase()) errs.push(`${at}: the statement is a copy of its quote. Write it in Mess's own words.`);
  if (!/[.?]$/.test(claim)) errs.push(`${at}: the statement does not end as a sentence`);
  if (seen.has(claim)) errs.push(`${at}: same statement as row ${seen.get(claim)}`); seen.set(claim, i + 2); });

// Coverage: which checklist items have a statement, and which have one that two checkers agreed.
const covFile = join(dir, 'coverage.csv'), conFile = join(dir, 'consensus.csv');
if (existsSync(covFile)) {
  const items = objs(readFileSync(covFile, 'utf8')), con = existsSync(conFile) ? Object.fromEntries(objs(readFileSync(conFile, 'utf8')).map(r => [r.row, r])) : {};
  const agreed = (i) => (con[String(i + 2)] || {}).status === 'agreed', checked = (i) => !!(con[String(i + 2)] || {}).checked_by;
  const of = (n, full) => rows.map((r, i) => ({ r, i })).filter(({ r }) => String(r.covers || '').split(/[;,\s]+/).filter(Boolean).some(x => x === String(n) + (full ? '' : 'p') || (!full && x === String(n))));
  const state = (n) => { const full = of(n, true), any = of(n, false); return full.some(x => agreed(x.i)) ? 'agreed' : any.some(x => agreed(x.i)) ? 'partly' : any.length ? 'written, not agreed' : 'nothing found'; };
  const st = items.map(it => ({ ...it, state: state(it.n), rows: of(it.n, false).map(x => x.i + 2) })), count = (s) => st.filter(x => x.state === s).length;
  const nAgreed = rows.filter((r, i) => agreed(i)).length, nChecked = rows.filter((r, i) => checked(i)).length, by = {};
  rows.forEach((r, i) => { const b = (by[r.source_id] ||= { n: 0, a: 0 }); b.n++; if (agreed(i)) b.a++; });
  const md = [`# ${rows[0] ? rows[0].topic : 'Topic'}: how much of the topic has an agreed statement`, '',
    'Made by `node tools/check-open.mjs`. Do not edit by hand. A statement is agreed only when two checkers that are not the writer both confirmed it against its quote.', '',
    `- Statements written: ${rows.length}. Checked by at least one checker: ${nChecked}. **Agreed by two: ${nAgreed}.**`,
    `- Checklist items: ${items.length}. **With an agreed statement: ${count('agreed')}.** Partly: ${count('partly')}. Written but not agreed: ${count('written, not agreed')}. Nothing found in the sources: ${count('nothing found')}.`, '',
    '| Source | Statements | Agreed |', '|---|---|---|', ...Object.entries(by).map(([k, v]) => `| ${k} | ${v.n} | ${v.a} |`), '',
    '| # | Area | Item | State | Statement rows |', '|---|---|---|---|---|', ...st.map(x => `| ${x.n} | ${x.group} | ${x.item} | ${x.state} | ${x.rows.join(', ')} |`), ''].join('\n');
  writeFileSync(join(dir, 'coverage.md'), md);
  console.log(`${dir}: ${rows.length} statements, ${nAgreed} agreed by two checkers. Checklist: ${count('agreed')} of ${items.length} items agreed, ${count('partly')} partly, ${count('written, not agreed')} written but not agreed, ${count('nothing found')} with nothing found.`);
}
if (errs.length) { console.log(`✗ ${errs.length} problem${errs.length === 1 ? '' : 's'}:`); errs.slice(0, 40).forEach(e => console.log('  ' + e)); process.exit(1); }
console.log(`✓ ${csvFile}: every quote is word for word the text at its address, from a source the register allows.`);
