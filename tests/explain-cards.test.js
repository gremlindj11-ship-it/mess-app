// "Explain it" cards students can see (rules F1, F5, F6 and F7 in the content rules, 30 Dec 2026). Sofia, on the old COPD card:
// "doesnt explain v well ... feels like 2 flashcards worth". One card asks one why or how, in 2 to 4 steps, with no bare jargon.
const fs = require('fs'), path = require('path'), vm = require('vm');
const errs = [], twoAsks = (q) => /[,?] (and )?(what|how|when|who|which|is|should)\b.*\?|, and (what|how|why|when|who|which)\b/i.test(q) || (q.match(/\?/g) || []).length > 1;
const why = (q) => /\b(why|how)\b/i.test(q);
// Terms a finalist may not know: each needs a few plain words beside it on the card.
const TERMS = { 'V/Q': /match|ventilat/i, 'Haldane': /carries less|carry less/i, 'Th1': /T cells? (that|which)|type of T cell/i, 'T2-STIR': /swelling|oedema/i, 'hyperinflation': /trapped/i, 'Mirizzi': /press/i, 'acidaemia': /acidic/i };
function faults(name, key, e) {
  const out = [], all = [...e.check, e.full || ''].join(' '), F = (m) => out.push(`${name} (${key}): ${m}: "${e.q}"`);
  if (twoAsks(e.q)) F('asks two things, so make it two cards'); if (!why(e.q)) F('does not ask why or how');
  if (e.check.length < 2 || e.check.length > 4) F(`has ${e.check.length} steps, not 2 to 4`);
  for (const [t, ok] of Object.entries(TERMS)) if (all.includes(t) && !ok.test(all)) F(`"${t}" is not explained`);
  return out;
}
// Waiting for a rewrite when this test came in. Take a name out when its card is fixed; never add one.
const KNOWN = [];
// the test itself: a card with each fault is caught, a good one is not
const bad = [{ q: 'Why does the kettle boil, and what do you do with the water?', check: ['a', 'b'] }, { q: 'What are the tests for lupus?', check: ['a', 'b'] }, { q: 'Why does it happen?', check: ['a'] }, { q: 'Why does carbon dioxide rise?', check: ['V/Q gets worse', 'So it rises'] }];
bad.forEach((e, i) => { if (!faults('made up', 'explain', e).length) errs.push(`made-up bad card ${i + 1} was let through`); });
if (faults('made up', 'explain', { q: "Why isn't one raised reading enough?", check: ['It varies', 'So check again'] }).length) errs.push('a good card was called bad');
const c = {}; vm.createContext(c); const S = vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'app/assets/stories.js'), 'utf8') + ';STORIES', c);
let n = 0; for (const [name, s] of Object.entries(S)) for (const key of ['explain', 'explain2']) if (s[key]) { n++; if (!KNOWN.includes(name)) errs.push(...faults(name, key, s[key])); }
if (n < 20) errs.push(`only ${n} explain cards found: is the test reading the right file?`);
console.log(`explain cards: ${n} checked`, 'ERRS', errs); process.exit(errs.length ? 1 : 0);
