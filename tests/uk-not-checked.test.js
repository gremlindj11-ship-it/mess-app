// "UK practice not checked yet" (Sofia, 29 Dec 2026): a live line that says what to do and rests on a source that is not
// the UK's is shown only behind a tap, with every question, card and Ask statement that rests on it held back, until it
// has a UK source or Sofia's own "yes, still current". tools/uk-check.mjs decides which rows; the builders write "uk": 0.
// This test holds the rule on made-up rows and then on the data the site serves. No browser, no network.
const { readFileSync, existsSync, readdirSync } = require('node:fs'), { join } = require('node:path');
(async () => {
  const root = join(__dirname, '..'), open = join(root, 'content', 'open'), errs = [];
  const { ukUnchecked, ukItems, repeatsRow, HIDE_STEPS, isYes } = await import('../tools/uk-check.mjs'), { storiesOf } = await import('../tools/help-lines.mjs'), { objs } = await import('../tools/rights.mjs');
  // 1. The rule itself, on made-up rows.
  const R = (step, jurisdiction, at) => ({ step, jurisdiction, source_id: 's', source_at: at || 'b1' }), none = { listed: [], answers: [] };
  const got = (rows, lists) => [...ukUnchecked('x', rows, lists || none)].join(',');
  if (got([R('management', 'unknown'), R('management', 'UK'), R('management', 'GB'), R('mechanism', 'unknown'), R('cautions', 'US'), R('prevention', 'global')]) !== '2,4,6,7') errs.push('the rule on steps and countries is wrong: ' + got([R('management', 'unknown'), R('management', 'UK'), R('management', 'GB'), R('mechanism', 'unknown'), R('cautions', 'US'), R('prevention', 'global')]));
  for (const s of ['management', 'cautions', 'monitoring', 'indications', 'interactions', 'prevention']) if (!HIDE_STEPS.has(s)) errs.push(`step "${s}" is no longer hidden when its source is not the UK's`);
  if (got([R('investigations', 'unknown', 'b7')], { listed: [{ folder: 'x', source_id: 's', source_at: 'b7' }], answers: [] }) !== '2') errs.push('a listed line under another step was not marked');
  if (got([R('management', 'UK', 'b7'), R('management', 'UK', 'b8')], { listed: [{ folder: 'x', source_id: 's', source_at: 'b7' }], answers: [] }) !== '2') errs.push('a line the list names must wait even when its source is a UK one (a UK society paper that may be out of date)');
  if (got([R('investigations', 'unknown', 'b7')], { listed: [{ folder: 'y', source_id: 's', source_at: 'b7' }], answers: [] }) !== '') errs.push('a line listed for another topic was marked');
  if (got([R('management', 'unknown', 'b7')], { listed: [], answers: [{ folder: 'x', source_id: 's', source_at: 'b7', answer: 'Yes (Sofia, 29 Dec)' }] }) !== '') errs.push('Sofia\'s yes did not take the mark off');
  for (const a of ['', 'No', 'Not yet', 'no, not as written', 'yesterday I looked']) if (isYes(a)) errs.push(`"${a}" was read as a yes`);
  if (!isYes('Yes') || !isYes(' yes, still current (Sofia, 29 Dec, card)')) errs.push('a plain yes was not read as one');
  { const two = [{ ...R('management', 'unknown', 'b7'), subject: 'Drug A', relation: 'is', object: 'given first.' }, { ...R('management', 'unknown', 'b7'), subject: 'Drug B', relation: 'is', object: 'given second.' }];
    if (got(two, { listed: [], answers: [{ folder: 'x', source_id: 's', source_at: 'b7', line: 'Drug A is given first.', answer: 'Yes' }] }) !== '3') errs.push('a yes for one line took the mark off another line at the same quote address'); }
  if (got([R('management', 'unknown', 'b7')], { listed: [], answers: [{ folder: 'x', source_id: 's', source_at: 'b7', answer: 'No' }] }) !== '2') errs.push('a "no" took the mark off');
  if ([...ukItems('x', { listed: [{ folder: 'x', source_id: 'item', source_at: 'q-1' }, { folder: 'y', source_id: 'item', source_at: 'q-2' }] })].join() !== 'q-1') errs.push('a question named by id was not picked up');
  if (!repeatsRow('Give drug A first in severe disease', 'In severe disease, give drug A first, then drug B if it fails') || repeatsRow('The heart has four chambers and two sides', 'In severe disease, give drug A first')) errs.push('the repeat check is wrong');
  // 2. The data the site serves: nothing resting on a waiting row is in the open.
  const S = storiesOf(root), I = new Function(readFileSync(join(root, 'app/assets/items.js'), 'utf8') + ';return ITEMS')(), EV = new Function(readFileSync(join(root, 'app/assets/evidence.js'), 'utf8') + ';return EVIDENCE')();
  const sentence = (o) => [o.subject, o.relation, o.object].join(' ').replace(/\s+;/g, ';').replace(/\s+/g, ' ').trim().replace(/[.;]\s*$/, ''), untag = (s) => String(s || '').replace(/\s*\[[^\]]+\]\s*$/, ''), norm = (s) => String(s || '').replace(/\s+/g, ' ').trim().replace(/[.;]\s*$/, '');
  const listed = objs(readFileSync(join(open, 'uk-not-checked.csv'), 'utf8')); let marked = 0, topics = 0;
  // UK society lines from the November 2022 crisis paper wait by name until Sofia says it is current (rules thread, 29 Dec 2026).
  for (const [f, ns] of [['aortic-dissection', [21, 22, 24]], ['hypertension', [49, 84, 89, 90]]]) { const w = ukUnchecked(join(open, f), objs(readFileSync(join(open, f, 'statements.csv'), 'utf8'))); for (const n of ns) if (!w.has(n)) errs.push(`${f} row ${n} is from the UK society's 2022 paper and no longer waits: it needs Sofia's yes in still-current.csv first`); }
  for (const f of readdirSync(open)) { const sj = join(open, f, 'story.json'), cf = join(open, f, 'statements.csv'); if (!existsSync(sj) || !existsSync(cf)) continue;
    const name = JSON.parse(readFileSync(sj, 'utf8')).topic, s = S[name], rows = objs(readFileSync(cf, 'utf8'));
    for (const l of listed.filter(l => l.folder === f && l.source_id !== 'item')) if (!rows.some(r => r.source_id === l.source_id && r.source_at === l.source_at)) errs.push(`${f}: no statement rests on ${l.source_id} ${l.source_at} any more, so update content/open/uk-not-checked.csv`);
    if (!s) continue; topics++;
    const ukx = ukUnchecked(join(open, f), rows), wait = new Set([...ukx].map(n => norm(sentence(rows[n - 2])))), isWait = (t) => wait.has(norm(untag(t)));
    const openOf = (p) => typeof p === 'string' ? [p] : p && p.uk === 0 ? [] : [p.full || p.t];
    for (const [k, st] of (s.steps || []).entries()) { for (const p of [...(st.pts || []), ...(st.more || [])]) { if (p && p.uk === 0) marked++;
        if (p && typeof p === 'object' && p.r && ukx.has(Number(p.r)) && p.uk !== 0) errs.push(`${f} step ${k + 1}: the point on row ${p.r} waits for its UK check and is not marked`);
        if (p && typeof p === 'object' && p.learn && p.learn.uk !== 0) for (const a of p.learn.at || []) if (a.n === name && ukx.has(Number(a.row))) errs.push(`${f} step ${k + 1}: a reason or hook from waiting row ${a.row} is in the open`); for (const t of openOf(p)) if (isWait(t)) errs.push(`${f} step ${k + 1}: a line waiting for its UK check shows in the open: "${String(t).slice(0, 80)}"`); } }
    const free = [s.idea_uk === 0 ? '' : s.idea, ...(s.remember || []).filter(x => typeof x === 'string'), ...(s.steps || []).map(st => st.bridge_uk === 0 ? '' : st.bridge), ...(s.predict && s.predict.uk !== 0 ? [s.predict.opts[s.predict.a], s.predict.why] : []), ...[s.explain, s.explain2].filter(e => e && e.uk !== 0).flatMap(e => [...e.check, e.full]),
      ...(s.steps || []).flatMap(st => [...(st.table && st.table.uk !== 0 ? [st.table.rule, ...st.table.rows.flat()] : []), ...(st.flow && st.flow.uk !== 0 ? st.flow.steps.flatMap(x => x.t ? [x.t] : [x.ask, ...x.paths.flatMap(p => [p.if, p.then])]) : [])])].filter(Boolean);
    const shown = new Set((s.steps || []).flatMap(st => st.rows || []).concat((s.predict || {}).rows || [], (s.explain || {}).rows || [], (s.explain2 || {}).rows || []).map(Number));
    for (const n of ukx) if (shown.has(n)) for (const t of free) if (repeatsRow(untag(t), sentence(rows[n - 2]))) errs.push(`${f}: row ${n} waits for its UK check, but its words show in the open: "${String(t).slice(0, 80)}"`);
    for (const k of ['predict', 'explain', 'explain2']) if (s[k] && s[k].uk !== 0 && (s[k].rows || []).some(n => ukx.has(Number(n)))) errs.push(`${f}: the ${k} box rests on a waiting row and is not marked`);
    const it = I[name] || { questions: [], cards: [] }, named = ukItems(join(open, f));
    for (const x of [...it.questions, ...it.cards]) { const rs = [...(x.rows || []), ...(x.options || []).flatMap(o => o.rows || [])].map(Number); if ((rs.some(n => ukx.has(n)) || named.has(x.id)) && x.uk !== 0) errs.push(`${f}: ${x.id} rests on a line waiting for its UK check and is not held back`); }
    for (const e of EV[name] || []) if (wait.has(norm(e.text)) && e.uk !== 0) errs.push(`${f}: an Ask statement waiting for its UK check is not marked: "${String(e.text).slice(0, 70)}"`); }
  if (topics < 60) errs.push(`only ${topics} live topics were read`);
  if (!marked) errs.push('no live point carries the mark, though over 200 lines wait');
  console.log(`${topics} live topics, ${marked} points marked`); console.log('ERRS', errs.slice(0, 30)); process.exit(errs.length ? 1 : 0);
})();
