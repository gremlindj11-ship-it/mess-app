// Rule J (content rules, 29 Dec 2026): no softer help line without its 999 line. A story or draft that sends "a serious side
// effect" to NHS 111 or a GP must also show a line that sends the worst version (a swollen throat, trouble breathing) to 999.
// On 28 Dec the losartan, indapamide and atorvastatin drafts showed "Another serious side effect: call NHS 111" alone, because a
// checker had disputed their 999 line and the draft build hid it. No browser, no network.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.join(__dirname, '..'), errs = [];
const load = (f, name) => { const p = path.join(root, f); if (!fs.existsSync(p)) return {}; const c = {}; vm.runInNewContext(fs.readFileSync(p, 'utf8') + `;this.X = ${name}`, c); return c.X || {}; };
(async () => {
  const { pairLost: pair } = await import('../tools/help-lines.mjs');

  for (const [kind, all] of [['live story', load('app/assets/stories.js', 'STORIES')], ['draft', load('app/assets/drafts.js', 'DRAFTS')]])
    for (const [topic, s] of Object.entries(all)) { const soft = pair(s); if (soft) errs.push(`${kind} "${topic}" shows "${soft}" with no 999 line on the page`); }
  // the check itself: a page with only the softer line fails, and the pair passes
  if (!pair({ steps: [{ pts: [{ t: 'Another serious side effect: call NHS 111.' }] }] })) errs.push('the check missed a 111 line with no 999 line');
  if (pair({ steps: [{ pts: [{ t: 'Another serious side effect: call NHS 111.' }, { t: 'A swollen throat: call 999.' }] }] })) errs.push('the check failed a page that has both lines');
  console.log('ERRS', errs); process.exit(errs.length ? 1 : 0);
})();
