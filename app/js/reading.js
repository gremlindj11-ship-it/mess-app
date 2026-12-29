// Mess · reading.js · Easier reading: text size, spacing and letters (the Aa button), and what read aloud says on a question or card.
// Loaded by readLoad() in readaloud.js, with js/reading.css: when a question, card or paper opens, or straight away if a student has set something.
// db.read = { z: 0-2 size, s: 0-2 spacing, f: '' or 'od' }. It applies to stories, questions, cards and exam papers, not to menus or buttons.
// Why spacing sits above letters: Marinus 2016 (doi 10.1002/dys.1527) found a dyslexia font's gain came from its spacing, and a 2026
// meta-analysis (strathprints.strath.ac.uk/97732) found no average gain from the fonts themselves. Some people still like them.
const AA = {
  z: ['Size', [['A', 'Normal size'], ['A', 'Bigger'], ['A', 'Biggest']]],
  s: ['Spacing', [['Normal', 'Normal spacing'], ['Wide', 'Wide spacing'], ['Wider', 'Wider spacing']]]
};
function aaPaint() {
  const r = aaSet(), h = document.documentElement;
  for (const [k, v] of [['rz', r.z], ['rs', r.s], ['rf', r.f]]) { if (v) h.dataset[k] = v; else delete h.dataset[k]; }
}
function aaDraw() {
  const r = aaSet(), seg = (k, v, on, t, label) => `<button class="aaopt ${on ? 'on' : ''}" data-a="aaset" data-v="${k}:${v}" aria-pressed="${!!on}" aria-label="${label}">${t}</button>`, any = r.z || r.s || r.f;
  return `<div class="mbox ibox" role="dialog" aria-modal="true" aria-labelledby="aah"><div class="ihead"><h2 id="aah">Easier reading</h2><button class="ib" data-a="aashut" aria-label="Close">×</button></div>
<p class="rdable aatry">It’s 2am. Revision’s usually a mess. This one’s free.</p>
${Object.entries(AA).map(([k, [name, opts]]) => `<h3>${name}</h3><div class="aarow aa${k}" role="group" aria-label="${name}">${opts.map(([t, l], i) => seg(k, i, r[k] === i, t, l)).join('')}</div>`).join('')}
<h3>Letters</h3><div class="aarow" role="group" aria-label="Letters">${seg('f', '', !r.f, 'Normal', 'Normal letters')}${seg('f', 'od', r.f, '<span class="aaod">OpenDyslexic</span>', 'OpenDyslexic letters')}</div>
<p class="s m aanote">Used in stories, questions, cards and papers. Studies don’t show dyslexia letters help most people, but some like them.</p>
<div class="row"><button class="btn pri" data-a="aashut">Done</button>${any ? '<button class="btn" data-a="aareset">Back to normal</button>' : ''}</div></div>`;
}
let AA_FROM = null;
function aaShow() {
  let b = document.getElementById('aabox'); if (!b) { AA_FROM = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.a : null; b = document.createElement('div'); b.id = 'aabox'; b.className = 'overlay'; document.body.appendChild(b); b.addEventListener('click', (e) => { if (e.target === b) aaShut(); }); }
  const f = document.activeElement, at = b.contains(f) && f.dataset ? f.dataset.v : null; b.innerHTML = aaDraw();
  const to = (at !== null && at !== undefined && [...b.querySelectorAll('[data-v]')].find(x => x.dataset.v === at)) || b.querySelector('.ihead .ib'); to.focus({ preventScroll: true });
}
function aaShut() { const b = document.getElementById('aabox'); if (!b) return; b.remove(); const t = AA_FROM && [...document.querySelectorAll(`[data-a="${AA_FROM}"]`)].pop(); if (t) t.focus({ preventScroll: true }); }
Object.assign(act, {
  aaset: (v) => { const i = v.indexOf(':'), k = v.slice(0, i), x = v.slice(i + 1), r = aaSet(); if (k === 'f') r.f = x === 'od' ? 'od' : ''; else if (k in AA) r[k] = +x; db.read = r; save(); aaPaint(); aaShow(); },
  aareset: () => { delete db.read; save(); aaPaint(); aaShow(); },
  aashut: () => aaShut()
});
document.addEventListener('keydown', (e) => {
  const b = document.getElementById('aabox'); if (!b) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); aaShut(); return; }
  if (e.key !== 'Tab') return; const l = [...b.querySelectorAll('button')], f = document.activeElement, i = l.indexOf(f);
  if (e.shiftKey ? i <= 0 : i === l.length - 1 || i < 0) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); }
}, true);

// ---------- saying a question
// Units and signs as people say them. Only for questions and cards: changing RD_SAY itself would unhook every story's recording (its lines are found by their words).
const RDQ_SAY = [[/\[\.\.\.\]|_{3,}/g, ' blank '], [/(\d)\s?[–-]\s?(?=\d)/g, '$1 to '], [/\b(\d{2,3})\/(\d{2,3})(?=\s*mmHg|\b(?!\/))/g, '$1 over $2'],
  [/\s*°C\b/g, ' degrees'], [/\bkg\/m(2|²)/g, 'kilograms per metre squared'], [/\bmmol\/mol\b/g, 'millimoles per mole'], [/\bmmol\/L\b/gi, 'millimoles per litre'], [/(µ|μ|u|micro)mol\/L\b/gi, 'micromoles per litre'], [/\bmg\/L\b/gi, 'milligrams per litre'], [/\bg\/L\b/gi, 'grams per litre'], [/(×|x)\s?10(9|⁹)\/L\b/gi, 'times ten to the nine per litre'], [/\/min\b/g, ' per minute'], [/\/L\b/g, ' per litre'], [/\/(day|hour|week)\b/g, ' per $1'],
  [/\bmcg\b|\b[µμ]g\b/g, 'micrograms'], [/(\d)\s?mg\b/g, '$1 milligrams'], [/(\d)\s?kg\b/g, '$1 kilograms'], [/(\d)\s?mL\b/g, '$1 millilitres'], [/\s?≥\s?/g, ' at least '], [/\s?≤\s?/g, ' at most '], [/\s>\s?(?=\d)/g, ' more than '], [/\s<\s?(?=\d)/g, ' less than '], [/(\d)\s?\+(?!\d)/g, '$1 plus'], [/\b(999|111)\b/g, (m) => m.split('').join(' ')], [/₂/g, '2'], [/₃/g, '3']];
const rdqSay = (t) => rdClean(RDQ_SAY.reduce((s, [re, w]) => s.replace(re, w), String(t || '')));
// One line a sentence, all marked on the paragraph they came from: long lines get cut off by some phones' voices.
function rdqLines(root) {
  const out = [], els = [...root.querySelectorAll('[data-rdl]')], a = els.findIndex(e => /^The answer is/.test(e.dataset.rdl)); if (a > 0) els.unshift(...els.splice(a, 1)); /* first, wherever the page puts it */ els.forEach(el => { const c = el.cloneNode(true); c.querySelectorAll('button, .rdignore').forEach(x => x.remove()); const pre = el.dataset.rdl, t = (el.dataset.rdsay || c.textContent).replace(/\s+/g, ' ').trim(); if (!t) return;
    ((pre ? pre + ' ' : '') + t).replace(/([a-z\d)%]{2}[.?!])\s+(?=[A-Z])/g, '$1\n').split('\n').forEach(s => { const w = rdqSay(s); if (w) out.push({ el, t: w }); }); });
  return out;
}
aaPaint();
