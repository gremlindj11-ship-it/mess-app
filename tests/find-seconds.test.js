// tools/find-seconds.mjs (second-source pipeline, stage 2): the parts that need no network. What is searched for, how a figure
// is written every way, the licence gate, the sentence gate (the same test check-numbers applies) and the queue.md rows.
const { join } = require('node:path');
const { readFileSync } = require('node:fs');
const root = process.cwd();
(async () => {
  const F = await import('file://' + join(root, 'tools', 'find-seconds.mjs'));
  const eq = (got, want, what) => { if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`${what}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); };
  const has = (list, x, what) => { if (!list.includes(x)) throw new Error(`${what}: ${JSON.stringify(list)} has no ${JSON.stringify(x)}`); };
  // the "missing" cell of figures-wanted.csv, with review notes in it
  eq(F.parseMissing('90% [other] (match to review: wikipedia-x b4.s2); 20 to 30% [other] (near match to review: pmc1 b1.s1)'), [{ raw: '90%', kind: 'other' }, { raw: '20 to 30%', kind: 'other' }], 'parseMissing');
  eq(F.parseMissing('five to six months [time window]; 14 units [dose]'), [{ raw: 'five to six months', kind: 'time window' }, { raw: '14 units', kind: 'dose' }], 'parseMissing kinds');
  // a figure written every way
  for (const v of ['5-6 months', '5–6 months', '5 to 6 months']) has(F.variants('five to six months'), v, 'variants(five to six months)');
  for (const v of ['20-30%', '20–30%', '20% to 30%', '20 to 30 per cent']) has(F.variants('20 to 30%'), v, 'variants(20 to 30%)');
  has(F.variants('5%'), '5 per cent', 'variants(5%)'); has(F.variants('3 days'), 'three days', 'variants(3 days)'); has(F.variants('2.5 to 7%'), '2.5-7%', 'variants(2.5 to 7%)');
  // what the statement is about: a short subject and the topic, both spellings; a long subject is left out
  const ph = F.subjectPhrases('Anaplastic thyroid cancer', 'Thyroid cancer');
  for (const p of ['anaplastic thyroid cancer', 'thyroid cancer', 'anaplastic thyroid carcinoma']) has(ph, p, 'subjectPhrases');
  eq(F.subjectPhrases('A person with sudden severe tummy pain that does not go away', 'Cholecystitis'), ['cholecystitis'], 'subjectPhrases (long subject)');
  // the search always carries the licence filter, and every phrase is quoted
  const qy = F.epmcQuery({ raw: 'five to six months' }, ph);
  if (!/LICENSE:"cc by" OR LICENSE:"cc0"/.test(qy) || !/OPEN_ACCESS:y/.test(qy) || !qy.includes('"5-6 months"') || !qy.includes('TITLE:"anaplastic thyroid cancer"')) throw new Error('epmcQuery lost a part: ' + qy);
  if (!/EXT_ID:123 OR EXT_ID:456/.test(F.epmcQuery({ raw: '5%' }, [], { cites: ['123', '456'] }))) throw new Error('the citation search is not limited to the cited articles');
  // licence gate: only CC BY and CC0 by Europe PMC's label
  for (const [l, ok] of [['cc by', true], ['CC BY', true], ['cc0', true], ['cc by-nc', false], ['cc by-nd', false], ['cc by-nc-sa', false], ['cc by-sa', false], ['', false], [undefined, false]]) if (F.licenceOk(l) !== ok) throw new Error(`licenceOk(${l}) should be ${ok}`);
  // register gate: frozen and link-only hosts are never listed; Wikipedia is allowed as a second source
  for (const [u, blocked] of [['https://www.nice.org.uk/guidance/ng136', true], ['https://cks.nice.org.uk/topics/gout/', true], ['https://en.wikipedia.org/wiki/Gout', false], ['not an address', true]]) if (F.blockedHost(u) !== blocked) throw new Error(`blockedHost(${u}) should be ${blocked}`);
  // sentence gate: same figure and two shared content words → exact; a range that holds the figure → near; never for a time window
  const st = 'Anaplastic thyroid cancer has an average survival of about five to six months after diagnosis.';
  const good = 'Background. The median overall survival of anaplastic carcinoma is approximately 5–6 months after diagnosis. Other text.';
  const m = F.findSentence(good, st, 'five to six months', { topic: 'Thyroid cancer' }); if (!m || m.match !== 'exact' || !/5.6 months after diagnosis/.test(m.sentence)) throw new Error('an exact sentence was not found: ' + JSON.stringify(m));
  if (F.findSentence('The drug was given for 5–6 months in the trial arm.', st, 'five to six months', { topic: 'Thyroid cancer' })) throw new Error('a sentence about something else counted (fewer than two shared content words)');
  if (F.findSentence('Survival after diagnosis of anaplastic disease is 3 to 9 months on average.', st, 'five to six months', { topic: 'Thyroid cancer' })) throw new Error('a near match counted for a time window');
  const st2 = 'Medullary thyroid cancer arises from the parafollicular C cells, and makes up 5% of thyroid cancers.';
  const n = F.findSentence('Medullary carcinoma arises from parafollicular C cells, accounting for 3–5% of all cases.', st2, '5%', { topic: 'Thyroid cancer' }); if (!n || n.match !== 'near') throw new Error('a containing range was not offered as a near match: ' + JSON.stringify(n));
  if (F.findSentence('Medullary carcinoma arises from parafollicular C cells in 50% of sections.', st2, '5%', { topic: 'Thyroid cancer' })) throw new Error('50% matched 5%');
  // JATS to text: the reference list and tables are left out, entities read as characters
  const tx = F.plain('<article><body><p>Survival is 5&#x2013;6 months<xref>[1]</xref>.</p><table-wrap><td>99%</td></table-wrap></body><back><ref-list><ref>Smith. 70% of cases.</ref></ref-list></back></article>');
  if (!/5-6 months\./.test(tx) || /99%|70%|\[1\]/.test(tx)) throw new Error('plain() kept or lost the wrong text: ' + tx);
  // queue.md: one "(figures)" row per topic, saved sources only, added to an existing row without duplicates
  const found = [{ topic: 'gout', engine: 'europepmc', target: 'PMC111' }, { topic: 'gout', engine: 'wikipedia', target: 'https://en.wikipedia.org/wiki/Uric_acid' }, { topic: 'gout', engine: 'europepmc', target: 'PMC999' }];
  const isSaved = (id) => id !== 'pmc999', nameOf = () => 'Gout';
  const q1 = F.addToQueue(found, '# Queue\n\n| folder | Mess topic | saved sources |\n|---|---|---|\n| gout | Gout | nhs-gout |\n', { isSaved, nameOf });
  if (!q1.endsWith('| gout | Gout (figures) | pmc111, wikipedia-uric-acid |\n') || /pmc999/.test(q1) || !q1.includes('| gout | Gout | nhs-gout |')) throw new Error('addToQueue wrote: ' + q1);
  const q2 = F.addToQueue([{ topic: 'gout', engine: 'europepmc', target: 'PMC222' }, found[0]], q1, { isSaved, nameOf });
  if (!q2.endsWith('| gout | Gout (figures) | pmc111, pmc222, wikipedia-uric-acid |\n') || q2.split('(figures)').length !== 2) throw new Error('addToQueue did not extend the row: ' + q2);
  // check-numbers reads the new rows as part of the topic's pool
  const cn = readFileSync(join(root, 'tools', 'check-numbers.mjs'), 'utf8'); if (!/every row for the folder counts/.test(cn)) throw new Error('check-numbers no longer reads every queue.md row of a folder');
  // the queries print without the network, for every held figure on main
  const w = F.wanted({}); if (!w.length || w.some(x => !x.figs.length || !x.phrases.length)) throw new Error('wanted() left a held row with no figure or no subject phrase: ' + JSON.stringify(w.find(x => !x.figs.length || !x.phrases.length)));
  console.log(`Find-seconds works: ${w.length} held rows read, gates and variants checked`);
})().catch(e => { console.error(e.message); process.exit(1); });
