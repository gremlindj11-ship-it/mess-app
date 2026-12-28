// "Not checked yet" stories (Sofia, 22 Dec 2026: "Stories only, behind a tap"). A condition or drug with no live story can show
// Mess's draft of it before the two checks have run. The rules this file keeps:
//  - a draft is never a story: it lives in assets/drafts.js (`const DRAFTS`, written by the content tools), never in STORIES,
//    so Practice, cards, links, the pets, Ask, read aloud, "learned" marks and every count cannot see it;
//  - it sits behind one tap that says plainly it is not checked, and that warning stays on screen the whole time it is open;
//  - nothing here writes to `db`, nothing here is sent to an AI, and a line with a dose is hidden even if one gets in;
//  - the file is fetched only when a condition or drug without a story is opened (`draftLoad`), never as Mess starts.
// A draft: { status:'unchecked', written, idea, steps:[{ h, bridge, pts:[{ t, src }] }], remember:[], gaps:[], sources:[] },
// keyed by the topic's listed name, or an In practice page's (PRACTICE in assets/topics.js). Every string is plain text and is escaped here. Checked by tests/draft-stories.test.js.
let DRAFT_LOAD = null, DRAFT_TRIED = 0;
const draftSet = () => window.MESS_TEST_DRAFTS || (typeof DRAFTS !== 'undefined' ? DRAFTS : null);
const draftFor = (n) => { const d = (draftSet() || {})[n]; return d && d.status === 'unchecked' && Array.isArray(d.steps) && d.steps.length && !(typeof STORIES !== 'undefined' && STORIES[n]) ? d : null; };
function draftLoad() { if (draftSet()) return Promise.resolve(); if (!DRAFT_LOAD && Date.now() - DRAFT_TRIED < 60000) return Promise.resolve(); DRAFT_TRIED = Date.now();
  return DRAFT_LOAD = DRAFT_LOAD || loadScript('assets/drafts.js', () => typeof DRAFTS !== 'undefined').catch(() => { DRAFT_LOAD = null; }); }
const draftDose = (t) => /\d\s?(mg|mcg|micrograms?|nanograms?|g|kg|ml|l|litres?|units?|mmol|%)(?![a-z])/i.test(String(t || ''));
const DRAFT_FLAG = '<span class="aiflag sm dflag">Not checked yet</span>';
// The row on a topic page. The first time it is asked for, it fetches the drafts and redraws if this topic has one.
function draftRow(n) {
  if (!draftSet()) { draftLoad().then(() => { if (draftFor(n) && ui.page === 'Topics' && pageAt() === n && !document.getElementById('drow')) render(); }); return ''; }
  return draftFor(n) ? `<div class="drow" id="drow">${DRAFT_FLAG}<span>Mess has a draft story for this.</span><button class="btn sm" data-a="draftask" aria-haspopup="dialog">Read the draft</button></div>` : ''; }
function draftPaint() {
  let m = document.getElementById('draftbox'); const s = ui.draft, d = s && draftFor(s.n);
  if (!d) { if (m) m.remove(); document.body.classList.remove('drafton'); ui.draft = null; return; }
  if (!m) { m = document.createElement('div'); m.id = 'draftbox'; m.className = 'overlay'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); document.body.appendChild(m); m.addEventListener('click', (e) => { if (e.target === m) act.draftshut(); }); }
  m.classList.toggle('dfull', !!s.read); document.body.classList.toggle('drafton', !!s.read); m.setAttribute('aria-label', (s.read ? 'Draft story, not checked yet: ' : 'Not checked yet: ') + s.n);
  if (!s.read) { m.innerHTML = `<div class="mbox ibox daskbox"><div class="ihead"><h2>Not checked yet</h2><button class="btn sm" data-a="draftshut" aria-label="Close" title="Close">×</button></div><p>This is Mess's draft story for <b>${esc(s.n)}</b>. It is written from open sources, but Mess's two checks have not been run on it, so parts of it may be wrong.</p><p>Read it to get your bearings. Don't rely on it for an exam or on the ward. Doses, figures, questions and flashcards stay hidden until it is checked.</p><div class="row" style="gap:8px;margin-top:16px"><button class="btn pri" data-a="draftread">Read the draft</button><button class="btn" data-a="draftshut">Not now</button></div></div>`;
    const b = m.querySelector('[data-a=draftread]'); if (b) b.focus(); return; }
  // A dose is hidden wherever it turns up: the big idea, a step's heading or bridge, a point, Remember, Not written yet.
  // Sources are left alone: they are citations, and their numbers are page and DOI numbers.
  const HID = 'A line with a dose or figure is hidden until it is checked.', safe = (t) => draftDose(t) ? null : esc(t);
  const list = (h, l, keep) => Array.isArray(l) && l.length ? `<section class="dsec"><h2>${h}</h2><ul>${l.map(x => keep || !draftDose(x) ? `<li>${esc(x)}</li>` : `<li class="dhid">${HID}</li>`).join('')}</ul></section>` : '';
  const para = (c, t) => !t ? '' : draftDose(t) ? `<p class="${c} dhid">${HID}</p>` : `<p class="${c}">${esc(t)}</p>`;
  const pt = (p) => draftDose(p && p.t) ? `<li class="dhid">${HID}</li>` : p && p.t ? `<li>${esc(p.t)}${p.src ? ` <small class="dsrc">${esc(p.src)}</small>` : ''}</li>` : '';
  m.innerHTML = `<div class="dread"><div class="dwarn" id="dwarn" role="note"><span><b>Not checked yet.</b> A draft story. Parts of it may be wrong.</span><button class="btn sm" data-a="draftshut" aria-label="Close the draft" title="Close">×</button></div><div class="dbody" tabindex="-1"><h1>${esc(s.n)}</h1><p class="s m">Draft${d.written ? ', written ' + esc(d.written) : ''}. Not in Practice, cards or your progress until it is checked.</p>${para('didea', d.idea)}${d.steps.map((st, i) => `<section class="dsec"><h2><span class="dnum">${i + 1}</span>${safe(st.h || '') === null ? 'Step ' + (i + 1) : esc(st.h || '')}</h2>${para('dbridge', st.bridge)}<ul>${(st.pts || []).map(pt).join('')}</ul></section>`).join('')}${list('Remember', d.remember)}${list('Not written yet', d.gaps)}${list('Sources', d.sources, true)}<button class="btn" style="margin-top:18px" data-a="draftshut">Back to the topic</button></div></div>`;
  const x = m.querySelector('.dbody'); if (x) { x.scrollTop = 0; x.focus(); }
}
Object.assign(act, {
  draftask: () => { const n = pageAt(); if (!draftFor(n)) return; ui.draft = { n, read: false }; draftPaint(); },
  draftread: () => { if (!ui.draft) return; ui.draft.read = true; draftPaint(); },
  draftshut: () => { ui.draft = null; draftPaint(); const b = document.querySelector('[data-a=draftask]'); if (b) b.focus(); }
});
document.addEventListener('keydown', (e) => { if (!ui.draft) return; const m = document.getElementById('draftbox'); if (!m) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); act.draftshut(); return; }
  if (e.key === 'Tab') { const f = [...m.querySelectorAll('button,[tabindex]')]; if (!f.length) return; const a = document.activeElement, i = f.indexOf(a); if (e.shiftKey ? i <= 0 : i === f.length - 1 || i < 0) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } }, true);
