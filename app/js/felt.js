// Mess · felt.js · "Clear" or "Got lost" at the end of one of Mess's own stories, so Sofia knows which ones to fix (26 Dec 2026).
// A tap sends the story's name and the tap, and the step number if they say where: nothing else, and nothing without a tap.
// worker/count.js adds one to a total. What was tapped is kept on this device (db.felt), so it is asked once and can be changed.
// Loaded just after Mess opens (boot.js). Packs and a student's own topics are never asked about: their names are not Mess's.
const feltAt = (n) => { const o = db.felt && typeof db.felt === 'object' && !Array.isArray(db.felt) && Object.hasOwn(db.felt, n) ? db.felt[n] : null; return o && (o.f === 'clear' || o.f === 'lost') ? { f: o.f, s: o.f === 'lost' && Number.isInteger(o.s) && o.s > 0 ? o.s : 0 } : null; };
const FELT_ICO = { clear: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', lost: '<path d="M8.6 9a3.5 3.5 0 1 1 5 3.2c-1.1.6-1.6 1.2-1.6 2.4M12 18.2v.1"/>' };
const feltHere = (n) => typeof STORY === 'object' && !!STORY[n] && !(TOPICS.get(n) || {}).mine && !inClaude();
function feltHTML(n) {
  if (!feltHere(n)) return '';
  const t = feltAt(n), st = storySteps(STORY[n]), busy = ui.feltBusy ? ' aria-disabled="true"' : '', one = (f, w) => `<button class="btn sm sfeltb" data-a="felt" data-v="${f}" aria-pressed="${!!t && t.f === f}"${busy}>${SV(FELT_ICO[f])}${w}</button>`;
  const said = ui.feltSaid && ui.feltSaid.n === n ? ui.feltSaid.t : '', on = t && t.f === 'lost' && t.s <= st.length ? t.s : 0;
  return `<div class="sfelt" id="sfelt"><div class="sfeltr" role="group" aria-labelledby="sfeltq"><b id="sfeltq">Did it make sense?</b><span class="row">${one('clear', 'Clear')}${one('lost', 'Got lost')}</span></div>${on && ui.feltOpen !== n ? `<p class="s">Step ${on}: ${esc(st[on - 1].h)} <button class="tlink s" data-a="storyjump" data-v="${on - 1}">Read it again ↑</button> <button class="tlink s" data-a="feltmore">Change</button></p>` : t && t.f === 'lost' ? `<div class="sfeltw" role="group" aria-label="Which step lost you?"><p class="s m">Which step?</p><div class="row">${st.map((x, k) => `<button class="btn sm" data-a="feltstep" data-v="${k + 1}" aria-pressed="${on === k + 1}"${busy}><span class="m">${k + 1}</span>${esc(x.h)}</button>`).join('')}</div></div>` : ''}<p class="s m" id="sfeltsaid" role="status">${esc(said) || (t ? '' : 'Sends the story’s name and your tap, nothing else.')}</p></div>`;
}
function feltPaint(n, again) { const el = document.getElementById('sfelt'); if (!el || pageAt() !== n) return; const d = document.createElement('div'); d.innerHTML = feltHTML(n); if (!d.firstChild) return; el.replaceChildren(...d.firstChild.childNodes); /* the box itself stays: on a computer it carries which part of the story it is in (lpstory.js) */ const b = again && (document.querySelector(`#sfelt [data-a="${again[0]}"][data-v="${again[1]}"]`) || document.querySelector('#sfelt [data-a="feltmore"]')); if (b) try { b.focus({ preventScroll: true }); } catch (e) { } }
async function feltSend(n, f, s, from) {
  if (ui.feltBusy) return; const was = feltAt(n); if (was && was.f === f && was.s === s) return;
  const one = (x) => ({ felt: x.f, ...(x.s ? { step: x.s } : {}) }); let ok = false;
  ui.feltBusy = true; ui.feltSaid = { n, t: 'Sending…' }; feltPaint(n, from);
  try { const r = await fetch('/api/count', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ story: n, ...one({ f, s }), ...(was ? { was: one(was) } : {}) }), ...inTime(15) }); ok = r.ok; } catch (e) { }
  ui.feltBusy = false;
  if (ok) { ui.feltOpen = null; if (!db.felt || typeof db.felt !== 'object' || Array.isArray(db.felt)) db.felt = {}; db.felt[n] = { f, ...(s ? { s } : {}) }; save(); }
  ui.feltSaid = { n, t: !ok ? 'That didn’t send. Try again in a bit.' : f === 'clear' || s ? 'Sent. Thank you.' : 'Sent.' }; feltPaint(n, from);
}
Object.assign(act, {
  felt: (v) => { const n = pageAt(); if (feltHere(n) && (v === 'clear' || v === 'lost')) { const t = feltAt(n); if (!t || t.f !== v) feltSend(n, v, 0, ['felt', v]); } },
  feltmore: () => { const n = pageAt(), t = feltAt(n); ui.feltOpen = n; feltPaint(n, ['feltstep', t ? t.s : 1]); },
  feltstep: (v) => { const n = pageAt(), s = +v; if (!feltHere(n) || !(s >= 1 && s <= storySteps(STORY[n]).length)) return; const t = feltAt(n); if (t && t.s === s) { ui.feltOpen = null; feltPaint(n, ['feltmore']); } else feltSend(n, 'lost', s, ['feltstep', v]); }
});
{ const base = storyEndHTML; storyEndHTML = (n) => base(n) + feltHTML(n); }
