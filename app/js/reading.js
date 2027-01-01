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

// ---------- saying a line (RULES.md "Read aloud" V1 to V7, 30 Dec 2026)
// What is said can differ from what is shown: 999 is "nine nine nine", IV is letters, a step's number is "Step 1". The shown line stays the recording's
// name (rdKey) and tests/voice renders this one. tests/read-aloud-says.test.js holds it, and fails on a short form that is in neither list.
const RD_UNIT = { mg: 'milligrams', mcg: 'micrograms', 'µg': 'micrograms', 'μg': 'micrograms', g: 'grams', kg: 'kilograms', ng: 'nanograms', mL: 'millilitres', ml: 'millilitres', L: 'litres', mmol: 'millimoles', 'µmol': 'micromoles', 'μmol': 'micromoles', umol: 'micromoles', nmol: 'nanomoles', pmol: 'picomoles', mol: 'moles', IU: 'international units', units: 'units', unit: 'units' };
const RD_PER = { kg: 'kilogram', g: 'gram', L: 'litre', dL: 'decilitre', mL: 'millilitre', ml: 'millilitre', mol: 'mole', mmol: 'millimole', min: 'minute', hour: 'hour', hr: 'hour', h: 'hour', day: 'day', week: 'week', dose: 'dose' };
const RD_UP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
// Said letter by letter. Hyphens, because "A K I" with spaces is heard as "a K I".
const RD_LETTERS = 'AAA ABG ABPI ACS ACTH ADA AF AKI ALP ALT AS AST ATP BBB BMI BNP BP BPPV CBT CCP CG CHD CKD CO COPD CPPE CPR CRP CS CSF CT CTPA CVD DKA DNA DOAC DPP DVLA DVT ECG EEG EF ENT ESR FBC FSH FVC GAD GCS GFR GI GLP GLS GMC GP GTN HDL HIV HLA HMG HPV HRT IBS IBD IC ICS ICU IE IHC ITU IUD IUS IV JVP LA LBBB LDL LFT LH LTRA LV LVF MCV MHRA MI MMR MPE MR MRC MRI MS NG NHS NIV NPC NRT NSCLC NT OCD OCP OSFED PA PAD PCI PCOS PCR PCSK PE PID PMOS PPI PR PSA PTSD QRS RA RBBB RNA RSV RV SGLT SLE SSRI ST STI SVT TB TIA TSH TV UK UTI VLDL VTE WHO MMRV'.split(' ');
// Said as a word, with the spelling that makes the voice say it.
const RD_WORDS = { hCG: 'H-C-G', ACE: 'Ace', AIDS: 'AIDS', AIR: 'Air', ARDS: 'ARDS', ARFID: 'ARFID', CAT: 'Cat', CoA: 'Co-A', COX: 'Cox', CURB: 'Curb', DeBakey: 'DeBakey', DMARD: 'DMARD', FAST: 'Fast', FeverPAIN: 'Fever-Pain', FEV: 'Fev', GOLD: 'Gold', II: 'two', LABA: 'Labba', LAMA: 'Lamma', MART: 'Mart', NEWS: 'News', NICE: 'Nice', NSAID: 'NSAID', NSTEMI: 'NSTEMI', ORBIT: 'Orbit', PEWS: 'Pews', SABA: 'Sabba', SANJO: 'SANJO', SPECT: 'SPECT', STEMI: 'STEMI', TURP: 'TURP' };
const RD_SHORT = new RegExp('(^|[^A-Za-z]|pro|\\be)(' + [...RD_LETTERS, ...Object.keys(RD_WORDS)].sort((a, b) => b.length - a.length).join('|') + ')(s?)(?=\\d|(?![A-Za-z]))', 'g');
const RD_TELL = [[/\[\.\.\.\]|_{3,}/g, ' blank '],
  [/(^|[^\d])\.(?=\d)/g, '$10.'], [/(\d)\s?[–-]\s?(?=\d)/g, '$1 to '], [/\b(\d{2,3})\/(\d{2,3})(?=\s*mmHg|\b(?!\/))/g, '$1 over $2'],
  [/\s*°C(?![A-Za-z])/g, ' degrees'], [/\bkg\/m(2|²)/g, 'kilograms per metre squared'], [/\bg\/L\b/g, 'grams per litre'],
  [/\s?[×x]\s?10\s?(?:\^\s?)?(\d{1,2}|[⁰¹²³⁴-⁹]+)(?=\s?\/|\b|[^\d])/g, (m, n) => ' times ten to the ' + [...n].map(c => RD_UP.includes(c) ? RD_UP.indexOf(c) : c).join('')], [/\b10([⁰¹²³⁴-⁹]+)/g, (m, n) => 'ten to the ' + [...n].map(c => RD_UP.indexOf(c)).join('')],
  [/(^|[^A-Za-z])(mcg|mg|µg|μg|ng|kg|g|mL|ml|L|mmol|[µμu]mol|nmol|pmol|mol|IU|units?)\/(kg|dL|mL|ml|L|mmol|mol|min|hour|hr|h|day|week|dose|g)(?![A-Za-z])/g, (m, a, u, x) => a + (/\d$/.test(a) ? ' ' : '') + RD_UNIT[u] + ' per ' + RD_PER[x]],
  [/\/(min|L|kg|day|hour|hr|h|week|dose)(?![A-Za-z])/g, (m, x) => ' per ' + RD_PER[x]], [/\bmcg\b|(^|[^A-Za-z])[µμ]g\b/g, '$1micrograms'], [/(\d)\s?mg\b/g, '$1 milligrams'], [/(\d)\s?kg\b/g, '$1 kilograms'], [/(\d)\s?m[Ll]\b/g, '$1 millilitres'], [/(\d)\s?g\b/g, '$1 grams'], [/(\d)\s?mmol\b/g, '$1 millimoles'],
  [/\s*(?:≥|>=)\s*/g, ' at least '], [/\s*(?:≤|<=)\s*/g, ' at most '], [/\s*>\s*(?=\d)/g, ' more than '], [/\s*<\s*(?=\d)/g, ' less than '], [/\s*×\s*/g, ' times '], [/(^|[\s(])−\s?(?=\d)/g, '$1minus '], [/(\d)\s?\+(?!\d)/g, '$1 plus'],
  [/(^|[^\d.,])(999|111)(?![\d.]\d|\d)/g, (m, a, n) => a + { 9: 'nine nine nine', 1: 'one one one' }[n[0]]], [/₂/g, '2'], [/₃/g, '3'], [/\bpH\b/g, 'P-H'],
  [RD_SHORT, (m, a, w, z) => (/^(pro|e)$/.test(a) ? a + ' ' : a) + (RD_WORDS[w] ? RD_WORDS[w] + z : w.split('').join('-') + (z ? "'s" : ''))]];
const rdSay = (t, step) => rdClean(RD_TELL.reduce((s, [re, w]) => s.replace(re, w), String(t || '').replace(step ? /^\s*(\d+)\s*/ : /^$/, 'Step $1. '))).replace(/\(\s+/g, '(').replace(/([.!?])\s*\.\s/g, '$1 ').replace(/\s+(?=[.,;])/g, '');
const rdqSay = (t) => rdSay(t);
// One line a sentence, all marked on the paragraph they came from: long lines get cut off by some phones' voices.
function rdqLines(root) {
  const out = [], els = [...root.querySelectorAll('[data-rdl]')], a = els.findIndex(e => /^The answer is/.test(e.dataset.rdl)); if (a > 0) els.unshift(...els.splice(a, 1)); /* first, wherever the page puts it */ els.forEach(el => { const c = el.cloneNode(true); c.querySelectorAll('button, .rdignore').forEach(x => x.remove()); const pre = el.dataset.rdl, t = (el.dataset.rdsay || c.textContent).replace(/\s+/g, ' ').trim(); if (!t) return;
    ((pre ? pre + ' ' : '') + t).replace(/([a-z\d)%]{2}[.?!])\s+(?=[A-Z])/g, '$1\n').split('\n').forEach(s => { const w = rdqSay(s); if (w) out.push({ el, t: w }); }); });
  return out;
}
aaPaint();
