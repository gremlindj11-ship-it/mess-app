// Drug-name endings, built from agreed class rows only (Sofia, 1 Dec; queue.md "Drug classes").
//   node tools/drug-endings.mjs [folder]   writes content/open/drug-endings.json (or into the folder given, for the test)
// An ending is never a claim of its own. It is shown only as a pattern across two or more drugs whose class rows are
// agreed (in app/assets/evidence.js) and not held (numbers.csv): "Enalapril, lisinopril, perindopril and ramipril are all ACE
// inhibitors (rows …); all end in -pril." Each drug links to its own row.
// An ending is kept only when it is shared by every agreed drug in the class, and by no agreed drug of another class, and
// is either 4+ letters across 3+ drugs or 5+ letters across 2 drugs (so "furosemide, indapamide: -mide" is not offered).
// Off until the drug-classes rows are agreed: with none agreed the file says so and lists nothing. Nothing here goes
// into the app; showing it is BUILD-APP's job, from this file.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { objs } from './rights.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url)), DIR = join(ROOT, 'content', 'open', 'drug-classes');
const idOf = (s) => 'open-' + createHash('sha256').update([s.topic, s.step, s.subject, s.relation, s.object, s.source_id, s.source_at].join('\u001f')).digest('hex').slice(0, 16);

// the class a row names, as a key that matches across wordings: an acronym if the row gives one ("ACE", "ARB", "PPI")
export function classKey(object) {
  let t = String(object).replace(/^the\s+/i, '').replace(/[.]$/, '');
  t = t.replace(/\s+(class|group)\b.*$/i, '').replace(/\bmedicines?\b/ig, '').trim();
  const acr = t.match(/\(([A-Z]{2,6})\)/) || t.match(/^([A-Z]{2,6})\b/) || t.match(/\b([A-Z]{2,6})\b/);
  return acr ? acr[1] : t.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
}
export function className(object) { return String(object).replace(/^the\s+/i, '').replace(/\s+(class|group)\b.*$/i, '').replace(/\s+medicine$/i, '').trim(); }
const suffix = (names) => { const ws = names.map(n => n.toLowerCase()); let k = 0; while (ws.every(w => w.length > k && w[w.length - 1 - k] === ws[0][ws[0].length - 1 - k])) k++; return ws[0].slice(ws[0].length - k); };

export function endings(rows) {
  const byClass = {}; for (const r of rows) (byClass[classKey(r.object)] ||= []).push(r);
  const out = [];
  for (const [key, rs] of Object.entries(byClass)) {
    const drugs = [...new Map(rs.map(r => [r.subject.toLowerCase(), r])).values()].filter(r => !/\s/.test(r.subject.trim()));
    if (drugs.length < 2) continue;
    const end = suffix(drugs.map(r => r.subject.trim()));
    if (!((end.length >= 4 && drugs.length >= 3) || (end.length >= 5 && drugs.length >= 2))) continue;
    if (rows.some(r => classKey(r.object) !== key && r.subject.toLowerCase().endsWith(end))) continue;
    const name = className(drugs[0].object);
    out.push({ ending: '-' + end, class: name, drugs: drugs.map(r => ({ name: r.subject.trim(), row: r.row })).sort((a, b) => a.name.localeCompare(b.name)) });
  }
  return out.sort((a, b) => a.ending.localeCompare(b.ending));
}
export const sentence = (e) => { const n = e.drugs.map(d => d.name), list = n.length > 1 ? n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1] : n[0];
  return `${list} are all in the ${e.class} class (each from its own source row); all end in ${e.ending}.`; };

function main() {
  const OUT = process.argv[2] || join(ROOT, 'content', 'open');
  const E = {}; vm.runInNewContext(readFileSync(join(ROOT, 'app/assets/evidence.js'), 'utf8') + ';this.E=EVIDENCE', E);
  const live = new Set(Object.values(E.E).flat().map(x => x.id));
  const all = existsSync(join(DIR, 'statements.csv')) ? objs(readFileSync(join(DIR, 'statements.csv'), 'utf8')).map((s, i) => ({ ...s, row: i + 2 })) : [];
  const held = new Set(existsSync(join(DIR, 'numbers.csv')) ? objs(readFileSync(join(DIR, 'numbers.csv'), 'utf8')).filter(r => r.result === 'held').map(r => Number(r.row)) : []);
  const agreed = all.filter(s => live.has(idOf(s)) && !held.has(s.row) && /belongs to/i.test(s.relation));
  const list = agreed.length ? endings(agreed).map(e => ({ ...e, shown_as: sentence(e) })) : [];
  writeFileSync(join(OUT, 'drug-endings.json'), JSON.stringify({
    about: 'Drug-name endings as patterns across agreed class rows only (tools/drug-endings.mjs). An ending is never a claim of its own. Do not edit by hand.',
    status: agreed.length ? 'on' : 'off: no drug-classes row is agreed yet',
    agreed_rows: agreed.length, of_rows: all.length, endings: list }, null, 1) + '\n');
  console.log(`✓ drug-endings.json: ${agreed.length ? `${list.length} endings from ${agreed.length} agreed class rows` : `off (0 of ${all.length} class rows agreed)`}`);
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) main();
