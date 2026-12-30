// Saves the text of an open source so statements can be written from it and their quotes checked word for word.
// Run: node tools/fetch-open.mjs <address or PMCID> [--id name] [--from saved-file]
//   https://www.nhs.uk/conditions/...          an NHS website page (Open Government Licence)
//   https://www.gov.uk/guidance/...            a GOV.UK page, read through https://www.gov.uk/api/content/<path>
//   PMC12353784                                an open-access article, full text from Europe PMC
//   https://mhraproducts4853.blob.core.windows.net/docs/<id> --id mhra-par-<drug>
//                                              an MHRA Public Assessment Report (a PDF, read with pdftotext): its lay summary only
//   https://www.legislation.gov.uk/ukpga/2005/9/section/1
//                                              an Act or regulations, or one section of them, from the site's own XML
//   https://assets.publishing.service.gov.uk/media/<id>/<file>.pdf --id govuk-<name>
//                                              a PDF attached to a GOV.UK page, read with pdftotext
//   https://en.wikipedia.org/wiki/Pericarditis a Wikipedia article: one fixed version, through the site's API. A second source only
//                                              (the register marks it "second"): tools/check-numbers.mjs may find a figure in it, no statement may quote it
// Writes content/open-sources/<id>.json: address, title, date fetched, date the source was last updated, licence,
// the words that prove the licence, the credit line, and the text as numbered sentences (b3.s2 = block 3, sentence 2).
//
// Rules it enforces:
// - It asks the rights register first (tools/rights.mjs). NICE, BTS, SIGN, GOLD and anything not entered are refused.
// - An article is saved only if its own licence statement is an open one (CC BY or CC0). CC BY-NC and the rest are refused.
// - A site that sends a text-and-data-mining reservation (the TDMRep "tdm-reservation: 1" header) is refused.
// - A sentence that names a body whose guidance a model may not read (NICE, SIGN, BTS, GOLD, the BNF, CKS) is set
//   aside: it is replaced by a marker, so neither the writer nor a checker ever sees another site's summary of it.
//   One exception, for open-access articles only (Sofia, decision card of 29 Dec 2026, "Allow, marked as UK guidance"): a body
//   sentence in which the article's authors describe NICE's advice in their own words is kept and listed in the block's "g"
//   (its sentence numbers). It is still set aside if it names any other restricted body, gives NICE's web address, carries a
//   quotation, sits under a heading that names restricted guidance, or is a caption, note or table. tools/check-open.mjs then
//   makes any statement that rests on such a sentence say "UK guidance".
// - A table or figure credited to someone else is set aside whole: an article's licence does not cover it.
// - An MHRA Public Assessment Report: only the lay summary (MHRA's own words) is kept. The scientific discussion and the annexed
//   product information, leaflet and label (the company's wording) are never saved. A PDF with no lay summary is refused.
// - Wikipedia: the saved copy names the exact version (it never changes), its history page (the authors) and the licence the
//   site's API states that day; anything but CC BY-SA 4.0 is refused. A sentence its editors marked as needing a source is set aside.
// - A law: only a law in force or made is saved, never a draft. A provision that has not come into force yet says so in its heading,
//   and the number of changes the site says are not yet written into its text is kept (outstanding_changes): read those before using it.
// - A GOV.UK PDF: refused if its own words name another licence or another copyright owner; passages credited to someone else are set aside.
import { writeFileSync, mkdirSync, readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { allowFetch, journalRefused, OPEN, ROOT } from './rights.mjs';

const UA = 'mess-fetch-open (https://messmed.co.uk; hello@messmed.co.uk)';
export const SET_ASIDE = '[set aside: names guidance a model may not read]', SET_ASIDE_ART = '[set aside: a table or figure credited to someone else]', SET_ASIDE_UNSOURCED = '[set aside: marked on Wikipedia as needing a source]';
const FLAG = '\u27e6needs-source\u27e7';
// Bodies marked frozen or link-only in the register whose guidance must not reach a model through someone else's summary.
export const RESTRICTED = /\bNICE\b|National Institute for Health and Care Excellence|\b(?:NG|CG|TA|QS)\s?\d{1,4}\b|\bSIGN\b(?!\s+(?:of|in|for|that|up)\b)|Scottish Intercollegiate|\bBTS\b|British Thoracic Society|\bGOLD\s+(?:20\d\d|report|guideline|strategy|group|stage|criteria|recommend|suggest|advise|state)|\b20\d\d\s+GOLD\b|Global Initiative for Chronic Obstructive|\bBNFC?\b|British National Formulary|\bCKS\b|Clinical Knowledge Summar|sign\.ac\.uk|nice\.org\.uk|brit-thoracic\.org|goldcopd\.org/;
// NICE named by its name or a guideline number. What is left of a sentence once these are taken out must name no restricted body.
export const UK_GUIDANCE = /\bNICE\b|National Institute for Health and Care Excellence|\b(?:NG|CG|TA|QS)\s?\d{1,4}\b/g;
// Still set aside, even in an article: any quotation mark (a quote can run over several sentences, so one mark is enough), a web
// address, a lead-in to a list ("NICE recommends:"), accreditation, and any other body's name, read loosely and in any case.
const QUOTED = /[\u201c\u201d"\u00ab\u00bb\u2018\u201e]|(?:^|[^A-Za-z])['\u2019]|['\u2019](?![A-Za-z])/;
const OTHER = /\bGOLD\b|\bSIGN\b|\bBTS\b|\bBNF\b|\bCKS\b|thoracic society|formulary|scottish intercollegiate|clinical knowledge summar|accredit|\bwww\.|https?:|\.org\b|\.uk\b/i;
export const ownWords = (s) => { s = String(s); return RESTRICTED.test(s) && !OTHER.test(s) && !QUOTED.test(s) && !/:\s*$/.test(s) && !RESTRICTED.test(s.replace(UK_GUIDANCE, ' ')); };
const CREDITED = /reproduced|reprinted|adapted from|adapted with|with permission|by permission|courtesy of|copyright|©/i;
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ge: '≥', le: '≤', ndash: '–', mdash: '—', times: '×', deg: '°', plusmn: '±', micro: 'µ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', hellip: '…', pound: '£' };
export const plain = (h) => String(h).replace(/<[^>]+>/g, ' ').replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)).replace(/&(\w+);/g, (m, n) => ENT[n] ?? m).replace(/[   ]/g, ' ').replace(/\s+/g, ' ').replace(/\s+([,.;:)\]])/g, '$1').replace(/([(\[])\s+/g, '$1').replace(/\[\s*(?:[,–-]\s*)*\]/g, '').replace(/\s+/g, ' ').trim();
// Sentences: split after . ! ? when a capital, digit or bracket follows, but not after a short form such as "e.g." or "Fig.".
export function sentences(t) {
  const out = []; let cur = '';
  for (const part of t.split(/(?<=[.!?])\s+(?=[A-Z0-9(\[“"‘'])/)) {
    cur = cur ? cur + ' ' + part : part;
    if (/(?:\b(?:e\.g|i\.e|vs|Fig|Figs|et al|cf|approx|Dr|Prof|No|incl|Ref|Refs)\.|\b[A-Z]\.)$/.test(cur)) continue;
    out.push(cur); cur = '';
  }
  if (cur) out.push(cur);
  return out.map(s => s.trim()).filter(Boolean);
}
// Blocks of text become numbered sentences; a sentence naming restricted guidance becomes a marker, and so does everything under a
// heading that names it (22 Dec 2026: a review's "British thoracic society (BTS) guidelines" section had only its first line set aside).
export const UNDER = '[heading set aside: names guidance a model may not read]';
export function number(blocks, opt = {}) {
  let aside = 0, kept = 0, guidance = 0;
  const out = blocks.filter(b => b.text).map((b, i) => ({ at: 'b' + (i + 1), path: RESTRICTED.test(b.path || '') ? UNDER : b.path || '', kind: b.kind || 'p', s: (b.kind === 'aside' ? [SET_ASIDE_ART] : b.kind === 'cut' ? [SET_ASIDE_CUT] : b.kind === 'caption' || b.kind === 'note' ? b.text.replace(/([.!?])\s+[a-z]\s+(?=[A-Z])/g, '$1\n').split('\n').flatMap(sentences) : sentences(b.text)).map(s => { if (s === SET_ASIDE_ART || s === SET_ASIDE_CUT) { aside++; return s; } if (s.includes(FLAG)) { aside++; return SET_ASIDE_UNSOURCED; } if (opt.guidance && !b.inset && (b.kind || 'p') === 'p' && !RESTRICTED.test(b.path || '') && ownWords(s)) { kept++; guidance++; return s; } if (RESTRICTED.test(s) || RESTRICTED.test(b.path || '')) { aside++; return SET_ASIDE; } kept++; return s; }) }));
  // Which kept sentences describe UK guidance: their numbers go in the block's "g", so a check can tell them from the rest.
  if (opt.guidance) { const src = blocks.filter(b => b.text); out.forEach((b, i) => { const g = b.kind === 'p' && b.path !== UNDER && !src[i].inset ? b.s.map((t, k) => ownWords(t) ? k + 1 : 0).filter(Boolean) : []; if (g.length) b.g = g; }); }
  return { blocks: out, set_aside: aside, kept, ...(opt.guidance ? { uk_guidance: guidance } : {}) };
}

// HTML (NHS, GOV.UK): headings, paragraphs, list items and table rows, in order.
export function htmlBlocks(html) {
  const blocks = [], path = []; html = html.replace(/<(script|style|nav|svg|form|footer)\b[\s\S]*?<\/\1>/gi, ' ');
  for (const m of html.matchAll(/<(h[1-4]|p|li|tr|summary)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const tag = m[1].toLowerCase(), text = plain(tag === 'tr' ? m[2].replace(/<\/t[dh]>\s*<t[dh][^>]*>/gi, ' | ') : m[2]); if (!text) continue;
    if (/^h[1-4]$/.test(tag)) { path.length = +tag[1] - 1; path[+tag[1] - 1] = text; continue; }
    blocks.push({ path: path.filter(Boolean).join(' > '), kind: tag, text });
  }
  return blocks;
}
// A Wikipedia article, from the HTML its API gives: the paragraphs and lists of the article itself. Footnote marks go; a mark such as
// [citation needed] becomes a flag, so number() sets that sentence aside; tables (infoboxes, navigation) and the sections after the
// article (references, see also, external links) are left out. So are quoted passages: a quotation is someone else's text, used on
// Wikipedia as fair use, and the article's licence does not cover it.
const WIKI_END = /^(contents|references|notes|footnotes|citations|sources|bibliography|see also|external links|further reading|works cited|explanatory notes|notes and references)$/i;
export function wikiBlocks(html, title) {
  const h = String(html).replace(/<!--[\s\S]*?-->/g, ' ').replace(/<sup\b[^>]*class="[^"]*\breference\b[^"]*"[^>]*>[\s\S]*?<\/sup>/g, '')
    .replace(/<sup\b[^>]*class="[^"]*\b(?:noprint|Inline-Template)\b[^"]*"[^>]*>[\s\S]*?<\/sup>/g, ' ' + FLAG + ' ')
    .replace(/<blockquote\b[\s\S]*?<\/blockquote>/g, ' ').replace(/<ol\b[^>]*class="[^"]*\breferences\b[^"]*"[^>]*>[\s\S]*?<\/ol>/g, ' ').replace(/<span\b[^>]*class="[^"]*\bmw-editsection\b[^"]*"[^>]*>[\s\S]*?<\/span>\s*<\/span>/g, ' ');
  // the mark follows the full stop of the sentence it is about: put it inside that sentence, so only that one is set aside
  return htmlBlocks(`<h1>${title}</h1>` + h).map(b => ({ ...b, text: b.text.replace(new RegExp('([.!?])\\s*' + FLAG, 'g'), ' ' + FLAG + '$1') })).filter(b => b.kind !== 'tr' && !b.path.split(' > ').some(x => WIKI_END.test(x.trim())) && !(b.kind === 'li' && b.path === title));
}
// The saved copy of one version of a Wikipedia article. parse and query are what the site's API returned (action=parse, and
// action=query with the site's licence and the version's date).
export function wikiDoc({ parse, query, register, id, api }) {
  const ri = (query && query.rightsinfo) || {}, page = ((query && query.pages) || [])[0] || {}, rev = ((page.revisions || [])[0]) || {};
  if (!/creativecommons\.org\/licenses\/by-sa\/4\.0/.test(ri.url || '')) throw new Error(`not saved: Wikipedia states its licence as "${ri.text || ri.url || 'none found'}", not CC BY-SA 4.0. Read its terms and update the rights register.`);
  if (!parse || !parse.revid || !parse.text || rev.revid !== parse.revid || !rev.timestamp) throw new Error('not saved: Wikipedia did not send the article with its version number and date');
  const title = parse.title, enc = encodeURIComponent(title.replace(/ /g, '_')), url = `https://en.wikipedia.org/w/index.php?title=${enc}&oldid=${parse.revid}`, history = `https://en.wikipedia.org/w/index.php?title=${enc}&action=history`, date = rev.timestamp.slice(0, 10);
  return { id: id || 'wikipedia-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), register: register.id, kind: 'wikipedia', url, history, fetched_from: api, title, revision: parse.revid, updated: date, licence: 'CC-BY-SA-4.0',
    licence_evidence: `${ri.text} (${ri.url}): the licence en.wikipedia.org's own API stated when this copy was saved.`,
    credit: `"${title}", Wikipedia, the version of ${date}: ${url}. Written by Wikipedia's editors (${history}). Licensed under CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Used by Mess only to check a figure against a second source.`,
    ...number(wikiBlocks(parse.text, title)) };
}
// An MHRA Public Assessment Report, from the text pdftotext gives. Only the lay summary is kept: it starts at the line "Lay Summary"
// and ends at the table of contents or the scientific discussion, whichever comes first. A line that ends with a question mark is a
// heading ("How do Gliclazide Tablets work?"); page headers, footers and page numbers (lines that repeat down the document) go.
export function parDoc(text) {
  const all = String(text).replace(/\f/g, '\n\n').split('\n').map(l => l.replace(/\s+/g, ' ').trim());
  if (!/public assessment report/i.test(all.slice(0, 80).join(' '))) throw new Error('not saved: this is not an MHRA Public Assessment Report (the product information, leaflet and label are the company\'s wording, not MHRA\'s)');
  const count = new Map(); for (const l of all) if (l) count.set(l, (count.get(l) || 0) + 1);
  const junk = (l) => /^(page )?\d+( of \d+)?$/i.test(l) || (count.get(l) >= 3 && !/\?$/.test(l));
  const starts = all.map((l, i) => /^lay summary$/i.test(l) ? i : -1).filter(i => i >= 0), END = /^(table of contents?|scientific discussion|i\.? introduction|module \d.*)$/i;
  // the contents page may list "Lay summary" too: the real one is the first that is followed by a question heading before any end line
  const from = starts.find(i => { for (let k = i + 1; k < all.length; k++) { if (END.test(all[k])) return false; if (/\?$/.test(all[k])) return true; } return false; });
  if (from === undefined) throw new Error('not saved: no lay summary found in this report (older reports have none). Nothing else in a report is saved.');
  let to = all.findIndex((l, i) => i > from && END.test(l)); if (to < 0) to = all.length;
  const lines = all.slice(from + 1, to).filter(l => !junk(l)), blocks = []; let head = '', cur = '', kind = 'p';
  const flush = () => { if (cur) blocks.push({ path: ['Lay summary', head].filter(Boolean).join(' > '), kind, text: cur }); cur = ''; kind = 'p'; };
  for (let i = 0; i < lines.length; i++) { const l = lines[i];
    if (!l) { if (/[.:!?)]$/.test(cur) || kind === 'li') flush(); continue; }
    // a heading may wrap over two lines: join lines until the question mark, as long as the first starts like a question
    if (/^(What|How|Why|When|Who|Where|Other information)\b/.test(l) && (!cur || /[.:!?)]$/.test(cur))) { let h = l, k = i; while (!/\?$/.test(h) && k + 1 < lines.length && lines[k + 1] && k - i < 2) h += ' ' + lines[++k]; if (/\?$/.test(h) || (/^other information/i.test(l) && l.length < 80 && !/[.]$/.test(l))) { flush(); head = /\?$/.test(h) ? h : l; i = /\?$/.test(h) ? k : i; continue; } }
    if (/^[•\u2022\u00b7o-]\s+/.test(l)) { flush(); kind = 'li'; cur = l.replace(/^[•\u2022\u00b7o-]\s+/, ''); continue; }
    cur = cur ? cur + ' ' + l : l; }
  flush();
  const lay = lines.join(' '), product = ((lines.find(l => /^what (is|are) .+ and what (is it|are they) used for\?$/i.test(l)) || '').match(/^what (?:is|are) (.+?) and what/i) || [])[1] || '';
  const pl = (all.join(' ').match(/\bPL(?:GB)?\s?\d{5}\/\d{4}(?:\s?-\s?\d{4})?/) || [''])[0].replace(/\s+/g, ' '), upd = lay.match(/last updated in (\w+) (\d{4})/i), month = upd ? 'january february march april may june july august september october november december'.split(' ').indexOf(upd[1].toLowerCase()) + 1 : 0;
  return { title: `MHRA Public Assessment Report, lay summary${product ? ': ' + product : ''}${pl ? ' (' + pl + ')' : ''}`, product, pl, updated: upd && month ? `${upd[2]}-${String(month).padStart(2, '0')}` : '', blocks };
}
// The text of a PDF, by pdftotext (poppler-utils; the Save open sources Action installs it).
function pdfText(buf) {
  if (buf.subarray(0, 5).toString('latin1') !== '%PDF-') throw new Error('not saved: the address did not send a PDF');
  const dir = mkdtempSync(join(tmpdir(), 'mess-pdf-')), f = join(dir, 'in.pdf');
  try { writeFileSync(f, buf); return execFileSync('pdftotext', ['-enc', 'UTF-8', f, '-'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }); }
  catch (e) { throw new Error(e.code === 'ENOENT' ? 'not saved: pdftotext is not installed (poppler-utils)' : 'not saved: pdftotext could not read the PDF: ' + String(e.message).slice(0, 120)); }
  finally { rmSync(dir, { recursive: true, force: true }); }
}
// A journal article in JATS XML (Europe PMC): abstract and body, without references, declarations or citation marks.
const BACK = /^(acknowledge?ments?|author contributions?|funding|data availability( statement)?|ethic(al|s) approval|competing interests?|conflicts? of interest|footnotes?|references|associated data|supplementary (information|material)|publisher.s note|abbreviations|consent.*)$/i;
export function jatsBlocks(xml) {
  const part = (re) => (xml.match(re) || [''])[0];
  let x = part(/<abstract[\s>][\s\S]*?<\/abstract>/) + part(/<body\b[^>]*>[\s\S]*<\/body>/);
  x = x.replace(/<xref[^>]*ref-type="bibr"[^>]*>[\s\S]*?<\/xref>/g, '').replace(/<(ref-list|fn-group|inline-formula|disp-formula|graphic|media|object-id)\b[\s\S]*?<\/\1>/g, ' ').replace(/<graphic[^>]*\/>/g, ' ');
  const art = (m, whole) => { const cap = plain((whole.match(/<label>[\s\S]*?<\/label>/) || [''])[0] + ' ' + (whole.match(/<caption>[\s\S]*?<\/caption>/) || [''])[0]), foot = plain((whole.match(/<table-wrap-foot>[\s\S]*?<\/table-wrap-foot>/) || [''])[0]);
    if (CREDITED.test(cap + ' ' + foot)) return `<p data-k="aside">${SET_ASIDE_ART}</p>`;
    const rows = [...whole.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map(r => [...r[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map(c => plain(c[1])).filter(Boolean).join(' | ')).filter(Boolean);
    return (cap ? `<p data-k="caption">${cap}</p>` : '') + rows.map(r => `<p data-k="row">${r.replace(/</g, '&lt;')}</p>`).join('') + (foot ? `<p data-k="note">${foot}</p>` : ''); };
  x = x.replace(/<table-wrap\b[\s\S]*?<\/table-wrap>/g, w => art(null, w)).replace(/<fig\b[\s\S]*?<\/fig>/g, w => art(null, w));
  // Paragraphs inside a block quote, box, list or statement are not the authors' running text: marked, so number() keeps none of
  // them as an account of UK guidance. The mark is not saved.
  x = x.replace(/<(disp-quote|boxed-text|list|statement|def-list|verse-group)\b[\s\S]*?<\/\1>/g, w => w.replace(/<p\b/g, '<p data-inset="1"'));
  const blocks = [], path = []; let depth = 0, skip = 0;
  for (const m of x.matchAll(/<(\/?)sec\b[^>]*>|<title>([\s\S]*?)<\/title>|<p\b([^>]*)>([\s\S]*?)<\/p>/g)) {
    if (m[0].startsWith('</sec')) { if (skip === depth) skip = 0; path.length = Math.max(0, --depth); continue; }
    if (m[0].startsWith('<sec')) { depth++; continue; }
    if (m[2] !== undefined) { const t = plain(m[2]); if (depth) { path[depth - 1] = t; path.length = depth; if (!skip && BACK.test(t)) skip = depth; } continue; }
    if (skip) continue;
    const text = plain(m[4]), kind = (m[3].match(/data-k="(\w+)"/) || [])[1] || 'p'; if (text) blocks.push({ path: path.filter(Boolean).join(' > '), kind, text, ...(/data-inset=/.test(m[3]) ? { inset: true } : {}) });
  }
  return blocks;
}
// A law in legislation.gov.uk's XML. One block is one subsection (or a section with none), so "(a)", "(b)" stay with the words they
// belong to. The path is the part, the heading over the section, and the section's number. Notes, contents and signatures go.
const LAW_SKIP = new Set(['Metadata', 'Contents', 'Commentaries', 'Versions', 'Resources', 'ExplanatoryNotes', 'EarlierOrders', 'PrimaryPrelims', 'SecondaryPrelims', 'EUPrelims', 'SignedSection', 'MarginNotes', 'Footnotes', 'CommentaryRef', 'FootnoteRef', 'Reference']);
const LAW_HEAD = new Set(['Part', 'Chapter', 'Pblock', 'PsubBlock', 'Schedule', 'P1group', 'P2group']), LAW_NUMBERED = /^P[1-7]$/, NOT_YET = 'Not in force yet';
const SUPER = Object.fromEntries([...'0123456789-'].map((c, i) => [c, [...'⁰¹²³⁴⁵⁶⁷⁸⁹⁻'][i]]));
export function lawBlocks(xml, unit = 'Section') {
  const blocks = [], stack = [], text = (n) => n.text; let cur = null;
  const top = (name) => { for (let i = stack.length - 1; i >= 0; i--) if (name(stack[i])) return stack[i]; return null; };
  const inserted = () => stack.some(n => n.name === 'BlockAmendment'), skipping = () => stack.some(n => n.skip);
  const flush = () => { if (cur) { const t = plain(cur.t.replace(/&(?!#?\w+;)/g, '&amp;')).replace(/(?:\.\s*){3,}/g, ' ').replace(/\s+/g, ' ').trim(); if (/[a-z]{2}/i.test(t.replace(/\([\dA-Za-z]+\)/g, ''))) blocks.push({ path: [cur.later && (cur.now ? NOT_YET + ', in part' : NOT_YET), cur.path].filter(Boolean).join(' > '), kind: 'law', text: t }); } cur = null; };
  const path = () => { const p = stack.filter(n => (LAW_HEAD.has(n.name) && n.head) || (n.name === 'P1' && n.num)).map(n => n.name === 'P1' ? (stack.some(x => x.name === 'Schedule') ? 'Paragraph ' : unit + ' ') + n.num : n.head); return p.map(x => x.replace(/ > /g, ' ')).join(' > '); };
  // words not in force yet and words in force can share a subsection: then its heading says "in part"
  const add = (t) => { if (!cur) cur = { path: path(), t: '' }; cur.t += t; if (/[a-z]{2}/i.test(t)) cur[stack.some(n => n.status === 'Prospective') ? 'later' : 'now'] = true; };
  for (const m of xml.replace(/<!--[\s\S]*?-->|<\?[\s\S]*?\?>/g, '').matchAll(/<(\/?)([\w:.-]+)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g)) {
    if (m[5] !== undefined) { const n = stack[stack.length - 1]; if (!n || skipping()) continue;
      const inHead = !top(x => x.name === 'Tabular') && top(x => x.name === 'Title' || x.name === 'Number' || x.name === 'Pnumber'); if (inHead) { inHead.text += m[5]; continue; }
      if (top(x => x.name === 'Text' || (x.name === 'Title' && top(y => y.name === 'Tabular')) || x.name === 'Para' || /^t[dh]$/.test(x.name))) add(n.name === 'Superscript' ? [...m[5]].map(c => SUPER[c] || c).join('') : m[5]); continue; }
    const name = m[2].replace(/^.*:/, ''), attrs = m[3] || '';
    if (!m[1]) { const n = { name, text: '', status: (attrs.match(/\bStatus="([^"]+)"/) || [])[1] || '' }; n.skip = LAW_SKIP.has(name) || /^(Repealed|Dead)$/.test(n.status);
      if (name === 'Formula' && !skipping()) { add(' [a formula, left out] '); n.skip = true; }
      if (/^t[dh]$/.test(name) && !skipping() && cur) add(' | ');
      if (m[4]) continue;
      if (!skipping() && !n.skip) { if (!inserted() && (name === 'P1' || name === 'P2' || LAW_HEAD.has(name))) flush(); if (name === 'BlockAmendment') add(' “'); else if (name === 'Text' || /^t[dh]$/.test(name)) { if (cur) add(' '); } }
      stack.push(n); continue; }
    let i = stack.length - 1; while (i >= 0 && stack[i].name !== name) i--; if (i < 0) continue;
    const n = stack[i], hidden = skipping(); stack.length = i; if (hidden) continue;
    const up = stack[stack.length - 1], word = plain(text(n));
    if (name === 'Pnumber' && up && LAW_NUMBERED.test(up.name)) { if (up.name === 'P1' && !inserted()) up.num = word; else if (word) add(` (${word.replace(/^\(|[).]+$/g, '')}) `); }
    else if (name === 'Number' && up && LAW_HEAD.has(up.name) && !inserted()) up.head = word;
    else if ((name === 'Title') && !inserted() && !top(x => x.name === 'Tabular')) { const h = top(x => LAW_HEAD.has(x.name)); if (h && word) h.head = h.head ? h.head + ': ' + word : word; }
    else if (word && inserted()) add(' ' + word + ' ');
    else if (name === 'BlockAmendment') add('” ');
    else if (!inserted() && (name === 'P1' || name === 'P2')) flush();
  }
  flush();
  return blocks;
}
export function lawDoc(xml, { register, id, url, api }) {
  if (!/<Legislation[\s>]/.test(xml)) throw new Error('not saved: legislation.gov.uk did not send the law itself');
  const meta = (re) => plain((xml.match(re) || ['', ''])[1]), title = meta(/<dc:title>([\s\S]*?)<\/dc:title>/), valid = meta(/<dct:valid>([\s\S]*?)<\/dct:valid>/) || meta(/<dc:modified>([\s\S]*?)<\/dc:modified>/);
  if (!title) throw new Error('not saved: legislation.gov.uk sent no title');
  const parts = new URL(url).pathname.replace(/^\/|\/$/g, '').split('/'), extent = [...new Set([...xml.matchAll(/RestrictExtent="([^"]+)"/g)].map(m => m[1]))];
  return { id: id || 'law-' + parts.join('-').toLowerCase().replace(/[^a-z0-9]+/g, '-'), register: register.id, kind: 'law', url, fetched_from: api, title: title + (parts[3] ? ', ' + parts.slice(3).join(' ').replace(/-/g, ' ') : ''), updated: valid.slice(0, 10), licence: register.licence, licence_evidence: `${register.licence_url} (${register.checked_how})`, credit: register.credit,
    extent, outstanding_changes: (xml.match(/<ukm:UnappliedEffect[\s>]/g) || []).length, ...number(lawBlocks(xml, /^(uksi|wsi|ssi|nisr)$/.test(parts[0]) ? 'Regulation' : 'Section')) };
}
// A PDF attached to a GOV.UK page. Its own words come first: another licence, or a copyright line that is not the Crown's alone, and it
// is refused. Then only text that is sure to be whole is kept, because a PDF has no marks for what is a heading or a page header:
// - page headers, footers and page numbers go, but only from the top and bottom of a page, never from the middle;
// - where a page break cuts a sentence, both pieces of it are set aside, and so is a paragraph left hanging, so no quote can be stitched wrongly;
// - under a heading that names restricted guidance everything is set aside until the next chapter or numbered heading;
// - a passage, table or figure credited to someone else is set aside with everything under the same heading before it.
export const SET_ASIDE_CUT = '[set aside: cut by a page break or not a whole sentence]';
const BORROWED = /\b(?:reproduced|reprinted|adapted|taken)\b.{0,40}\b(?:from|with|by|courtesy)\b|courtesy of/i;
export function govPdfDoc(text, { greenBook } = {}) {
  const raw = String(text).replace(/\u00ad\s*/g, '').replace(/[\ufb00-\ufb04]/g, (c) => c.normalize('NFKC')), flat = raw.replace(/\s+/g, ' ');
  if (/non-?commercial (?:government )?licen[sc]e|creative commons|all rights reserved/i.test(flat)) throw new Error('not saved: this file names another licence or reserves all rights. Read it and decide by hand.');
  const both = flat.match(/crown copyright\s*(?:\d{4}(?:\s?[-–/]\s?\d{2,4})?)?[\s,]*(?:and|&)\s+(?:the\s+)?([A-Z][^.]{0,50})/) || flat.match(/Crown [Cc]opyright\s*(?:\d{4}(?:\s?[-–/]\s?\d{2,4})?)?[\s,]*(?:and|&)\s+(?:the\s+)?([A-Z][^.]{0,50})/);
  if (both) throw new Error(`not saved: this file's copyright is shared with "${both[1]}"`);
  // every "©", "(c)" and "Copyright" with a name after it: the name must be the Crown, alone
  for (const m of flat.matchAll(/(?:©|\([cC]\)(?= *(?:copyright|crown|\d{4}))|\bCopyright\b|\bCOPYRIGHT\b)/g)) {
    if (/crown\s*$/i.test(flat.slice(Math.max(0, m.index - 12), m.index))) continue;
    const t = flat.slice(m.index + m[0].length, m.index + 110).replace(/^(?:\s|©|,|copyright\b|\([cC]\)|\d{4}(?:\s?[-–/]\s?\d{2,4})?)+/i, '');
    if (/^crown\b/i.test(t) || !/^(?:the\s+)?[A-Z]/.test(t) || (m[0] !== '©' && /^(?:Designs|Unit|Act|Licensing|Officer|Policy|Team)\b/.test(t))) continue;
    throw new Error(`not saved: this file has a copyright line that is not the Crown's: "${t.slice(0, 60)}"`); }
  const ogl = flat.match(/[^.]*Open Government Licen[cs]e[^.]*\./i), crown = flat.match(/©?\s*Crown copyright.{0,300}/i);
  // Older Crown copyright files may ask to be applied to first: that is not the open licence, whatever GOV.UK says of the rest.
  if (!ogl && /applications? (?:for reproduction|to reproduce|for (?:a |any )?licen[sc]e|in respect of)|(?:apply|write) (?:in writing )?to (?:the )?(?:HMSO|OPSI|Office of Public Sector|The National Archives|Copyright Unit)/i.test(flat)) throw new Error('not saved: this file says to apply before reproducing it, so it is not under the open licence by its own words.');
  if (!ogl && !crown && !greenBook) throw new Error('not saved: this file does not say it is Crown copyright or under the Open Government Licence. Check who owns it by hand.');
  const pages = raw.split('\f').map(p => p.split('\n').map(l => l.replace(/\s+/g, ' ').trim())), shape = (l) => l.replace(/\d+/g, '#'), edge = new Map(), full = (ls) => ls.map((l, i) => l ? i : -1).filter(i => i >= 0);
  for (const ls of pages) { const f = full(ls); for (const l of new Set([...f.slice(0, 3), ...f.slice(-3)].map(i => shape(ls[i])))) edge.set(l, (edge.get(l) || 0) + 1); }
  const junk = (l) => /^(?:page )?\d+(?: of \d+)?$/i.test(l) || edge.get(shape(l)) >= Math.max(3, pages.length / 10);
  const BUL = /^(?:[•·●▪■–]|o(?= [a-z]))\s*/, ENDS = /[.:;!?]["”’')]*\d{0,3}$/, NUMBERED = /^(?:chapter|annex|appendix|part|section)\s+\w+\b|^\d+(?:\.\d+)*\.?\s+[A-Z]/i, blocks = [];
  let head = '', under = '', cur = '', kind = 'p', n = 0, broken = false;
  const cut = (b) => { if (b && b.kind !== 'aside') { b.kind = 'cut'; } };
  const flush = (last) => { if (!cur) { const p = blocks[blocks.length - 1]; if (last && p && !p.head && !ENDS.test(p.text)) { cut(p); broken = true; } return; } const t = cur, k = kind, lines = n; cur = ''; kind = 'p'; n = 0;
    const prev = blocks[blocks.length - 1], small = k === 'p' && (/^[a-z]/.test(t) || broken); broken = !!last && !ENDS.test(t);
    // a paragraph that starts in the middle of a sentence: neither it nor what came before it can be trusted, and that was no heading
    if (small) { if (prev && !ENDS.test(prev.text)) cut(prev); if (prev && prev.head) head = prev.before; const [first, ...more] = sentences(t); blocks.push({ path: under || head, kind: 'cut', text: first }); if (!more.length) return; cur = more.join(' '); kind = 'q'; broken = false; return flush(last); }
    if (k === 'p' && lines === 1 && t.length < 90 && /^(?:\d+(?:\.\d+)*\.?\s+)?[A-Z]/.test(t) && !/[.,;:]$/.test(t)) { const before = head; head = t; if (NUMBERED.test(t)) under = ''; if (RESTRICTED.test(t)) under = t; blocks.push({ head: true, before, path: '', kind: 'cut', text: t }); return; }
    // a paragraph cut by the page break, or one that stops without a full stop: its whole sentences stay, the last piece does not
    if (!ENDS.test(t) && (last || (k !== 'li' && sentences(t).length > 1))) { const all = sentences(t), piece = all.pop(); if (all.length && !CREDITED.test(t)) blocks.push({ path: under || head, kind: k === 'q' ? 'p' : k, text: all.join(' ') }); blocks.push({ path: under || head, kind: 'cut', text: piece }); return; }
    const own = CREDITED.test(t) || CREDITED.test(head), b = { path: under || head, kind: own ? 'aside' : (k !== 'li' && !ENDS.test(t)) ? 'cut' : k === 'q' ? 'p' : k, text: t };
    if (BORROWED.test(t)) for (let i = blocks.length - 1; i >= 0 && !blocks[i].head && !/^\d+\.\d+\s/.test(blocks[i].text); i--) blocks[i].kind = 'aside';
    blocks.push(b); };
  for (const ls of pages) { const f = full(ls); let a = 0, z = f.length; while (a < z && a < 3 && junk(ls[f[a]])) a++; while (z > a && f.length - z < 3 && junk(ls[f[z - 1]])) z--;
    for (const l of ls.slice(z > a ? f[a] : 0, z > a ? f[z - 1] + 1 : 0)) {
      if (!l) { if (cur && !/^\d+(?:\.\d+)+$/.test(cur)) flush(); continue; }
      if (BUL.test(l)) { flush(); kind = 'li'; cur = l.replace(BUL, ''); n = 1; continue; }
      // a numbered paragraph of a code of practice ("2.4 ...") starts a new block even without a blank line before it
      if (cur && /^\d+\.\d+\s+[A-Z]/.test(l) && ENDS.test(cur)) flush();
      cur = cur ? cur + ' ' + l : l; n++; }
    flush(true); }
  const out = blocks.filter(b => !b.head).map(({ path, kind: k, text: t }) => ({ path, kind: k, text: t }));
  return { evidence: ogl || crown ? (ogl || crown)[0].trim().slice(0, 420) + ' (the file\'s own words)' : 'The Green Book, which the rights register names; the file itself states no owner', title: (flat.trim().match(/^.{0,90}(?=\s)/) || [''])[0], blocks: out };
}
// The licence an article states for itself, as an SPDX name, with the words that prove it.
export function jatsLicence(xml) {
  const lic = (xml.match(/<license\b[\s\S]*?<\/license>/) || [''])[0], text = plain(lic), href = (lic.match(/creativecommons\.org\/(licenses|publicdomain)\/([a-z-]+)\/(\d\.\d)/i) || []), words = text.match(/Creative Commons (Attribution[\w\s-]*?)(\d\.\d)? (?:International )?Licen[sc]e/i);
  let id = '';
  // The article's own licence comes first. Many journals add "the CC0 waiver applies to the data": that is not the article's licence.
  if (href[1] === 'publicdomain' && !words) id = 'CC0-1.0';
  else if (href[1] && href[1].toLowerCase() === 'licenses') id = 'CC-' + href[2].toUpperCase() + '-' + href[3];
  else if (words) { const w = words[1].trim().toLowerCase(); id = /non-?commercial|no ?deriv|share ?alike/.test(w) ? 'CC-BY-' + (/non-?commercial/.test(w) ? 'NC' : '') + (/no ?deriv/.test(w) ? '-ND' : '') + (/share ?alike/.test(w) ? '-SA' : '') : 'CC-BY-' + (words[2] || '4.0'); id = id.replace('--', '-'); }
  if (!id && /CC0|public domain dedication/i.test(text)) id = 'CC0-1.0';
  if (/non-?commercial/i.test(text) && !/NC/.test(id)) id = 'CC-BY-NC';
  return { id, evidence: text.slice(0, 420) };
}

// A page that sends the reader to another site belongs to that site, whatever address was asked for. On 22 Dec 2026 the NHS
// first aid pages were saved as NHS text (OGL) while serving St John Ambulance's own article. Two guards: where the request
// ended up, and a page that speaks as someone else ("At St John Ambulance, we ...") or asks for donations.
export function sameOwner(asked, landed) {
  const host = (u) => new URL(u).hostname.replace(/^www\./, ''); if (!landed || host(asked) === host(landed)) return;
  throw new Error(`not saved: ${asked} now leads to ${host(landed)}, which is a different owner. Check that site in the rights register.`);
}
export function otherOwner(texts) {
  const t = texts.find(x => /\bAt St John Ambulance, we\b|\ba donation of any size\b/i.test(x)); return t ? t.slice(0, 120) : '';
}
async function get(url, accept) {
  const s = allowFetch(url), r = await fetch(url, { headers: { 'user-agent': UA, accept } });
  sameOwner(url, r.url);
  if (!r.ok) throw new Error(`${new URL(url).hostname} said ${r.status} for ${url}`);
  if (/^\s*1\b/.test(r.headers.get('tdm-reservation') || '')) throw new Error(`not saved: ${new URL(url).hostname} reserves text and data mining rights (tdm-reservation: 1). Read its policy and update the rights register.`);
  return { s, text: await r.text() };
}
// The people who wrote the paper, "Surname AB". Cureus files list the journal's editors as their own <contrib-group>, sometimes
// first, so a person counts only if not marked as another kind of contributor; a group that wrote it together is its <collab> name.
export const jatsAuthors = (xml) => {
  const front = (xml.match(/<article-meta\b[\s\S]*?<\/article-meta>/) || [xml])[0].replace(/<(sub-article|response)\b[\s\S]*?<\/\1>/g, '').replace(/(<collab\b[^>]*>[\s\S]*?)<contrib-group\b[\s\S]*?<\/contrib-group>([\s\S]*?<\/collab>)/g, '$1$2'), all = [...front.matchAll(/<contrib(?=[\s>])([^>]*)>([\s\S]*?)<\/contrib>/g)];
  const typed = all.filter(([, a]) => /contrib-type="author"/.test(a)), mine = (typed.length ? typed : all.filter(([, a]) => !/contrib-type=/.test(a))).map(([, , b]) => b);
  const people = mine.map(b => b.match(/<surname>([^<]+)<\/surname>(?:\s*<given-names[^>]*>([^<]+)<\/given-names>)?/)).filter(Boolean).map(a => a[1] + (a[2] ? ' ' + a[2].split(/\s+/).map(w => w[0]).join('') : ''));
  return people.length ? people : mine.map(b => (b.match(/<collab\b[^>]*>([\s\S]*?)<\/collab>/) || ['', ''])[1].replace(/<(contrib-group|author-comment)\b[\s\S]*$/, '').replace(/<[^>]+>/g, '').trim()).filter(Boolean).slice(0, 1);
};
export async function fetchOpen(target, { id, from } = {}) {
  const today = new Date().toISOString().slice(0, 10); let doc;
  if (/^https?:/.test(target)) allowFetch(target); // the register decides before anything else
  if (/^PMC\d+$/i.test(target)) {
    const pmc = target.toUpperCase(), api = `https://www.ebi.ac.uk/europepmc/webservices/rest/${pmc}/fullTextXML`, { s, text: xml } = from ? { s: allowFetch(api), text: readFileSync(from, 'utf8') } : await get(api, 'application/xml'); if (!/<article[\s>]/.test(xml)) throw new Error(`${from || api} is not the article (Europe PMC sent an error page). Download it again.`);
    const lic = jatsLicence(xml); if (!OPEN.has(lic.id)) throw new Error(`not saved: ${pmc} states its licence as "${lic.id || 'none found'}", which is not an open licence (${[...OPEN].join(', ')})`);
    const meta = (re) => plain((xml.match(re) || ['', ''])[1]), title = meta(/<article-title[^>]*>([\s\S]*?)<\/article-title>/), journal = meta(/<journal-title[^>]*>([\s\S]*?)<\/journal-title>/), doi = meta(/<article-id pub-id-type="doi">([^<]+)</), pub = xml.match(/<pub-date[^>]*>(?:(?!<\/pub-date>)[\s\S])*?<year>(\d{4})<\/year>/), year = pub ? pub[1] : '';
    const no = journalRefused({ journal, doi }); if (no) throw new Error(`not saved: ${pmc} is in a journal the register refuses (${no}). Find the same fact somewhere else.`);
    const date = (xml.match(/<pub-date[^>]*pub-type="epub"[^>]*>([\s\S]*?)<\/pub-date>/) || xml.match(/<pub-date[^>]*>([\s\S]*?)<\/pub-date>/) || ['', ''])[1], ymd = ['year', 'month', 'day'].map(k => (date.match(new RegExp(`<${k}>(\\d+)</${k}>`)) || [])[1]).filter(Boolean).map((v, i) => i ? v.padStart(2, '0') : v).join('-');
    const authors = jatsAuthors(xml), who = authors.length > 3 ? authors.slice(0, 3).join(', ') + ' et al' : authors.join(', ');
    doc = { id: id || pmc.toLowerCase(), register: s.id, kind: 'article', url: `https://europepmc.org/article/PMC/${pmc}`, fetched_from: api, doi, title, authors: who, journal, year, updated: ymd, licence: lic.id, licence_evidence: lic.evidence,
      credit: `${who}. ${title}. ${journal}. ${year}. https://doi.org/${doi}. Licensed under ${lic.id.replace(/^CC-BY-/, 'CC BY ').replace('CC0-1.0', 'CC0')}. Reworded by Mess.`, ...number(jatsBlocks(xml), { guidance: true }) };
  } else if (/^https:\/\/mhraproducts4853\.blob\.core\.windows\.net\/docs\/[0-9a-f]{20,}$/.test(target)) {
    if (!/^mhra-par-[a-z0-9-]+$/.test(id || '')) throw new Error('not saved: give a report a name, --id mhra-par-<drug>');
    const s = allowFetch(target), r = from ? null : await fetch(target, { headers: { 'user-agent': UA, accept: 'application/pdf' } }); if (r && !r.ok) throw new Error(`${new URL(target).hostname} said ${r.status} for ${target}`);
    const par = parDoc(pdfText(from ? readFileSync(from) : Buffer.from(await r.arrayBuffer())));
    doc = { id, register: s.id, kind: 'mhra-par', url: target, fetched_from: target, title: par.title, product: par.product, licence_number: par.pl, updated: par.updated, licence: s.licence, licence_evidence: `${s.licence_url} (${s.checked_how})`, credit: s.credit, ...number(par.blocks) };
    if (!doc.kept) throw new Error('not saved: the lay summary of this report has no text');
  } else if (/^https:\/\/en\.wikipedia\.org\//.test(target)) {
    // One fixed version: the one named by ?oldid=, or the current one of /wiki/<Title> (its number is then written into the saved address).
    const u = new URL(target), old = u.searchParams.get('oldid'), name = u.searchParams.get('title') || decodeURIComponent(u.pathname.replace(/^\/wiki\//, ''));
    if (old ? !/^\d+$/.test(old) : (!/^\/wiki\/./.test(u.pathname) || !name)) throw new Error(`not saved: ${target} is not a Wikipedia article address (https://en.wikipedia.org/wiki/<Title>, or one with ?oldid=<version>)`);
    const base = 'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&', api = base + 'action=parse&prop=text%7Crevid&disableeditsection=1&' + (old ? 'oldid=' + old : 'redirects=1&page=' + encodeURIComponent(name));
    const { s, text } = await get(api, 'application/json'), j = JSON.parse(text); if (j.error || !j.parse) throw new Error(`not saved: Wikipedia said "${(j.error && j.error.info) || 'no article'}" for ${target}`);
    const q = JSON.parse((await get(base + 'action=query&meta=siteinfo&siprop=rightsinfo&prop=revisions&rvprop=ids%7Ctimestamp&revids=' + j.parse.revid, 'application/json')).text);
    doc = wikiDoc({ parse: j.parse, query: q.query, register: s, id, api });
  } else if (/^https:\/\/www\.legislation\.gov\.uk\//.test(target)) {
    const u = new URL(target), path = u.pathname.replace(/\/$/, ''); if (/^\/(ukdsi|ukdpb|sdsi|nidsr|wdsi)\//.test(path)) throw new Error(`not saved: ${target} is a draft, not the law. Give the address of the regulations as made.`);
    if (!/^\/[a-z]+\/\d{4}\/\d+(\/[\w./-]+)?$/i.test(path) || /\/data\.\w+$/.test(path)) throw new Error(`not saved: ${target} is not the address of an Act or regulations, or of a part of one (https://www.legislation.gov.uk/ukpga/2005/9/section/1)`);
    if (/\/(enacted|made|created|adopted|prospective|\d{4}-\d\d-\d\d)(\/|$)/.test(path)) throw new Error(`not saved: ${target} is an old version of the law. Give the address without that last part, for the law as it stands.`);
    const url = 'https://www.legislation.gov.uk' + path, api = url + '/data.xml', { s, text } = from ? { s: allowFetch(api), text: readFileSync(from, 'utf8') } : await get(api, 'application/xml');
    doc = lawDoc(text, { register: s, id, url, api });
    if (!doc.kept) throw new Error(`not saved: no text in force or awaiting its start was found at ${target}`);
  } else if (/^https:\/\/assets\.publishing\.service\.gov\.uk\/.+\.pdf$/i.test(target)) {
    if (!/^govuk-[a-z0-9-]+$/.test(id || '')) throw new Error('not saved: give a GOV.UK PDF a name, --id govuk-<name>');
    const s = allowFetch(target), r = from ? null : await fetch(target, { headers: { 'user-agent': UA, accept: 'application/pdf' } }); if (r && !r.ok) throw new Error(`${new URL(target).hostname} said ${r.status} for ${target}`);
    if (r && /^\s*1\b/.test(r.headers.get('tdm-reservation') || '')) throw new Error(`not saved: ${new URL(target).hostname} reserves text and data mining rights (tdm-reservation: 1).`);
    const pdf = govPdfDoc(pdfText(from ? readFileSync(from) : Buffer.from(await r.arrayBuffer())), { greenBook: /green_?book/i.test(target) });
    doc = { id, register: s.id, kind: 'govuk', url: target, fetched_from: target, title: pdf.title, updated: '', licence: s.licence, licence_evidence: `${pdf.evidence}; ${s.licence_url} (${s.checked_how})`, credit: s.credit, ...number(pdf.blocks) };
    if (!doc.kept) throw new Error('not saved: no text found in this PDF (it may be a scan)');
  } else if (/^https:\/\/www\.gov\.uk\//.test(target)) {
    const u = new URL(target), api = 'https://www.gov.uk/api/content' + u.pathname, { s, text } = await get(api, 'application/json'), j = JSON.parse(text), d = j.details || {};
    const html = typeof d.body === 'string' ? d.body : Array.isArray(d.parts) ? d.parts.map(p => `<h2>${p.title}</h2>${p.body}`).join('') : Array.isArray(d.body) ? d.body.map(b => b.content || '').join('') : '';
    if (!html) throw new Error(`not saved: ${target} has no text on the page itself (it may be a list of attached files). Give the address of the HTML document.`);
    doc = { id: id || u.pathname.split('/').filter(Boolean).pop(), register: s.id, kind: 'govuk', url: 'https://www.gov.uk' + (j.base_path || u.pathname), fetched_from: api, title: j.title, updated: (j.public_updated_at || '').slice(0, 10), licence: s.licence, licence_evidence: `${s.licence_url} (${s.checked_how})`, credit: s.credit, applies_to: Object.entries(d.national_applicability || {}).filter(([, v]) => v.applicable).map(([k]) => k), ...number(htmlBlocks(`<h1>${j.title}</h1>` + html)) };
  } else if (/^https:\/\/www\.nhs\.uk\//.test(target)) {
    const { s, text } = await get(target, 'text/html'), main = (text.match(/<main\b[\s\S]*?<\/main>/i) || [text])[0], title = plain((main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || ['', ''])[1]);
    if (/no longer available|page not found/i.test(title)) throw new Error(`not saved: ${target} says "${title}"`);
    const other = otherOwner([plain(main)]); if (other) throw new Error(`not saved: ${target} carries another organisation's text, which the NHS licence does not cover`);
    const rev = plain(main).match(/Page last reviewed:\s*(\d{1,2} \w+ \d{4})/), upd = rev ? new Date(rev[1] + ' UTC').toISOString().slice(0, 10) : '';
    const blocks = htmlBlocks(main).filter(b => !/^(Page last reviewed|Next review due|Help us improve|Support links|More in )/i.test(b.text) && !/^(Help us improve|Support links)/i.test(b.path.split(' > ').pop() || ''));
    doc = { id: id || 'nhs-' + new URL(target).pathname.split('/').filter(Boolean).slice(1).join('-'), register: s.id, kind: 'nhs', url: target, fetched_from: target, title, updated: upd, licence: s.licence, licence_evidence: `${s.licence_url} (${s.checked_how})`, credit: s.credit, ...number(blocks) };
  } else throw new Error(`don't know how to save ${target} yet (NHS website pages, GOV.UK pages and PDFs, laws, PMC articles, MHRA Public Assessment Reports and Wikipedia articles only)`);
  doc.fetched = today; doc.sha256 = createHash('sha256').update(doc.blocks.map(b => b.s.join('\n')).join('\n\n')).digest('hex');
  const { blocks, set_aside, kept, ...head } = doc;
  return { ...head, sentences: kept, set_aside, blocks };
}
// The text of one or more sentences, by address: "b3.s2", "b3.s2-s4" or "b3" for the whole block. "b3.h" is the heading the
// block sits under (for a list whose meaning is in its heading), and "b3.hh" the heading one level above that
// (an NHS "Call 999 or go to A&E if:" box split into "A baby or child under 5 years:" and "An adult or child aged 5 years or over:").
export function quoteAt(doc, at) {
  if (String(at).includes('+')) { const parts = String(at).split('+').map(a => quoteAt(doc, a)); return parts.every(Boolean) ? parts.join(' ') : null; }
  const h = String(at).trim().match(/^(b\d+)\.(hh?)$/); if (h) { const b = doc.blocks.find(x => x.at === h[1]), parts = b ? b.path.split(' > ') : [], t = parts.length >= h[2].length ? parts[parts.length - h[2].length] : null; return t && !RESTRICTED.test(t) ? t : null; }
  const m = String(at).trim().match(/^(b\d+)(?:\.s(\d+)(?:-s?(\d+))?)?$/); if (!m) return null;
  const b = doc.blocks.find(x => x.at === m[1]); if (!b) return null;
  const lo = m[2] ? +m[2] : 1, hi = m[3] ? +m[3] : m[2] ? +m[2] : b.s.length; if (lo < 1 || hi > b.s.length || lo > hi) return null;
  return b.s.slice(lo - 1, hi).join(' ');
}

// The sentences at an address that name restricted guidance: how many there are, and whether every one was kept on purpose as
// the authors' own account of UK guidance (listed in its block's "g"). Used by tools/check-open.mjs.
export function guidanceAt(doc, at) {
  let named = 0, kept = 0;
  for (const a of String(at).split('+')) {
    const m = a.trim().match(/^(b\d+)(?:\.s(\d+)(?:-s?(\d+))?)?$/); if (!m) continue;
    const b = doc.blocks.find(x => x.at === m[1]); if (!b) continue;
    const lo = m[2] ? +m[2] : 1, hi = m[3] ? +m[3] : m[2] ? +m[2] : b.s.length;
    for (let k = lo; k <= hi && k <= b.s.length; k++) if (RESTRICTED.test(b.s[k - 1])) { named++; if ((b.g || []).includes(k) && ownWords(b.s[k - 1])) kept++; }
  }
  return { named, kept, ok: named > 0 && named === kept };
}

// What is wrong, if anything, with a statement or quote that names restricted guidance ('' when neither does, or when it is
// the one allowed case). Allowed: the quote is an open-access article's own account of NICE's advice, every such sentence was
// kept on purpose when the article was saved, and the statement says "UK guidance" and names no other restricted body.
export function guidanceProblem(doc, at, quote, claim) {
  if (!RESTRICTED.test(quote) && !RESTRICTED.test(claim)) return '';
  const g = RESTRICTED.test(quote) && doc && doc.register === 'open-access-article' ? guidanceAt(doc, at) : { ok: false };
  if (!g.ok || RESTRICTED.test(String(claim).replace(UK_GUIDANCE, ' '))) return 'names guidance a model may not read';
  if (!/\bUK guidance\b/.test(claim)) return 'rests on an article\'s account of UK guidance, so the statement must say "UK guidance" (for example "UK guidance recommends ...")';
  return '';
}

if (process.argv[1] && process.argv[1].endsWith('fetch-open.mjs')) {
  const args = process.argv.slice(2), opt = (k) => args.includes(k) ? args[args.indexOf(k) + 1] : '', target = args.find(a => !a.startsWith('--') && a !== opt('--id') && a !== opt('--from'));
  if (!target) { console.log('Usage: node tools/fetch-open.mjs <NHS, GOV.UK or Wikipedia address, or PMCID> [--id name]'); process.exit(2); }
  try { const doc = await fetchOpen(target, { id: opt('--id'), from: opt('--from') }), dir = new URL('content/open-sources/', ROOT); mkdirSync(dir, { recursive: true });
    writeFileSync(new URL(doc.id + '.json', dir), JSON.stringify(doc, null, 1) + '\n');
    console.log(`✓ content/open-sources/${doc.id}.json: "${doc.title.slice(0, 70)}", ${doc.licence}, updated ${doc.updated || 'not stated'}, ${doc.sentences} sentences in ${doc.blocks.length} blocks, ${doc.set_aside} set aside`); }
  catch (e) { console.log('✗ ' + e.message); process.exit(1); }
}
