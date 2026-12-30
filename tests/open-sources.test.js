// Content from open sources: saving a source, setting aside what a model may not read, copying quotes by address,
// and checking every quote word for word. No network. Run by tests/run.mjs, or: node tests/open-sources.test.js
const { spawnSync } = require('node:child_process');
const { mkdtempSync, cpSync, readFileSync, writeFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

(async () => {
  const root = process.cwd(), errs = [], ok = (name, cond, got) => { if (!cond) errs.push(name + (got !== undefined ? ': ' + JSON.stringify(got).slice(0, 220) : '')); };
  const F = await import('file://' + join(root, 'tools', 'fetch-open.mjs'));

  // A journal the register refuses by name (Cureus, 24 Dec 2026) is never saved, whatever licence the article states.
  { const R = await import('file://' + join(root, 'tools', 'rights.mjs')), art = (j, doi) => `<article><front><journal-title>${j}</journal-title><article-id pub-id-type="doi">${doi}</article-id><article-title>T</article-title><license xlink:href="https://creativecommons.org/licenses/by/4.0/"><license-p>Creative Commons Attribution 4.0 International License</license-p></license></front><body><sec><title>A</title><p>One sentence here.</p></sec></body></article>`;
    const t = mkdtempSync(join(tmpdir(), 'mess-journal-')); try {
      for (const [j, doi, refused] of [['Cureus', '10.7759/cureus.1', true], ['Cureus Journal of Medical Science', '10.1/x', true], ['', '10.7759/cureus.2', true], ['BMC Medicine', '10.1186/x', false]]) {
        const f = join(t, 'a.xml'); writeFileSync(f, art(j, doi)); let e = ''; try { await F.fetchOpen('PMC1', { from: f }); } catch (x) { e = x.message; }
        ok(`journal ${j || doi}`, refused ? /register refuses \(Cureus/.test(e) : !e, e); }
    } finally { rmSync(t, { recursive: true, force: true }); }
    const left = new Set(JSON.parse(readFileSync(join(root, 'tools', 'cureus-left.json'), 'utf8')).ids), dir = join(root, 'content', 'open-sources');
    const extra = require('node:fs').readdirSync(dir).filter(f => f.endsWith('.json')).filter(f => { const d = JSON.parse(readFileSync(join(dir, f), 'utf8')); return R.journalRefused(d) && !left.has(f.slice(0, -5)); });
    ok('no new paper from a refused journal', !extra.length, extra); }

  // Sentences: short forms don't split; lettered footnotes under a figure do.
  const s = F.sentences('Use a cuff, e.g. a large one. Then rest. See Fig. 2 for details. Done (yes). 3 readings follow.');
  ok('sentences', s.length === 5 && s[0] === 'Use a cuff, e.g. a large one.' && s[2] === 'See Fig. 2 for details.', s);
  const n = F.number([{ text: 'Fig. 1 A pathway. a Consider lifestyle first. b Check for postural hypotension.', kind: 'caption' }, { text: 'BIHS recommends treatment. NICE recommends something else in NG136. The BNF lists doses. Signs of GOLD standard care are nice.', kind: 'p' }, { text: F.SET_ASIDE_ART, kind: 'aside' }]);
  ok('footnotes split', n.blocks[0].s.length === 3 && n.blocks[0].s[1] === 'Consider lifestyle first.', n.blocks[0].s);
  ok('restricted sentences set aside', n.blocks[1].s.join('|') === ['BIHS recommends treatment.', F.SET_ASIDE, F.SET_ASIDE, 'Signs of GOLD standard care are nice.'].join('|') && n.set_aside === 3 && n.kept === 5, [n.blocks[1].s, n.set_aside, n.kept]);
  for (const t of ['NICE says so', 'see NG136', 'SIGN 158', 'the British National Formulary', 'BTS guideline', 'GOLD 2026 report', 'the 2023 GOLD recommends', 'GOLD suggests', 'CKS topic', 'the guidelines (www.sign.ac.uk > sign-157-delirium)', 'see nice.org.uk']) ok('restricted: ' + t, F.RESTRICTED.test(t));
  // 29 Dec 2026 (Sofia's decision card): an open article's own-words sentence about NICE's advice is kept, and only that.
  { const B = [{ text: 'NICE recommends a calcium channel blocker for people aged 55 and over. NICE and the BNF agree on this. NICE states that \u201cclinicians should offer a calcium channel blocker first\u201d. See nice.org.uk for NICE advice. Amlodipine is one.' }, { text: 'NICE recommends drug A.', kind: 'caption' }, { text: 'NICE recommends drug B.', path: 'NICE guidance' }];
    const off = F.number(B), on = F.number(B, { guidance: true });
    ok('without the option nothing about NICE is kept', off.blocks.every(b => !b.g) && off.blocks[0].s.filter(x => x === F.SET_ASIDE).length === 4, off.blocks[0].s);
    ok('own-words NICE sentence kept and marked', on.blocks[0].s[0].startsWith('NICE recommends a calcium') && JSON.stringify(on.blocks[0].g) === '[1]' && on.uk_guidance === 1, [on.blocks[0].s, on.blocks[0].g, on.uk_guidance]);
    ok('another body, a quotation and a web address are still set aside', on.blocks[0].s.slice(1, 4).every(x => x === F.SET_ASIDE), on.blocks[0].s);
    ok('captions and text under a restricted heading are still set aside', on.blocks[1].s[0] === F.SET_ASIDE && on.blocks[2].s[0] === F.SET_ASIDE && !on.blocks[1].g && !on.blocks[2].g, [on.blocks[1], on.blocks[2]]);
    for (const t of ['NICE states: \u201cOffer amlodipine first.', 'NICE says \u201cclinicians shouldn\u2019t offer it first\u201d.', "NICE says 'offer a statin' to adults.", 'NICE says "offer a statin".', 'NICE says \u00aboffer a statin\u00bb.', 'NICE and GOLD both recommend triple therapy.', 'GOLD and NICE recommend triple therapy.', 'NICE and the British Thoracic society recommend it.', 'See www.NICE.org.uk for details.', 'NICE recommends:', 'NICE-accredited guidance from the BSH recommends X.', 'NICE and the British National formulary agree.'])
      ok('still set aside: ' + t, !F.ownWords(t) && F.number([{ text: t }], { guidance: true }).blocks[0].s[0] === F.SET_ASIDE);
    { const C = require('./own-words.cjs'); for (const t of ['NICE recommends amlodipine first.', 'NICE recommends the following:', 'NICE and the British Thoracic Society agree on this step.', 'See nice.org.uk for what NICE recommends in adults.', 'NICE recommends \u201eoffering\u201c a calcium channel blocker.', 'NICE recommends checking the patient\u2019s blood pressure.', 'The BNFC and NICE give the same advice for children.', 'NICE NG136 recommends a calcium channel blocker first.', 'A plain sentence about blood pressure.', 'The gold report and NICE differ on this.']) ok('the public-copy scan and the saver agree on: ' + t, C.ownWords(t) === F.ownWords(t)); }
    ok('an apostrophe inside a word is not a quotation', F.ownWords('NICE recommends checking the patient\u2019s blood pressure in both arms.') && F.ownWords("NICE doesn't recommend routine aspirin."));
    { const jb = F.jatsBlocks('<body><sec><title>Treatment</title><p>NICE recommends drug A first.</p><disp-quote><p>NICE recommends drug B first.</p></disp-quote><boxed-text><p>NICE recommends drug C first.</p></boxed-text><list><list-item><p>NICE recommends drug D first.</p></list-item></list></sec></body>'), nb = F.number(jb, { guidance: true });
      ok('block quotes, boxes and list items are never kept', nb.blocks.length === 4 && JSON.stringify(nb.blocks[0].g) === '[1]' && nb.blocks.slice(1).every(b => b.s[0] === F.SET_ASIDE && !b.g && !('inset' in b)), nb.blocks); }
    const doc = { register: 'open-access-article', blocks: on.blocks }, q = on.blocks[0].s[0], P = F.guidanceProblem;
    ok('a statement on it must say UK guidance', /must say "UK guidance"/.test(P(doc, 'b1.s1', q, 'A calcium channel blocker is recommended for people aged 55 and over.')));
    ok('a statement that says UK guidance passes', P(doc, 'b1.s1', q, 'UK guidance recommends a calcium channel blocker for people aged 55 and over.') === '' && P(doc, 'b1.s1', q, 'UK guidance (NICE) recommends a calcium channel blocker for people aged 55 and over.') === '');
    ok('naming another restricted body in the statement fails', /may not read/.test(P(doc, 'b1.s1', q, 'UK guidance and the BNF recommend a calcium channel blocker.')));
    ok('a NICE sentence that was not kept on purpose fails', /may not read/.test(P({ register: 'open-access-article', blocks: [{ at: 'b1', kind: 'p', s: [q] }] }, 'b1.s1', q, 'UK guidance recommends a calcium channel blocker.')));
    ok('only open-access articles', /may not read/.test(P({ ...doc, register: 'wikipedia' }, 'b1.s1', q, 'UK guidance recommends a calcium channel blocker.')));
    ok('a statement naming NICE on a quote that does not fails', /may not read/.test(P(doc, 'b1.s5', 'Amlodipine is one.', 'UK guidance from NICE says amlodipine is one.')));
    ok('nothing restricted, nothing to say', P(doc, 'b1.s5', 'Amlodipine is one.', 'Amlodipine is one of them.') === ''); }
  for (const t of ['a nice result', 'signs of disease', 'the gold standard', 'a SIGN of improvement', 'ESC/ESH guidelines', 'the MHRA']) ok('not restricted: ' + t, !F.RESTRICTED.test(t));

  // An article's own licence decides. Anything non-commercial or no-derivatives is not open.
  const lic = (t) => F.jatsLicence(`<license>${t}</license>`).id;
  ok('CC BY by words', lic('<license-p>This article is licensed under a Creative Commons Attribution 4.0 International License, which permits use.</license-p>') === 'CC-BY-4.0');
  ok('a data waiver is not the licence', lic('<license-p>This article is licensed under a Creative Commons Attribution 4.0 International License. The Creative Commons Public Domain Dedication waiver (http://creativecommons.org/publicdomain/zero/1.0/) applies to the data made available in this article.</license-p>') === 'CC-BY-4.0');
  ok('CC0 by link alone', lic('<ali:license_ref>https://creativecommons.org/publicdomain/zero/1.0/</ali:license_ref>') === 'CC0-1.0');
  ok('CC BY by link', lic('<ali:license_ref>https://creativecommons.org/licenses/by/4.0/</ali:license_ref>') === 'CC-BY-4.0');
  ok('NC by link', lic('<ali:license_ref>https://creativecommons.org/licenses/by-nc-nd/4.0/</ali:license_ref>') === 'CC-BY-NC-ND-4.0');
  ok('NC by words', /NC/.test(lic('<license-p>Creative Commons Attribution-NonCommercial 4.0 International License</license-p>')), lic('<license-p>Creative Commons Attribution-NonCommercial 4.0 International License</license-p>'));
  ok('no licence', lic('<license-p>All rights reserved.</license-p>') === '');

  // An article: references, declarations and citation marks go; a figure credited to someone else is set aside whole.
  const xml = `<article><front><abstract><p>Short summary.</p></abstract></front><body><sec><title>Intro</title><p>Blood pressure matters <xref ref-type="bibr" rid="r1">1</xref>. It is common.</p><sec><title>Detail</title><p>Second level.</p></sec></sec><sec><title>Tables</title><table-wrap><label>Table 1</label><caption><p>Our own table.</p></caption><table><tr><th>A</th><th>B</th></tr><tr><td>1</td><td>2</td></tr></table></table-wrap><fig><label>Fig. 1</label><caption><p>Algorithm reproduced with permission from someone else.</p></caption></fig></sec><sec><title>References</title><p>1. A paper.</p></sec><sec><title>Competing interests</title><p>None.</p></sec></body></article>`;
  const under = F.number([{ path: 'Management > BTS guidelines (2010)', text: 'Observe small ones. Drain large ones.' }]);
  if (under.kept || /Observe|Drain/.test(JSON.stringify(under)) || F.RESTRICTED.test(JSON.stringify(under))) errs.push('text under a heading that names restricted guidance was kept: ' + JSON.stringify(under));
  // authors: Cureus files put the journal's editors in the first <contrib-group> (22 Dec 2026: 27 papers were credited to them)
  const who = (x) => F.jatsAuthors(`<article-meta>${x}</article-meta>`).join(', '), ed = '<contrib-group><contrib contrib-type="editor"><name><surname>Editor</surname><given-names>Ed</given-names></name></contrib></contrib-group>', au = '<contrib-group><contrib contrib-type="author"><name><surname>Writer</surname><given-names>Ann B</given-names></name></contrib></contrib-group>';
  if (who(ed + au) !== 'Writer AB') errs.push('a paper is credited to its editors: ' + who(ed + au));
  if (who(au + ed.replace(' contrib-type="editor"', '')) !== 'Writer AB') errs.push('an editor with no type of their own is taken for an author');
  if (who('<contrib-group><contrib contrib-type="author"><collab>The Made-up Group<contrib-group><contrib contrib-type="author"><name><surname>Member</surname><given-names>A</given-names></name></contrib></contrib-group></collab></contrib></contrib-group>') !== 'The Made-up Group') errs.push('a paper written by a group has no author');
  const jb = F.jatsBlocks(xml), text = jb.map(b => b.text).join(' || ');
  ok('article blocks', /Short summary\./.test(text) && /Blood pressure matters\. It is common\./.test(text) && !/A paper|None\./.test(text) && jb.some(b => b.path === 'Intro > Detail') && jb.some(b => b.kind === 'row' && b.text === '1 | 2'), jb);
  ok('article body with an id', F.jatsBlocks(xml.replace('<body>', '<body id="b1">')).length === jb.length, 'a <body id> article must save more than its abstract');
  ok('credited figure set aside', jb.some(b => b.kind === 'aside' && b.text === F.SET_ASIDE_ART) && !/Algorithm/.test(text), text);
  const hb = F.htmlBlocks('<main><h1>High blood pressure</h1><nav><li>skip</li></nav><h2>Symptoms</h2><p>Usually none.</p><ul><li>headaches</li></ul><script>x()</script></main>');
  ok('html blocks', hb.length === 2 && hb[1].path === 'High blood pressure > Symptoms' && hb[1].kind === 'li' && hb[1].text === 'headaches', hb);

  // Wikipedia: one fixed version with its history link; footnote marks, tables and the sections after the article go; a sentence
  // marked [citation needed] or naming restricted guidance is set aside; any licence but CC BY-SA 4.0 is refused.
  const wq = (url) => ({ rightsinfo: { url, text: 'Creative Commons Attribution-ShareAlike 4.0' }, pages: [{ revisions: [{ revid: 123, timestamp: '2026-11-30T10:00:00Z' }] }] });
  const whtml = '<table class="infobox"><tr><th>Specialty</th><td>Cardiology</td></tr></table><p><b>Pericarditis</b> is inflammation of the pericardium.<sup id="cite_ref-1" class="reference"><a href="#cite_note-1">[1]</a></sup> About 5% of chest pain is this.<sup class="noprint Inline-Template Template-Fact">[<i>citation needed</i>]</sup> It is treated with NSAIDs. NICE recommends colchicine.</p><ul><li>lead list</li></ul><h2>Contents</h2><ul><li>1 Signs and symptoms</li></ul><blockquote><p>Words of someone else.</p></blockquote><div class="mw-heading mw-heading2"><h2 id="Signs">Signs and symptoms</h2></div><p>Pain eases on sitting forward.</p><ul><li>fever</li></ul><h2>References</h2><ol class="references"><li>Ref one. 2020.</li></ol><h2>External links</h2><ul><li>a link</li></ul>';
  const wd = F.wikiDoc({ parse: { title: 'Pericarditis', revid: 123, text: whtml }, query: wq('https://creativecommons.org/licenses/by-sa/4.0/deed.en'), register: { id: 'wikipedia' }, api: 'x' });
  ok('wikipedia version pinned', wd.id === 'wikipedia-pericarditis' && wd.url === 'https://en.wikipedia.org/w/index.php?title=Pericarditis&oldid=123' && /action=history/.test(wd.history) && wd.updated === '2026-11-30' && wd.licence === 'CC-BY-SA-4.0' && wd.credit.includes(wd.url) && wd.credit.includes(wd.history) && /CC BY-SA 4\.0/.test(wd.credit), wd);
  ok('wikipedia text', wd.blocks.length === 3 && wd.blocks[0].s.join('|') === ['Pericarditis is inflammation of the pericardium.', F.SET_ASIDE_UNSOURCED, 'It is treated with NSAIDs.', F.SET_ASIDE].join('|') && wd.blocks[1].path === 'Pericarditis > Signs and symptoms' && wd.blocks[2].s[0] === 'fever', wd.blocks);
  for (const [name, f] of [['another licence', () => F.wikiDoc({ parse: { title: 'P', revid: 123, text: 'x' }, query: wq('https://creativecommons.org/licenses/by-nc-sa/4.0/'), register: { id: 'wikipedia' } })], ['no version date', () => F.wikiDoc({ parse: { title: 'P', revid: 5, text: 'x' }, query: wq('https://creativecommons.org/licenses/by-sa/4.0/'), register: { id: 'wikipedia' } })]]) { let said = ''; try { f(); } catch (e) { said = e.message; } ok('wikipedia refused: ' + name, /^not saved/.test(said), said); }
  { let said = ''; try { await F.fetchOpen('https://en.wikipedia.org/w/index.php?title=X&oldid=abc'); } catch (e) { said = e.message; } ok('wikipedia address', /not a Wikipedia article address/.test(said), said); }

  // An MHRA Public Assessment Report: only the lay summary is kept; the scientific discussion and the company's product information never are.
  const par = ['Public Assessment Report', 'National Procedure', 'Gliclazide Noumed 80mg Tablets', '(gliclazide)', 'PL 44041/0022', '', 'PAR Gliclazide Noumed 80mg Tablets PL 44041/0022', '1', '\f', 'LAY SUMMARY', 'Gliclazide Noumed 80mg Tablets', '', 'This is a summary of the Public Assessment Report (PAR) for Gliclazide Noumed 80mg Tablets.', 'It explains how the product was assessed.', '', 'What are Gliclazide Tablets and what are they used for?', 'This medicine is used in adults with', 'diabetes.', 'How do Gliclazide Tablets work?', 'This medicine contains the active substance gliclazide which is one of a group of medicines called sulfonylureas.', 'PAR Gliclazide Noumed 80mg Tablets PL 44041/0022', '2', '\f', 'What are the possible side effects from', 'Gliclazide Tablets?', 'The most common are:', '• low blood sugar', '• stomach pain', '', 'This summary was last updated in December 2016.', '', 'TABLE OF CONTENTS', 'I Introduction', 'PAR Gliclazide Noumed 80mg Tablets PL 44041/0022', 'The company says take 80mg daily.', 'Summary of Product Characteristics', 'Each tablet contains 80 mg.'].join('\n');
  const pd = F.parDoc(par), ptext = pd.blocks.map(b => b.path + ' :: ' + b.text).join(' || ');
  ok('PAR lay summary', pd.product === 'Gliclazide Tablets' && pd.pl === 'PL 44041/0022' && pd.updated === '2016-12' && /Lay summary > How do Gliclazide Tablets work\? :: This medicine contains the active substance gliclazide which is one of a group of medicines called sulfonylureas\./.test(ptext) && /What are the possible side effects from Gliclazide Tablets\? :: The most common are:/.test(ptext) && pd.blocks.some(b => b.kind === 'li' && b.text === 'low blood sugar') && /used in adults with diabetes\./.test(ptext), ptext);
  ok('PAR drops the rest', !/80mg daily|Each tablet|PAR Gliclazide Noumed/.test(ptext), ptext);
  for (const [name, t] of [['not a report', 'Summary of Product Characteristics\nLAY SUMMARY\nWhat is it?\nText.'], ['no lay summary', 'Public Assessment Report\nSCIENTIFIC DISCUSSION\nText.'], ['only a contents line', 'Public Assessment Report\nLay Summary\nTable of Contents\nI Introduction\nWhat is it?']]) { let said = ''; try { F.parDoc(t); } catch (e) { said = e.message; } ok('PAR refused: ' + name, /^not saved/.test(said), said); }
  { let said = ''; try { await F.fetchOpen('https://mhraproducts4853.blob.core.windows.net/docs/59208d4d7e16ccc5bf705d1c1553b8d38501a526'); } catch (e) { said = e.message; } ok('PAR needs a name', /--id mhra-par-/.test(said), said); }

  // A law: one block a subsection, its paragraphs kept with it; notes and repealed text go; what is not in force yet says so.
  const lawXml = '<Legislation><ukm:Metadata><dc:title>Test Capacity Act 2005</dc:title><dct:valid>2026-01-02</dct:valid><ukm:UnappliedEffects><ukm:UnappliedEffect Id="a"/></ukm:UnappliedEffects></ukm:Metadata><Primary><Body><Part RestrictExtent="E+W"><Number>Part 1</Number><Title>People who lack capacity</Title><P1group><Title>The principles</Title><P1 id="section-1"><Pnumber>1</Pnumber><P1para><P2><Pnumber>1</Pnumber><P2para><Text>These principles apply if a person<CommentaryRef Ref="c1"/>—</Text><P3><Pnumber>a</Pnumber><P3para><Text>is 16 or over, <Emphasis>and</Emphasis></Text></P3para></P3><P3><Pnumber>b</Pnumber><P3para><Text>is present &amp; well.</Text></P3para></P3></P2para></P2><P2><Pnumber>2</Pnumber><P2para><Text>. . . . . .</Text></P2para></P2></P1para></P1></P1group><P1group Status="Prospective"><Title>Later</Title><P1><Pnumber>2</Pnumber><P1para><Text>A later rule.</Text></P1para></P1></P1group><P1group Status="Repealed"><Title>Old</Title><P1><Pnumber>3</Pnumber><P1para><Text>An old rule.</Text></P1para></P1></P1group><P1group><Title>Change to another Act</Title><P1><Pnumber>4</Pnumber><P1para><Text>After section 2 insert—</Text><BlockAmendment><P1group><Title>New heading</Title><P1><Pnumber>2A</Pnumber><P1para><Text>New words.</Text></P1para></P1></P1group></BlockAmendment></P1para></P1></P1group></Part></Body></Primary><Commentaries><Commentary><Para><Text>A note.</Text></Para></Commentary></Commentaries></Legislation>';
  const lw = F.lawDoc(lawXml, { register: { id: 'legislation-gov-uk', licence: 'OGL-UK-3.0' }, url: 'https://www.legislation.gov.uk/ukpga/2005/9/section/1', api: 'x' }), lt = lw.blocks.map(b => b.path + ' :: ' + b.s.join(' '));
  ok('law subsection', lt[0] === 'Part 1: People who lack capacity > The principles > Section 1 :: (1) These principles apply if a person— (a) is 16 or over, and (b) is present & well.', lt[0]);
  ok('law not in force yet', lt[1] === 'Not in force yet > Part 1: People who lack capacity > Later > Section 2 :: A later rule.', lt[1]);
  ok('law amending another', lt.length === 3 && /^Part 1: [^>]+ > Change to another Act > Section 4 :: After section 2 insert— “ ?New heading \(2A\) New words\. ?”$/.test(lt[2]), lt.slice(2));
  ok('law facts', lw.id === 'law-ukpga-2005-9-section-1' && lw.title === 'Test Capacity Act 2005, section 1' && lw.outstanding_changes === 1 && lw.updated === '2026-01-02' && lw.extent[0] === 'E+W', lw);
  for (const [u, re] of [['https://www.legislation.gov.uk/ukdsi/2014/9780111117613/regulation/20', /is a draft/], ['https://www.legislation.gov.uk/search?title=x', /not the address of an Act/], ['https://assets.publishing.service.gov.uk/media/1/a.pdf', /--id govuk-/]]) { let said = ''; try { await F.fetchOpen(u); } catch (e) { said = e.message; } ok('refused: ' + u, re.test(said), said); }

  // A GOV.UK PDF: its own licence words decide; only text sure to be whole is kept.
  const pdf = (t, o) => F.govPdfDoc(t + '\n\n© Crown copyright 2020. You may re-use this under the terms of the Open Government Licence v3.0.\n', o), kept = (t) => F.number(pdf(t).blocks).blocks.flatMap(b => b.s.filter(x => !/^\[/.test(x)).map(x => b.path + ' :: ' + x));
  const gt = kept('Code of Practice\n\nChapter 2\n\n2.1 Everyone has the right to make\ntheir own decisions.\n2.2 A second rule applies:\n\n• first point\n• second point that\nruns on\n\n12\n');
  ok('GOV.UK PDF', gt[0] === 'Chapter 2 :: 2.1 Everyone has the right to make their own decisions.' && gt[1] === 'Chapter 2 :: 2.2 A second rule applies:' && gt[2] === 'Chapter 2 :: first point' && /Open Government Licence/.test(pdf('A').evidence), gt);
  for (const [name, t, bad] of [
    ['a credited table', 'Doses\n\nGive the drug slowly over an hour.\n\nSource: reproduced with permission from the College.', /slowly/],
    ['a credited heading', 'Table 2: Reproduced from Royal College guidance\n\nGive the drug slowly.', /slowly/],
    ['a subheading under NICE', 'NICE recommendations\n\nPeople over 60\n\nOffer a second drug if the first fails to work.', /second drug/],
    ['a sentence cut by a page break', 'Consent\n\nThe patient must not\n\fbe given the drug without consent.\n\nThis line is whole.', /given the drug|must not/],
    ['a cut sentence with a blank line before the break', 'The doctor must check carefully, and must\nnot in any case\n\n\fCode of Practice\nbe given the drug.\n', /given|carefully/],
    ['a header inside a cut sentence', 'The doctor must always check, and must not\nin any case\n\fCode of Practice\nbe given the drug.\n', /given|always/]]) { const k = kept(t).join(' | '); ok('GOV.UK PDF sets aside ' + name, !bad.test(k), k); }
  ok('GOV.UK PDF keeps the whole line after a cut one', /This line is whole/.test(kept('Consent\n\nThe patient must not\n\fbe given the drug without consent.\n\nThis line is whole.').join()));
  { const k = kept('Consent\n\nAsk first. Then write it down. The patient must\nalways, in every case,\n\fCode of Practice\nbe told why. Record the answer.\n\nA last line.').join(' | '); ok('GOV.UK PDF keeps the whole sentences around a break', /Ask first\. \| .*Then write it down\. \| .*Record the answer\. \| .*A last line\./.test(k) && !/told why|must/.test(k), k); }
  { const k = kept('Do not give the drug unless there is\ntreatment.\n\nA. treatment.\n\nIt lasts\n28\ndays.\n\nUse\ntreatment.\n\nUse\ntreatment.\n\nUse\ntreatment.').join(' | '); ok('GOV.UK PDF drops no word from the middle of a page', /unless there is treatment\./.test(k) && /It lasts 28 days\./.test(k), k); }
  for (const [name, t] of [['shared', '© Crown copyright and Royal College of Things'], ['word order', '© 2020 Copyright Royal College'], ['copyright then name', '© Copyright Royal College of Things 2020'], ['no sign', 'Copyright Royal College of Things 2020']]) { let said = ''; try { pdf('Text.\n\n' + t); } catch (e) { said = e.message; } ok('GOV.UK PDF refused, owner ' + name, /^not saved/.test(said), said); }
  { let said = ''; try { pdf('© 2019-2020 Crown copyright\n\nText here.'); } catch (e) { said = e.message; } ok('a Crown copyright with two years is fine', !said, said); }
  const law = (x) => F.lawBlocks('<Legislation><Primary><Body>' + x + '</Body></Primary></Legislation>', 'Regulation');
  { const m = law('<P1><Pnumber>5</Pnumber><P1para><P2><Pnumber>1</Pnumber><P2para><Text>Either</Text><P3><Pnumber>a</Pnumber><P3para><Text>a doctor</Text></P3para></P3><P3 Status="Prospective"><Pnumber>b</Pnumber><P3para><Text>a pharmacist, 10<Superscript>9</Superscript>/L.</Text></P3para></P3></P2para></P2></P1para></P1>');
    ok('law in force in part', m.length === 1 && m[0].path === 'Not in force yet, in part > Regulation 5' && /10⁹\/L/.test(m[0].text), m); }
  for (const u of ['https://www.legislation.gov.uk/ukpga/2005/9/section/1/enacted', 'https://www.legislation.gov.uk/ukpga/2005/9/section/1/2007-10-01']) { let said = ''; try { await F.fetchOpen(u); } catch (e) { said = e.message; } ok('old law refused', /old version/.test(said), said); }
  ok('GOV.UK PDF number on its own line', F.govPdfDoc('7.16\n\nThe of\ufb01ce decides.\n\nCrown copyright').blocks.some(b => b.text === '7.16 The office decides.'));
  ok('Green Book named in the register', /rights register names/.test(F.govPdfDoc('Chapter 2\n\nConsent is needed.', { greenBook: true }).evidence));
  for (const [name, t] of [['another owner', '© Crown copyright. Tables © Royal College of Things 2020.'], ['another licence', 'Crown copyright. Non-Commercial Government Licence.'], ['no owner', 'Just words.'], ['apply first', 'Crown copyright 2015. Applications for reproduction should be made in writing to The National Archives.']]) { let said = ''; try { F.govPdfDoc(t); } catch (e) { said = e.message; } ok('GOV.UK PDF refused: ' + name, /^not saved/.test(said), said); }

  // Quotes are fetched by address.
  const doc = { blocks: [{ at: 'b1', path: 'Top > Indications to screen', s: ['One.', 'Two.', 'Three.'] }, { at: 'b2', path: 'Top > NICE guidance', s: ['Four.'] }] };
  ok('quoteAt', F.quoteAt(doc, 'b1.s2') === 'Two.' && F.quoteAt(doc, 'b1.s2-s3') === 'Two. Three.' && F.quoteAt(doc, 'b1') === 'One. Two. Three.' && F.quoteAt(doc, 'b1.s1+b2') === 'One. Four.' && F.quoteAt(doc, 'b1.h+b1.s1') === 'Indications to screen One.', [F.quoteAt(doc, 'b1.h+b1.s1')]);
  ok('quoteAt refuses', F.quoteAt(doc, 'b1.s4') === null && F.quoteAt(doc, 'b9') === null && F.quoteAt(doc, 'b2.h') === null && F.quoteAt(doc, 'b1.s1+b9') === null);

  // A page that lands on another owner's site, or carries another charity's text, is not NHS text (the first aid pages, 22 Dec 2026).
  { const lands = (a, b) => { try { F.sameOwner(a, b); return ''; } catch (e) { return e.message; } }, N = 'https://www.nhs.uk/conditions/first-aid/cpr/';
    ok('a redirect to another owner is refused', /different owner/.test(lands(N, 'https://www.sja.org.uk/first-aid-advice/cpr/')));
    ok('a redirect on the same site is fine', lands(N, 'https://www.nhs.uk/tests-and-treatments/first-aid/cpr/') === '' && lands(N, 'https://nhs.uk/x') === '' && lands(N, '') === '');
    ok('another charity speaking is caught', F.otherOwner(['CPR', "At St John Ambulance, we're always looking for caring people."]) && F.otherOwner(['a donation of any size can help us']));
    ok('a link to that charity is fine', !F.otherOwner(['Find out how to do CPR on the St John Ambulance website.']));
    const { readdirSync, readFileSync: rd } = require('node:fs'), dir = join(root, 'content', 'open-sources');
    const bad = readdirSync(dir).filter(f => /^nhs-/.test(f)).filter(f => F.otherOwner(JSON.parse(rd(join(dir, f), 'utf8')).blocks.flatMap(b => b.s)));
    // Two were saved before this rule. Nothing resting on them may show until the fact has an open source; then they go.
    const left = ['nhs-cpr.json', 'nhs-first-aid.json'];
    ok('no other saved NHS page carries it', bad.every(f => left.includes(f)), bad);
    const { heldRows } = await import('file://' + join(root, 'tools', 'audit-holds.mjs'));
    ok('rows on those two are held', heldRows('cardiac-arrest').length >= 7 && heldRows('shock').includes(2)); }

  // The fetcher asks the rights register before anything else.
  for (const u of ['https://www.nice.org.uk/guidance/ng136', 'https://geekymedics.com/hypertension/', 'https://example.org/x']) { let said = ''; try { await F.fetchOpen(u); } catch (e) { said = e.message; } ok('fetch refused: ' + u, /rights register/.test(said), said); }

  // The statements in the repo pass, and a changed quote, a restricted name or a claimed status is caught.
  const run = (dir) => { const r = spawnSync(process.execPath, [join(root, 'tools', 'check-open.mjs'), dir], { cwd: root, encoding: 'utf8' }); return { code: r.status, out: (r.stdout || '') + (r.stderr || '') }; };
  // Every topic's quotes still stand, and no statement is its quote copied out (24 Dec 2026: 68 rewordings had become copies).
  { const { readdirSync, existsSync } = require('node:fs'), { execFile } = require('node:child_process'), dirs = readdirSync(join(root, 'content', 'open')).filter(f => existsSync(join(root, 'content', 'open', f, 'statements.csv')));
    const one = (d) => new Promise(done => execFile(process.execPath, [join(root, 'tools', 'check-open.mjs'), 'content/open/' + d], { cwd: root }, (e, out, err) => { if (e) errs.push(`${d}: ${(String(out) + err).split('\n').filter(l => /row \d+|✗/.test(l)).slice(0, 3).join(' ').slice(0, 300)}`); done(); }));
    await Promise.all([0, 1, 2, 3].map(async () => { while (dirs.length) await one(dirs.pop()); })); }
  const real = join(root, 'content', 'open', 'hypertension'), r0 = run(real);
  ok('repo statements pass', r0.code === 0 && /word for word/.test(r0.out), r0.out.slice(-300));
  const tmp = mkdtempSync(join(tmpdir(), 'mess-open-'));
  try {
    const breakIt = (name, change, say) => { const d = join(tmp, name); cpSync(real, d, { recursive: true }); const f = join(d, 'statements.csv'); writeFileSync(f, change(readFileSync(f, 'utf8'))); const r = run(d); ok(name, r.code !== 0 && say.test(r.out), r.out.slice(-260)); };
    // A topic name with an apostrophe or a hyphen is read whole, and checklist numbers split by ";" count like ",".
    { const d = join(tmp, 'parkinsons-disease'); cpSync(join(root, 'content', 'open', 'parkinsons-disease'), d, { recursive: true });
      spawnSync(process.execPath, [join(root, 'tools', 'check-open.mjs'), d, '--fill'], { cwd: root, encoding: 'utf8' });
      const t = readFileSync(join(d, 'statements.csv'), 'utf8').split('\n')[1]; ok('topic name with an apostrophe', t.startsWith('"Parkinson\'s disease",'), t.slice(0, 60)); }
    { const d = join(tmp, 'tuberculosis'); cpSync(join(root, 'content', 'open', 'tuberculosis'), d, { recursive: true }); run(d);
      const md = readFileSync(join(d, 'coverage.md'), 'utf8'); ok('checklist numbers split by ;', /\| 18 \| Often missed \| Extrapulmonary presentation \| (written, not agreed|agreed) \|/.test(md), md.split('\n').find(l => /^\| 18 /.test(l))); }
    breakIt('changed quote', t => t.replace('140/90 or higher when checked', '150/95 or higher when checked'), /not, word for word/);
    breakIt('claimed status', t => t.replace('"draft"', '"checked by a doctor"'), /status must be draft/);
    breakIt('restricted name in a statement', t => t.replace('"High blood pressure","is usually considered', '"High blood pressure (NICE NG136)","is usually considered'), /may not read/);
    breakIt('wrong address', t => t.replace('"b42+b43+b44"', '"b41"'), /not, word for word/);
  } finally { rmSync(tmp, { recursive: true, force: true }); }

  console.log('ERRS', errs);
  if (errs.length) process.exit(1);
})();
