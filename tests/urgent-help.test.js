// Content rules, 29 Dec 2026: every live story has an urgent-help line (999, A&E, NHS 111, an urgent GP visit, or plain
// "emergency"/"urgent" words), or a written reason why it has none. tests/help-lines.test.js only stops a story LOSING one.
// content/open/no-urgent-help.csv names the live stories that had none on 29 Dec 2026 (25, found by a word search of the lines a reader sees; "why" is
// filled in once each has been read). The list can only shrink: a new story must come with its line or its reason, and a
// story that gains a line leaves the list. Drafts are not covered yet. No browser, no network.
const { readFileSync } = require('node:fs'), { join } = require('node:path');
(async () => {
  const { storiesOf, HELP, shownText } = await import('../tools/help-lines.mjs'), { objs } = await import('../tools/rights.mjs'), errs = [];
  const root = join(__dirname, '..'), list = objs(readFileSync(join(root, 'content/open/no-urgent-help.csv'), 'utf8')), FLOOR = 28; // 1 Jan 2027, on purpose: genital herpes and hidradenitis suppurativa, whose NHS pages have no urgent advice, each with its reason. 29 Dec 2026, on purpose: aortic stenosis, whose only urgent wording waits behind the "UK practice not checked yet" tap, with its reason
  // the stories that had no urgent-help line when this test went in; only these may sit on the list with no reason yet
  const FIRST = new Set(["Anxiety", "Aortic dissection", "Atrial flutter", "COPD", "Chronic kidney disease", "Cushing's syndrome", "Diabetes type 2", "Eating disorders", "Endometriosis", "Gestational diabetes", "Gonorrhoea", "HIV", "Hyperlipidaemia", "Iron deficiency anaemia", "Multiple sclerosis", "Parkinson's disease", "Pericarditis", "Peripheral arterial disease", "Pleural effusion", "Polycystic ovary syndrome", "Respiratory failure", "Rheumatoid arthritis", "Sarcoidosis", "Schizophrenia", "Systemic lupus erythematosus"]);
  // only words a reader is shown (idea, steps, closing lines), and "non-urgent" is not urgent
  const URGENT = new RegExp(HELP.source + '|emergency|urgent', 'i'), has = (s) => URGENT.test(shownText(s).join('\n').replace(/non-urgent(ly)?|not urgent/gi, ' '));
  const check = (stories, list, first) => { const e = [], named = new Map(list.map(r => [r.topic, r]));
    for (const [t, s] of Object.entries(stories)) { const r = named.get(t);
      if (!has(s) && !r) e.push(`"${t}" has no urgent-help line: add one, or add the story to content/open/no-urgent-help.csv with a written reason`);
      if (!has(s) && r && !first.has(t) && String(r.why || '').trim().length < 12) e.push(`"${t}" was added to no-urgent-help.csv without a reason`);
      if (has(s) && r) e.push(`"${t}" now has an urgent-help line: take it off content/open/no-urgent-help.csv`); }
    for (const r of list) if (!stories[r.topic]) e.push(`no-urgent-help.csv names "${r.topic}", which is not a live story`);
    return e; };
  errs.push(...check(storiesOf(root), list, FIRST));
  if (list.length > FLOOR) errs.push(`no-urgent-help.csv grew to ${list.length}: it can only shrink from ${FLOOR}, unless each new line has a reason and this number is raised on purpose`);
  // the check itself, on made-up stories
  const A = { steps: [{ pts: [{ t: 'Chest pain at rest: call 999.' }] }] }, B = { steps: [{ pts: [{ t: 'It is common.' }] }] };
  if (check({ A, B }, [], new Set()).length !== 1) errs.push('the check missed a story with no urgent-help line');
  if (check({ A, B }, [{ topic: 'B', why: '' }], new Set(['B'])).length) errs.push('the check failed a story on the first list');
  if (check({ A, B }, [{ topic: 'B', why: '' }], new Set()).length !== 1) errs.push('a later addition with no reason passed');
  if (check({ A, B }, [{ topic: 'B', why: 'A screening topic with no emergency.' }], new Set()).length) errs.push('a later addition with a reason failed');
  if (!has({ steps: [{ pts: [{ t: 'Call 999.' }] }] }) || has({ gaps: [{ t: 'When to call 999' }], steps: [{ pts: [{ t: 'See a GP (non-urgent).' }] }] })) errs.push('has() reads the wrong words');
  if (check({ A }, [{ topic: 'A', why: '' }], new Set(['A'])).length !== 1) errs.push('a stale line on the list passed');
  console.log('ERRS', errs); process.exit(errs.length ? 1 : 0);
})();
