// Mess · grounding.js · Mess's open-source points for a topic, ranked for a question, and the checks on an AI answer that cites them.
// Loaded after the bundled topics, notes and generated evidence, before the AI and UI modules.

const GROUNDING_LIMIT = 8;
const evidenceSlug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const GROUNDING_ABBR = {
  niv: 'non invasive ventilation', ltot: 'long term oxygen therapy',
  ics: 'inhaled corticosteroid', laba: 'long acting beta agonist',
  lama: 'long acting muscarinic antagonist', fev1: 'fev1 spirometry',
  fvc: 'fvc spirometry', spo2: 'oxygen saturation', sao2: 'oxygen saturation',
  pco2: 'carbon dioxide hypercapnia', co2: 'carbon dioxide hypercapnia',
  abg: 'arterial blood gas', vbg: 'venous blood gas', cxr: 'chest radiograph',
  ecg: 'electrocardiogram', abx: 'antibiotics', mx: 'management',
  ix: 'investigations', tx: 'treatment', sx: 'symptoms', a1at: 'alpha 1 antitrypsin'
};
const GROUNDING_STEPS = new Map([
  ['diagnosis', ['risk factors', 'clinical features', 'investigations', 'differential']],
  ['presentation', ['clinical features']],
  ['symptoms', ['clinical features']],
  ['investigations', ['investigations']],
  ['test', ['investigations']],
  ['treatment', ['management', 'indications', 'monitoring']],
  ['management', ['management', 'indications', 'monitoring']],
  ['complications', ['complications', 'consequences']],
  ['side effects', ['side effects', 'complications']],
  ['cautions', ['cautions', 'interactions']],
  ['interactions', ['interactions', 'cautions']],
  ['risk', ['risk factors']],
  ['pathophysiology', ['pathophysiology', 'mechanism']],
  ['mechanism', ['pathophysiology', 'mechanism']]
]);
const groundingWords = (text) => String(text || '').toLowerCase()
  .replace(/[\u2010-\u2015]/g, '-')
  .split(/[^a-z0-9.%-]+/)
  .filter(x => x.length > 1)
  .flatMap(x => GROUNDING_ABBR[x] ? GROUNDING_ABBR[x].split(' ') : [x])
  .filter(x => x.length > 2);
const groundingStep = (query) => {
  const q = String(query || '').toLowerCase();
  for (const [name, steps] of GROUNDING_STEPS) if (q.includes(name)) return steps;
  return [];
};
function noteEvidence(n) {
  const note = NOTES[n];
  if (!note || !Array.isArray(note.s)) return { topic: n, source: '', claims: [], kind: 'notes' };
  const claims = [];
  note.s.forEach((points, section) => (Array.isArray(points) ? points : []).forEach((text, point) => {
    const value = String(text).trim();
    if (value) claims.push({ id: 'note-' + evidenceSlug(n) + '-' + section + '-' + point, step: '', text: value });
  }));
  return { topic: n, source: String(note.src || 'Mess topic notes'), claims, kind: 'notes' };
}
// The checked facts (assets/evidence.js) are 256 KB, so they are fetched when a topic or its chat first needs them, not before Mess opens
// (28 Dec 2026). The service worker keeps a copy, so this works offline too. A failed fetch is tried again the next time.
const evReady = () => typeof EVIDENCE === 'object' && !!EVIDENCE;
let EV_LOAD = null;
const evLoad = () => evReady() ? Promise.resolve() : EV_LOAD = EV_LOAD || loadScript('assets/evidence.js', evReady).then(() => { ukFacts(); evDrawn(); }, (e) => { EV_LOAD = null; throw e; });
const evSoon = () => { if (!evReady()) evLoad().catch(() => { }); };
// A topic already on screen is filled in where it stands: a whole redraw could move what is being read.
function evDrawn() {
  const n = ui.topic, bar = document.getElementById('mhas'), say = document.getElementById('tchatsay'); if (!n || ui.page !== 'Topics') return;
  if (bar) { const open = bar.open; bar.outerHTML = messHasBar(n); const b = document.getElementById('mhas'); if (b) b.open = open; }
  if (say) say.textContent = topicChatSay(n);
  const gap = document.getElementById('ankixgaps'); if (gap) gap.innerHTML = ankixGapHTML(n);
}
function claimEvidence(n) {
  evSoon();
  const all = typeof EVIDENCE === 'object' && EVIDENCE ? EVIDENCE[n] : null, claims = Array.isArray(all) ? all.filter(x => !ukNo(x)) : null;
  return Array.isArray(claims) && claims.length
    ? { topic: n, source: '', claims: claims.map(x => ({ ...x })), kind: 'claims' }
    : null;
}
function topicEvidence(n) {
  return claimEvidence(n) || noteEvidence(n);
}
function rankedEvidence(n, query) {
  const e = topicEvidence(n), words = groundingWords(query), counts = {};
  words.forEach(w => { counts[w] = (counts[w] || 0) + 1; });
  const steps = groundingStep(query), docs = e.claims.map((x, i) => ({
    x, i, words: groundingWords([x.text, x.population, x.numbers, x.step].join(' ')), step: String(x.step || '').toLowerCase()
  }));
  const avg = docs.reduce((sum, d) => sum + d.words.length, 0) / (docs.length || 1);
  return docs.map(d => {
    const frequencies = {};
    d.words.forEach(w => { frequencies[w] = (frequencies[w] || 0) + 1; });
    const matched = Object.keys(counts).filter(w => frequencies[w]);
    const score = matched.reduce((sum, w) => {
      const df = docs.filter(other => other.words.includes(w)).length;
      const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
      const tf = frequencies[w];
      return sum + counts[w] * idf * ((tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * d.words.length / avg)));
    }, 0);
    const stepBonus = steps.length ? (steps.includes(d.step) ? 2 : -1.5) : 0;
    return { x: d.x, i: d.i, score: score + stepBonus };
  }).sort((a, b) => b.score - a.score || a.i - b.i).map(x => x.x);
}
const groundingNumbers = (text) => String(text || '').replace(/(?<![A-Za-z])(?:FEV|PaO|PCO|PO|SaO|SpO|CO|HbA)[- ]?\d/gi, ' ').match(/\d+(?:[.,]\d+)?/g) || [];

// ---------- Ask: a step-by-step answer in the buddy's chat (ask-ai-brief.md, job B). The prompts are the tested wording.
// Only open-source rows go to a model here: EVIDENCE rows (claimEvidence, never the draft notes) and, on a story page,
// the open step's points (pageBundle, which fails closed on anything frozen).
const ASK_YEARS = { '1st year': 'first-year', '2nd year': 'second-year', '3rd year': 'third-year', '4th year': 'fourth-year', 'final year': 'final-year' };
const askYear = () => { const y = typeof db === 'object' && db && db.profile ? String(db.profile.year || '').toLowerCase() : ''; return ASK_YEARS[y] || 'UK medical'; };
const ASK_SYSTEM = (year) => `You are a patient tutor inside Mess, a free UK study app for medical students. This is for learning only, never advice about a real patient.

You are given Mess's checked points for one topic, each with an ID in square brackets, and a student's question.

Answer as a short step-by-step explanation that builds understanding: why before what, one idea per step, plain words, define a term the first time you use it, pitched at a ${year} student.

Return only JSON in this shape:
{"steps":[{"text":"...","ids":["..."],"quote":"..."}],"beyond":["..."],"check":"...","covered":"all|some|none","unsure":""}

Rules:
1. "steps": 3 to 6 steps, in teaching order. Each step has "ids": the IDs of the points that themselves say what the step says. Cite a point only if it actually says that fact, not if it is merely related. "quote" is the exact words, copied character for character from one cited point, that say what the step says (Mess checks this). If you can't copy words that say it, the step gets "ids":[] and "quote":"", and Mess marks it "not from Mess". That is fine: an honest "not from Mess" is better than a stretched citation. Never invent an ID.
2. "beyond": optional extra background that is NOT in the points, as short plain sentences. Keep it to general mechanisms and ideas.
2b. Nowhere outside the points: no drug doses, no thresholds or cut-offs, no numbers, no guideline recommendations.
3. If the question needs a dose, threshold or guideline recommendation that is not in the points, do not give it: say in "unsure" that Mess's points don't cover it and the student should check the guideline or formulary their course uses.
4. "covered": "all" if the points answer it, "some" if you needed "beyond", "none" if the points don't touch it (then "steps" is empty and "beyond" explains the idea in general terms only).
5. "check": one short question that tests understanding, not recall.
6. Never claim that a doctor or Mess checked your answer. Never name a person.
7. If the question is about a real patient the student is seeing, do not say what to do for that patient: put in "unsure" that decisions about a real patient belong to the team looking after them, and teach only the general idea.`;
// Up to 8 points for a question: the open story step first (o.bundle), then the topic's open rows by relevance.
// On a "why" question, rows about mechanism and clinical features go ahead of the rest of the best 16 (a note from testing).
const ASK_WHY_STEPS = ['pathophysiology', 'mechanism', 'clinical features'];
function askPoints(n, question, bundle) {
  const out = [], seen = new Set(), add = (p) => { const key = p.text.toLowerCase().replace(/[^a-z0-9]+/g, ''); if (!key || seen.has(key) || out.length >= GROUNDING_LIMIT) return; seen.add(key); out.push(p); };
  if (bundle && bundle.topic === n) bundle.points.forEach((p, i) => add({ id: 's' + (bundle.k + 1) + '-' + (i + 1), text: String(p.t), source: String(p.src || ''), source_url: '', k: bundle.k, step: String(bundle.step || '') }));
  if (claimEvidence(n)) {
    let rows = rankedEvidence(n, question);
    if (/\bwhy\b|how come|what causes|mechanism/i.test(String(question))) { const top = rows.slice(0, GROUNDING_LIMIT * 2), first = top.filter(x => ASK_WHY_STEPS.includes(String(x.step || '').toLowerCase())); rows = [...first, ...top.filter(x => !first.includes(x))]; }
    rows.forEach(x => add({ id: String(x.id), text: String(x.text), source: String(x.source || ''), source_url: String(x.source_url || ''), numbers: String(x.numbers || ''), population: String(x.population || ''), checked_on: String(x.checked_on || ''), step: String(x.step || '') }));
  }
  return out;
}
// The message that goes with ASK_SYSTEM. history: earlier turns of this chat as [{ me, text }], the last 4 are sent.
function askUser(n, points, question, history) {
  const past = (history || []).slice(-4).map(x => (x.me ? 'Student: ' : 'Tutor: ') + x.text).join('\n');
  return 'Topic: ' + n + '\nMess points:\n' + (points.length ? points.map(p => '[' + p.id + '] ' + p.text).join('\n') : '(none for this topic yet)') + (past ? '\n\nEarlier in this chat:\n' + past : '') + '\n\nQuestion: ' + question;
}
// Prompt B: the same ask for a student with no key, to open in their own AI. Points are numbered; the last ones are cut
// until the whole prompt fits what a link carries (max, PROMPT_MAX in ai.js).
function askPromptB(n, points, question, max = 6000) {
  const make = (pts) => `I'm a ${askYear()}${askYear() === 'UK medical' ? '' : ' UK medical'} student, studying ${n}. I'm using this to learn.

My question: ${question}

` + (pts.length ? `Below are my study app's checked points for this topic, numbered. Please:
1. Explain the answer step by step (3 to 6 short steps): why before what, one idea per step, plain words, define terms the first time.
2. End every step with a tag: (point 2: "exact words copied from that point that say it"), or (not from Mess) if you can't copy words from a point that say it. An honest "not from Mess" is better than a stretched citation.
3. Anything not from the points: no drug doses, thresholds or guideline recommendations. If my question needs one, say the points don't cover it and tell me to check my course's guideline or formulary.
4. End with one question that checks I understood, not one I can answer by recall.
5. If I'm asking about a real patient I'm seeing, don't tell me what to do for them: say that's for the team looking after them, and teach me the general idea only.

Points:
${pts.map((p, i) => (i + 1) + '. ' + p.text).join('\n')}` : `My study app has no points for this topic yet. Please:
1. Explain the answer step by step (3 to 6 short steps): why before what, one idea per step, plain words, define terms the first time.
2. No drug doses, thresholds or guideline recommendations. If my question needs one, tell me to check my course's guideline or formulary.
3. End with one question that checks I understood, not one I can answer by recall.
4. If I'm asking about a real patient I'm seeing, don't tell me what to do for them: say that's for the team looking after them, and teach me the general idea only.`);
  let pts = points.slice(), t = make(pts);
  while (t.length > max && pts.length > 1) { pts = pts.slice(0, -1); t = make(pts); }
  return t;
}
// What Mess checks itself, in code, before an answer is shown.
const askFlat = (s) => String(s == null ? '' : s).replace(/[‐-―−]/g, '-').replace(/\s+/g, ' ').trim();
const askPlain = (s) => askFlat(s).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"');
const askBare = (s) => askPlain(s).replace(/^["'\s]+|["'\s.,;:]+$/g, '').toLowerCase();
const ASK_DOSE = /\d+(?:[.,]\d+)?\s?(?:mg|mcg|micrograms?|g|ml|mmol|units?)\b|\d\s?%|%/i;
// Sentences that hold a dose pattern are taken out. Returns [what is left, how many went].
function askNoDose(text) {
  const sents = String(text == null ? '' : text).split(/(?<=[.!?])\s+/).filter(x => x.trim());
  const keep = sents.filter(s => !ASK_DOSE.test(s));
  return [keep.join(' ').replace(/\s+/g, ' ').trim(), sents.length - keep.length];
}
function parseAsk(raw, points) {
  const text = String(raw == null ? '' : raw).trim(), S = (x) => typeof x === 'string' ? x.trim() : '';
  let o;
  try { o = JSON.parse(text); } catch (err) {
    const m = text.match(/\{[\s\S]*\}/);
    if (m) { try { o = JSON.parse(m[0]); } catch (err2) {} }
  }
  if (!o || typeof o !== 'object' || Array.isArray(o) || (!Array.isArray(o.steps) && !Array.isArray(o.beyond))) return { ok: false, raw: text };
  const byId = new Map((points || []).map(p => [p.id, p]));
  let removed = 0;
  const strip = (t) => { const [left, k] = askNoDose(t); removed += k; return left; };
  const steps = (Array.isArray(o.steps) ? o.steps : []).slice(0, 8).map(s => {
    let body = S(s && s.text); if (!body) return null;
    const ids = [...new Set((s && Array.isArray(s.ids) ? s.ids : []).map(x => typeof x === 'string' ? x.replace(/^[\s[]+|[\s\]]+$/g, '') : '').filter(x => byId.has(x)))];
    let quote = S(s && s.quote); const q = askBare(quote);
    // the quote has to be real words from a point it cites: at least 12 characters, word for word. A capital, the marks round it
    // or a full stop at the end can differ; the student then sees the point's own words, not the AI's copy.
    const from = q.length >= 12 ? ids.find(id => askBare(byId.get(id).text).includes(q)) : null;
    if (from && !askFlat(byId.get(from).text).includes(askFlat(quote))) { const t = askPlain(byId.get(from).text), at = t.toLowerCase().indexOf(q); quote = t.slice(at, at + q.length); }
    let ok = !!from;
    if (ok) { const cited = ids.map(id => byId.get(id)), allowed = new Set(groundingNumbers(cited.map(p => [p.text, p.numbers, p.population].join(' ')).join(' '))); if (groundingNumbers(body).some(k => !allowed.has(k))) ok = false; }
    if (!ok) { body = strip(body); if (!body) return null; }
    return ok ? { text: body, ids: [from, ...ids.filter(x => x !== from)], quote } : { text: body, ids: [], quote: '' };
  }).filter(Boolean);
  const beyond = (Array.isArray(o.beyond) ? o.beyond : typeof o.beyond === 'string' ? [o.beyond] : []).slice(0, 8).map(x => strip(S(x))).filter(Boolean);
  const check = strip(S(o.check)), unsure = strip(S(o.unsure));
  if (!steps.length && !beyond.length && !unsure) return { ok: false, raw: text };
  const cited = steps.filter(s => s.ids.length).length;
  return { ok: true, steps, beyond, check, unsure, removed, covered: !cited ? 'none' : cited === steps.length && !beyond.length ? 'all' : 'some' };
}
