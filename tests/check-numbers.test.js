// tools/check-numbers.mjs (content pipeline stage 5): finds figures, ignores names and phone numbers, holds a figure with
// no second source, and --check fails on a missing or stale numbers.csv.
const { spawnSync } = require('node:child_process');
const { readFileSync, writeFileSync, existsSync } = require('node:fs');
const { join } = require('node:path');
const root = process.cwd(), tool = join(root, 'tools', 'check-numbers.mjs');
(async () => {
  const { figures, kindOf } = await import('file://' + tool);
  const vals = (t) => figures(t).map(f => f.value + (f.unit ? ' ' + f.unit : ''));
  const want = [
    ['stroke symptoms lasting less than 24 hours', ['24 hour']],
    ['a prevalence of 70–80% among people with kidney failure', ['70-80 %']],
    ['only around 2 in 100 progress to kidney failure', ['2/100']],
    ['estimated at 1:100 pregnancies', ['1/100 pregnancy']],
    ['stroke risk is five-fold', ['5 time']],
    ['aspirin (300mg) within 24h', ['300 mg', '24 hour']],
    ['for two to three days, then four hours', ['2-3 day', '4 hour']],
    ['below 140/90 mmHg', ['140/90 mmhg']],
    ['24/7 care', ['24/7']],
    ['call 999 now; type 2 diabetes; SGLT2 inhibitors; vitamin B12; COVID-19', []],
    ['one of the main causes', []],
    ['between the fourth and twelfth weeks of pregnancy', ['4-12 week']],
    ['in the first week; second-line treatment; the first time', ['1 week']],
    ['the sixth to fifteenth weeks; the twenty-first week', ['6-15 week', '21 week']],
    ['fourth–twelfth weeks', ['4-12 week']],
    ['from the fourth week to the twelfth week', ['4-12 week']],
  ];
  // an ordinal year is a window ("the first year of life"), like an ordinal week
  // a bare "1" before a body part or "side" is ordinary English (29 Dec 2026: the MS stroke-signs line and the septic arthritis urgent line were held for it)
  for (const t of ['Sudden weakness or numbness in 1 arm needs a 999 call.', 'A face drooping on 1 side.', 'Severe joint pain, usually in 1 joint.', 'It affects 1 eye.', 'Weakness that usually affects 1 side of the face.', 'Very red eyes (1 eye or both eyes).', 'It only affects 1 eye but vision is reduced.']) if (figures(t).length) throw new Error(`"${t}" was read as a figure: ${JSON.stringify(figures(t))}`);
  for (const t of ['Take 1 mg daily.', 'Wait 1 hour.', 'It affects 1 in 5 people.', 'It affects 1 to 2 joints.', 'Give 1 tablet.', 'It lasts 1 week.', 'There is 1 case.', 'A 1cm joint effusion.', 'More than 1 joint is affected.', '>1 joint', 'At least 1 limb.', '1 joint or more.', 'Put 1 eye drop in each eye.', '1 ear drop twice.', '1 foot long.', '1 finger breadth below the costal margin.', '1 hand width.', '1 side effect.', '1 joint in 5 people.', '1 arm to 2 arms.', 'Only 1 kidney works.', '1 nostril 2 sprays.', 'It affects 11 joints.', 'It affects 2 joints.', '1% of arms.']) if (!figures(t).length) throw new Error(`"${t}" was not read as a figure`);
  { const t = 'Symptoms usually start during the first year of life', f = figures(t); if (f.length !== 1 || kindOf(f[0], t) !== 'time window') throw new Error(`"${t}" is not a time window`); }
  { const t = 'Symptoms start during the second year of life; episodes last two years.', f = figures(t); if (!f.some(x => x.value === '2' && x.unit === 'year' && kindOf(x, t) === 'time window')) throw new Error(`"${t}": the second year was not kept as a window`); }
  { const t = 'Symptoms start in the second year of life; symptoms resolve within two years.', f = figures(t); if (f.filter(x => x.value === '2' && x.unit === 'year').length !== 2) throw new Error(`"${t}": the ordinal and the duration should be two figures`); }
  { const t = 'The condition was described about a thousand years ago.', f = figures(t); if (f.some(x => kindOf(x, t) === 'time window')) throw new Error(`"${t}" was read as a time window`); }
  // the same figure written another way reads the same (full-width signs, tilde ranges, a unit on both ends of a range)
  // independent review, 31 Dec 2026: compound words are one number, and a dash after a name does not swallow the figure behind it
  want.push(['twenty-five per cent of cases', ['25 %']], ['ten-twenty per cent', ['10-20 %']], ['one in twenty-five people', ['1/25 people']], ['two thousand five hundred ml', ['2500 ml']], ['one hundred thousand people', ['100000 people']], ['one hundred and two hundred ml', ['100 ', '200 ml']], ['type 2 – 90% of cases', ['90 %']]);
  want.push(['占结外非霍奇金淋巴瘤的2.5％～7％', ['2.5-7 %']], ['between 70% to 80% of cases', ['70-80 %']], ['from 4% to 7% per year', ['4-7 %']]);
  // a share of patients is how common something is, not a cut-off; ages and survival-over figures are checked too
  for (const [t, k] of [['more than 90% of papillary thyroid cancers', 'other'], ['up to 30% of patients in the registry', 'other'], ['10-year survival over 90%', 'other'], ['people aged over 65', 'threshold'], ['a QRISK score over 10%', 'threshold']]) {
    const f = figures(t).find(x => x.unit === '%' || x.value === '65'); if (kindOf(f, t) !== k) throw new Error(`kindOf "${t}" gave ${kindOf(f, t)}, wanted ${k}`); }
  for (const [t, v] of want) { const got = vals(t); if (JSON.stringify(got) !== JSON.stringify(v)) throw new Error(`figures("${t}") gave ${JSON.stringify(got)}, wanted ${JSON.stringify(v)}`); }
  // every topic that has a numbers.csv must have a current one
  const dirs = require('node:fs').readdirSync(join(root, 'content', 'open')).filter(d => existsSync(join(root, 'content', 'open', d, 'numbers.csv')));
  // one run for all of them: a process per topic took over three minutes for 566 topics (24 Dec 2026)
  { const r = spawnSync(process.execPath, [tool, '--all', '--check'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 }); if (r.status !== 0) throw new Error(r.stdout.split('\n').filter(l => l.startsWith('✗')).join('\n') || r.stderr); }
  // a stale file fails --check
  if (dirs.length) { const f = join(root, 'content', 'open', dirs[0], 'numbers.csv'), keep = readFileSync(f, 'utf8');
    try { writeFileSync(f, keep + 'x\n'); if (spawnSync(process.execPath, [tool, join('content', 'open', dirs[0]), '--check']).status === 0) throw new Error('--check passed a stale numbers.csv'); } finally { writeFileSync(f, keep); } }
  // a sentence a reader names and accepts counts even when the script ranked none (BIHS says "BP", the row "blood pressure");
  // a named sentence without the figure, or in the row's own source, never does
  { const { checkTopic } = await import('file://' + tool), os = require('node:os'), fs = require('node:fs');
    const tmp = join(fs.mkdtempSync(join(os.tmpdir(), 'nums-')), 'hypertension'), src = join(root, 'content', 'open', 'hypertension');
    fs.mkdirSync(tmp); fs.copyFileSync(join(src, 'statements.csv'), join(tmp, 'statements.csv'));
    const row2 = (review) => { writeFileSync(join(tmp, 'numbers-review.csv'), 'row,figure,where,verdict,why\n' + review); return checkTopic(tmp).out.find(o => o.row === 2); };
    if (!/135\/85 \(bihs-2025-resistant b5\.s1\)/.test(row2('2,135/85,bihs-2025-resistant b5.s1,accepted,same\n').found)) throw new Error('an accepted, named sentence with the figure did not count');
    if (/135\/85 \(/.test(row2('2,135/85,bihs-2025-resistant b5.s2,accepted,wrong sentence\n').found)) throw new Error('a named sentence without the figure counted');
    if (/135\/85 \(bihs-2025-resistant b5\.s1\)/.test(row2('2,135/85,bihs-2025-resistant b5.s1,accepted,same\n2,135/85,bihs-2025-resistant b5.s1,rejected,no\n').found)) throw new Error('a sentence both accepted and rejected counted: a rejection must win');
    if (/135\/85 \(/.test(row2('2,135/85,nhs-high-blood-pressure b43.s1,accepted,own source\n').found)) throw new Error("the row's own source counted as a second source"); }
  // Wikipedia is a second source only: a figure found in a saved version counts only once a reader has accepted that sentence
  { const { checkTopic } = await import('file://' + tool), os = require('node:os'), fs = require('node:fs');
    const base = fs.mkdtempSync(join(os.tmpdir(), 'nums-w-')), tmp = join(base, 'hypertension'), srcs = join(base, 'sources'), src = join(root, 'content', 'open', 'hypertension');
    fs.mkdirSync(tmp); fs.mkdirSync(srcs); fs.copyFileSync(join(src, 'statements.csv'), join(tmp, 'statements.csv'));
    const all = checkTopic(tmp).out, r0 = all.find(o => /\[other\]/.test(o.missing) && !/time window|dose|threshold/.test(o.kinds)); if (!r0) throw new Error('no hypertension row with an unfound "other" figure to test with');
    const fig = r0.missing.match(/^(.*?) \[other\]/)[1];
    writeFileSync(join(srcs, 'wikipedia-test.json'), JSON.stringify({ id: 'wikipedia-test', register: 'wikipedia', blocks: [{ at: 'b1', path: 'T', s: [r0.statement] }] }));
    const row = (review) => { writeFileSync(join(tmp, 'numbers-review.csv'), 'row,figure,where,verdict,why\n' + review); return checkTopic(tmp, { sources: srcs, also: ['wikipedia-test'] }).out.find(o => o.row === r0.row); };
    const a = row(''); if (a.found.includes('wikipedia-test') || !a.missing.includes('match to review: wikipedia-test b1.s1')) throw new Error('a Wikipedia match counted before a reader accepted it: ' + JSON.stringify(a));
    const b = row(`${r0.row},${JSON.stringify(fig)},wikipedia-test b1.s1,accepted,same figure\n`); if (!b.found.includes(`${fig} (wikipedia-test b1.s1)`)) throw new Error('an accepted Wikipedia match did not count: ' + JSON.stringify(b));
    // and never for a dose, a threshold or a time window, even when a reader accepted it
    const act = all.find(o => o.result === 'held'); if (!act) throw new Error('no held hypertension row to test with');
    const afig = act.missing.match(/^(.*?) \[(dose|threshold|time window)\]/)[1];
    writeFileSync(join(srcs, 'wikipedia-test.json'), JSON.stringify({ id: 'wikipedia-test', register: 'wikipedia', blocks: [{ at: 'b1', path: 'T', s: [act.statement] }] }));
    writeFileSync(join(tmp, 'numbers-review.csv'), 'row,figure,where,verdict,why\n' + `${act.row},${JSON.stringify(afig)},wikipedia-test b1.s1,accepted,same figure\n`);
    const c = checkTopic(tmp, { sources: srcs, also: ['wikipedia-test'] }).out.find(o => o.row === act.row); if (c.found.includes('wikipedia-test') || c.missing.includes('wikipedia-test') || c.result !== 'held') throw new Error('Wikipedia stood as the second source for a held figure: ' + JSON.stringify(c));
    checkTopic(src); }
  // a near match (the source's range holds the row's figure) is only a candidate until a reader accepts it
  { const { checkTopic } = await import('file://' + tool), os = require('node:os'), fs = require('node:fs');
    const base = fs.mkdtempSync(join(os.tmpdir(), 'nums-n-')), tmp = join(base, 'hypertension'), srcs = join(base, 'sources'), src = join(root, 'content', 'open', 'hypertension');
    fs.mkdirSync(tmp); fs.mkdirSync(srcs); fs.copyFileSync(join(src, 'statements.csv'), join(tmp, 'statements.csv'));
    const r0 = checkTopic(tmp).out.find(o => /^(\d+)% \[other\]/.test(o.missing)); if (!r0) throw new Error('no hypertension row with a held single % figure to test with');
    const fig = r0.missing.match(/^(\d+)% \[other\]/)[1], v = Number(fig), sent = r0.statement.replace(new RegExp(fig + '\\s?%'), `${v - 1}–${v + 2}%`);
    writeFileSync(join(srcs, 'pmc-near-test.json'), JSON.stringify({ id: 'pmc-near-test', register: 'open-access-article', blocks: [{ at: 'b1', path: 'T', s: [sent] }] }));
    const row = (review) => { writeFileSync(join(tmp, 'numbers-review.csv'), 'row,figure,where,verdict,why\n' + review); return checkTopic(tmp, { sources: srcs, also: ['pmc-near-test'] }).out.find(o => o.row === r0.row); };
    const a = row(''); if (a.found.includes(`${fig}% (pmc-near-test`) || !a.missing.includes('near match to review: pmc-near-test b1.s1')) throw new Error('a near match counted before a reader accepted it: ' + JSON.stringify(a));
    const b = row(`${r0.row},${fig}%,pmc-near-test b1.s1,accepted,range holds it\n`); if (!b.found.includes(`${fig}% (pmc-near-test b1.s1)`)) throw new Error('an accepted near match did not count: ' + JSON.stringify(b));
    checkTopic(src); }
  // sources the second-source finder saved (a "(figures)" row only) wait for the judge, like Wikipedia
  { const { finderOnly } = await import('file://' + tool);
    const got = [...finderOnly('| gout | Gout | nhs-gout, pmc1 |\n| gout | Gout (figures) | pmc1, pmc2, wikipedia-x |\n| gout-x | G (figures) | pmc9 |', 'gout')].sort().join();
    if (got !== 'pmc2,wikipedia-x') throw new Error('finderOnly: ' + got); }
  // a second source is a different document saying it for itself (rule K, 30 Dec 2026): not the same page under another address, not a page that is
  // mostly the same text, not the sentence the statement was written from
  { const { sameText, sameSentence, checkTopic } = await import('file://' + tool), os = require('node:os'), fs = require('node:fs');
    const L = (n, w = 'word') => Array.from({ length: n }, (_, i) => `This is long sentence number ${i} about ${w} for the test page.`), D = (url, s) => ({ url, blocks: [{ at: 'b1', s }] });
    if (!sameText(D('https://www.nhs.uk/a/', L(10)), D('https://www.nhs.uk/b/', [...L(6), ...L(4, 'other things')]))) throw new Error('two pages sharing 6 of 10 long sentences passed as two sources');
    if (sameText(D('https://www.nhs.uk/a/', L(10)), D('https://www.nhs.uk/b/', [...L(5), ...L(5, 'other things')]))) throw new Error('two pages sharing half their sentences were called the same');
    if (!sameText(D('https://www.nhs.uk/a/', L(4)), D('http://nhs.uk/a#top', L(4, 'other things')))) throw new Error('one address saved twice passed as two sources');
    if (!sameText(D('https://www.nhs.uk/a/', L(5)), D('https://www.nhs.uk/b/', [...L(5), ...L(40, 'other things')]))) throw new Error('a short page repeated inside a long one passed as two sources');
    if (!sameSentence('You can be fined up to £1,000 if you do not tell DVLA.', 'You can be fined up to £1,000 if you do not tell DVLA. You may be prosecuted.')) throw new Error("the quote's own sentence passed as a second source");
    if (sameSentence('Fines of up to £1,000 are given for not telling DVLA.', 'You can be fined up to £1,000 if you do not tell DVLA.')) throw new Error('a sentence in its own words was refused');
    const base = fs.mkdtempSync(join(os.tmpdir(), 'nums-s-')), tmp = join(base, 'fines'), srcs = join(base, 'sources'); fs.mkdirSync(tmp); fs.mkdirSync(srcs);
    const quote = 'About 15% of people with gout have kidney stones at some point.', doc = (id, s) => writeFileSync(join(srcs, id + '.json'), JSON.stringify({ id, url: 'https://www.nhs.uk/' + id, register: 'nhs-website', blocks: [{ at: 'b1', path: 'T', s }] }));
    writeFileSync(join(tmp, 'statements.csv'), `"topic","subject","relation","object","source_quote","source_id"\n"Gout","About 15% of people with gout","have","kidney stones at some point.","${quote}","t-first"\n`);
    doc('t-first', [quote]); doc('t-second', [quote, ...L(5)]);
    const got = (review = '') => { writeFileSync(join(tmp, 'numbers-review.csv'), 'row,figure,where,verdict,why\n' + review); return checkTopic(tmp, { sources: srcs, also: ['t-second'] }).out[0]; };
    if (got().result !== 'held') throw new Error('the same sentence on another page released a figure: ' + JSON.stringify(got()));
    if (got('2,15%,t-second b1.s1,accepted,two checkers: gemini and qwen\n').result !== 'held') throw new Error('an accepted match in the same words released a figure');
    doc('t-second', ['Kidney stones happen to 15% of those who have gout, a national survey of clinics found.', ...L(5)]);
    if (got().result !== 'found') throw new Error('a second page in its own words did not count: ' + JSON.stringify(got()));
    fs.rmSync(base, { recursive: true, force: true }); }
  // names written with digits hold no row back (31 Dec 2026), and a real figure beside one still counts
  for (const x of ['the translocation t(9;22)', 't(15;17)(q22;q21) in APL', 'RB1 on chromosome 13q14.2', 'chromosomes 9 and 22', 'trisomy 21', 'HPV types 16 and 18', 'CIN 2 or 3', 'CIN2, CIN3', 'a 47,XXY karyotype', 'grade 3 or 4 tumours', 'grade 3/4', 'types 1 to 3', 'stage 3, 4 and 5 disease', 'loss of 17p13', 'cells from 1 of the kidneys'])
    if (figures(x).length) throw new Error(`a name was read as a figure: "${x}" -> ${JSON.stringify(figures(x))}`);
  for (const [x, v] of [['chromosome 21 and 95% of cases', '95'], ['HPV 16 and 18 months later', '18'], ['HPV 12 months after', '12'], ['CIN 1 to 3 weeks later', '3'], ['HPV types 16 and 18 cause 70% of cancers', '70'], ['CIN 3 within 5 years', '5'], ['type 2 and 3 weeks of rest', '3'], ['at least 1 of the kidneys', '1'], ['HPV 16 and 5 other types', '5'], ['stage 2 in 40% of women', '40'], ['CKD stage 3, 5mg once daily', '5'], ['For grade 3, 4L of oxygen is given', '4'], ['For stage 3, 4 cycles of chemotherapy', '4'], ['In type 1, 4 blood glucose tests a day', '4'], ['For type 2, 3-monthly checks', '3'], ['trisomy 21, 50 with trisomy 18 and 11 with trisomy 13', '50'], ['People with HIV should have HPV 3 doses', '3'], ['HPV 80-90% clears', '80'], ['HPV 99.7% cleared', '99.7'], ['aged over 45, X-ray is not needed', '45'], ['chromosome 21 and 3 in 100', '3/100'], ['trisomy 21 or 5 or more', '5'], ['type 2 and 1.5 times', '1.5'], ['stage 3 and 140/90', '140/90'], ['type 2 and 10-20 more', '10']])
    if (!figures(x).some(f => f.value === v || f.value.split('-').includes(v))) throw new Error(`a figure beside a name was lost: "${x}" -> ${JSON.stringify(figures(x))}`);
  // not figures: a list's numbering, a vaccine's name, a law's year, "1 or both eyes"; "day 3" is a point in time, not a bare 3
  for (const [t, n] of [['a low platelet count (international normalised ratio (INR) of more than 1.5)', 1], ['swelling (2), a hard testis (2), nausea or vomiting (1)', 2], ['a Glasgow Coma Scale (8)', 1], ['vitamin K if raised (over 3)', 1], ['section 5(2) of the Act', 1]]) if (figures(t).length !== n) throw new Error(`"${t}" should hold ${n} figure(s): ${JSON.stringify(figures(t))}`);
  for (const t of ['the persons specified in paragraph (4)', '1) list the tests; 2) treat; 3) review', 'three groups: (1) relapsing MS (2) other', 'the 6-in-1 vaccine', 'a 12-lead ECG', 'loss of vision in 1 or both eyes', 'the Mental Health Act 1983', 'the Sharp Instruments Regulations 2013', '1 twin is lying sideways']) if (figures(t).length) throw new Error(`"${t}" was read as a figure: ${JSON.stringify(figures(t))}`);
  for (const [t, v, k] of [['no response by day 3', '3 day', 'time window'], ['from week 6 of pregnancy', '6 week', 'time window'], ['days 2 to 3', '2-3 day', 'time window'], ['a cohort of 40 (aged 5)', '40', null], ['in 2 days 3 patients', '2 day', 'time window']]) { const f = figures(t); if (!f.length || vals(t)[0] !== v || (k && kindOf(f[0], t) !== k)) throw new Error(`"${t}" read as ${JSON.stringify(f)} (${f[0] && kindOf(f[0], t)}), wanted ${v} ${k}`); }
  // figures spelled out (31 Dec 2026): these passed with no second source looked for
  for (const [t, v] of [['Sixty per cent of women', '60 %'], ['over a two-week period', '2 week'], ['twenty-five years later', '25 year'], ['five-year survival', '5 year'], ['seventy to eighty per cent', '70-80 %'], ['thirteen weeks', '13 week'], ['the two-week wait', ''], ['a two-week referral', ''], ['six-to-twenty-four hours', '24 hour,6-24 hour'], ['one hundred and twenty mg', '120 mg'], ['two hundred and fifty per cent', '250 %'], ['a four-hour wait before the next dose', '4 hour'], ['three five-day courses', '5 day'], ['thirty two-hour sessions', '2 hour'], ['five and a half per cent', '5.5 %'], ['half per cent', '0.5 %'], ['between sixty and seventy per cent', '60 %,70 %'], ['SIXTY PER CENT', '60 %'], ['a two\u2011week course', '2 week'], ['five-mg dose', '5 mg'], ['two or more', ''], ['one-to-one conduction', '']]) { const got = figures(t).map(f => `${f.value} ${f.unit}`).join(); if (got !== v) throw new Error(`"${t}" is read as "${got}", not "${v}"`); }
  console.log(`Numbers check works: ${want.length} figure cases, ${dirs.length} numbers.csv files current`);
})().catch(e => { console.error(e.message); process.exit(1); });
