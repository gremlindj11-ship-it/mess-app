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
  // independence gates: a shared author, or a candidate that cites the row's own source for the matched sentence, is not a second source
  if (F.sharedAuthors('Smith J, Wang Y, de la Cruz AB.', 'Wang Y, Jones K.').join() !== 'wang y' || F.sharedAuthors('Smith J, Brown T.', 'Smithson J, Browne T.').length || F.sharedAuthors('', 'Smith J').length) throw new Error('sharedAuthors is wrong');
  const jx = '<body><p>Gout is common. About 2.5% of adults have gout<xref ref-type="bibr" rid="r2">2</xref>. Flares often start at night in the big toe joint<xref rid="r1">1</xref>.</p></body><ref-list><ref id="r1"><pub-id pub-id-type="pmid">111</pub-id></ref><ref id="r2"><pub-id pub-id-type="doi">10.1000/j.x(2)</pub-id><pub-id pub-id-type="pmid">222</pub-id></ref></ref-list>';
  const sn = 'About 2.5% of adults have gout.';
  for (const [own, want] of [[{ pmid: '222' }, 'sentence'], [{ doi: '10.1000/j.x(2)' }, 'sentence'], [{ pmid: '111' }, 'elsewhere'], [{ pmid: '22' }, ''], [{ pmid: '333', doi: '10.9/none' }, ''], [{}, '']]) if (F.citesOwn(jx, own, sn) !== want) throw new Error(`citesOwn(${JSON.stringify(own)}) should be "${want}", got "${F.citesOwn(jx, own, sn)}"`);
  // Europe PMC "lite" results carry no licence: the query's own LICENSE filter stands in (fetch-open re-checks on save)
  if (!F.licenceOk('cc by or cc0 (search filter)')) throw new Error('the search-filter licence label is refused');
  // Wikipedia headings split sentences, and a near match needs three shared words
  const wt = 'Aneurysms may affect the right (65-85%) or rarely the left (< 5%) coronary sinus.\n== Epidemiology ==\nBicuspid aortic valves are the most common valve anomaly, occurring in 1-2% of the general population.';
  const ws = 'Bicuspid aortic valve has a prevalence of 0.5% to 1% in the general population, and 14% develop stenosis.';
  if (F.findSentence(wt, ws, '14%', { topic: 'Aortic stenosis' })) throw new Error('a near match counted on a sentence about something else');
  const wm = F.findSentence(wt, ws, '1%', { topic: 'Aortic stenosis' }); if (!wm || /Epidemiology|Aneurysm/.test(wm.sentence)) throw new Error('the heading was not split off: ' + JSON.stringify(wm));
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
  // Semantic Scholar: at most 1 request a second (Sofia's key), one at a time, and a 429 backs off and tries again
  { const real = globalThis.fetch, at = []; let n = 0; F.s2Opts.backoff = 50;
    globalThis.fetch = async () => { at.push(Date.now()); n++; return n === 2 ? { status: 429, ok: false } : { status: 200, ok: true, json: async () => ({ n }) }; };
    try { const r = await Promise.all([F.s2('/a'), F.s2('/b'), F.s2('/c')]);
      if (r.some(x => !x) || at.length !== 4) throw new Error(`S2 calls: ${at.length} requests, answers ${JSON.stringify(r)}`);
      for (let i = 1; i < at.length; i++) if (at[i] - at[i - 1] < F.s2Opts.gap - 5) throw new Error(`two S2 requests ${at[i] - at[i - 1]} ms apart (must be at least ${F.s2Opts.gap})`); }
    finally { globalThis.fetch = real; } }
  // OpenAlex gives PMC ids as URLs; only a real PMC id passes on to Europe PMC
  for (const [ids, want] of [[{ pmcid: 'https://www.ncbi.nlm.nih.gov/pmc/articles/123456' }, 'PMC123456'], [{ pmcid: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC77' }, 'PMC77'], [{ doi: 'https://doi.org/10.1/x' }, ''], [undefined, '']])
    if (F.oaPmcid({ ids }) !== want) throw new Error(`oaPmcid(${JSON.stringify(ids)}) gave "${F.oaPmcid({ ids })}", want "${want}"`);
  if (!(F.oaOpts.max > 0 && F.oaOpts.max <= 900)) throw new Error('OpenAlex searches per run must stay under the free $1 a day (1,000 searches)');
  console.log(`Find-seconds works: ${w.length} held rows read, gates and variants checked`);
})().catch(e => { console.error(e.message); process.exit(1); });
