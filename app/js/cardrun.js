// Mess · cardrun.js · Cards on their own (30 Dec 2026). Sofia tapped "5 easy cards" and got the whole Flashcards page: "3 to review",
// a card asking for an essay, a New card form and Anki. Now a shortcut that promises some cards opens those cards and nothing else:
// one card, how far along you are, a way out, and full screen. The Flashcards page has a full screen button that opens the same view.
// Fetched the first time it is wanted, by cardRun(ids) in practice.js. ui.run = { ids, done, from, full }; the card itself is flashCard().
// tests/card-run.test.js holds the promise: the number and the kind of card on the button are what opens.
const CR_IC = { phone: '<rect x="7" y="2.8" width="10" height="18.4" rx="2.4"/><path d="M11 18h2"/>', undo: '<path d="M9 7 4 12l5 5M4 12h10a4.5 4.5 0 0 1 0 9h-3"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', big: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', small: '<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>' };
const crBtn = (a, k, say) => `<button class="ib" data-a="${a}" aria-label="${say}" title="${say}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CR_IC[k]}</svg></button>`;
const crFull = () => !!(document.fullscreenEnabled && document.documentElement.requestFullscreen);
// The phone's symbol says what it is in words until a phone has been linked once (Sofia, 31 Dec 2026: "hard to see how to connect ur phone").
const crPhone = () => { let used = ''; try { used = localStorage.getItem('mess-remote-used'); } catch (e) { } const b = crBtn('rmload', 'phone', 'Use your phone as the remote'); return used ? b.replace('class="ib"', 'class="ib rmb"') : b.replace('class="ib"', 'class="ib rmb big"').replace('</svg>', '</svg><span>Use your phone</span>'); };
// The page: only this is on the screen (flow.js render), so there is no side bar, buddy or form to look past.
function runPage() {
  const r = ui.run, left = runLeft(), all = r.ids.filter(id => r.done.includes(id) || left.some(c => c.id === id)).length, cur = left[0], at = Math.min(all, r.done.length + 1), more = cur ? 0 : (db.cards || []).filter(cardIsDue).length;
  const top = `<header class="crtop">${crBtn('crshut', 'x', 'Close')}<span class="crbar" role="img" aria-label="${cur ? `Card ${at} of ${all}` : `All ${all} done`}"><i style="width:${all ? Math.round(r.done.length / all * 100) : 0}%"></i></span><span class="crn" aria-hidden="true">${cur ? at : all} of ${all}</span>${(r.undo || []).length ? crBtn('crundo', 'undo', 'Undo the last one') : ''}${typeof rmSign === 'function' ? rmSign() : crCan() ? crPhone() : ''}${crFull() ? crBtn('crfull', document.fullscreenElement ? 'small' : 'big', document.fullscreenElement ? 'Leave full screen' : 'Full screen') : ''}</header>`;
  const gone = ui.cardGone ? '<p class="s crgone">Removed the AI card. <button class="tlink" data-a="cardback">Undo</button></p>' : '';
  if (typeof rmTell === 'function') setTimeout(rmTell); // the phone's buttons follow the card
  return `<main class="crun">${top}${gone}${cur ? `<div class="crmid"><h1 class="twvh">Your cards</h1>${flashCard(cur)}</div>` : `<div class="crmid crend"><h1 tabindex="-1">${all === 1 ? 'That’s the one.' : all ? `That’s all ${all}.` : 'Nothing left here.'}</h1><div class="row"><button class="btn pri" data-a="crshut">Done</button>${more ? `<button class="btn" data-a="crmore">${more > cardSet() ? `${cardSet()} more` : `${more} more`}</button>` : ''}</div></div>`}${typeof rmBox === 'function' ? rmBox() : ''}</main>`;
}
function runGo(ids, from) {
  ui.run = { ids: ids.slice(), done: [], from: from || (ui.page === 'Practice' ? 'Practice' : ui.page) };
  ui.flip = false; ui.expText = ''; ui.cardGone = null; ui.cardCur = null; ui.mode = 'Flashcards'; ui.prHome = false; ui.page = 'Practice'; ui.askOpen = false; ui.kt = ''; ui.kids = null;
  if (typeof findShut === 'function') findShut();
  try { history.pushState({ run: 1 }, ''); } catch (e) { }
  window.scrollTo(0, 0); render(); crFocus();
}
const crFocus = () => { const b = document.querySelector('.crun #expin') || document.querySelector('.crun [data-a="cardflip"], .crun .fb, .crend h1'); if (b) { if (b.matches('.fb')) b.tabIndex = -1; b.focus({ preventScroll: true }); } };
function runShut(back) {
  const r = ui.run; if (!r) return; ui.run = null; ui.flip = false; ui.expText = ''; ui.cardCur = null;
  if (document.fullscreenElement) document.exitFullscreen().catch(() => { });
  if (back) return; // the browser's own Back: the route puts the page back
  if (r.from !== 'Practice') { go(r.from); return; } render(); const b = document.querySelector('[data-a="crall"]'); if (b) b.focus({ preventScroll: true });
}
Object.assign(act, {
  rmload: () => { const at = (e) => toast('Couldn’t open that. Check your internet and try again.'); loadScript('js/remote.js', () => typeof rmOpen === 'function').then(() => act.rmask(), at); },
  crshut: () => { if (history.state && history.state.run) { history.back(); return; } runShut(); },
  crfull: () => { const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); if (p && p.catch) p.catch(() => toast('Full screen isn’t allowed here.')); },
  // The last rating taken back: the card has the dates it had, and is next again.
  crundo: () => { const r = ui.run, u = r && (r.undo || []).pop(); if (!u) return; const c = (db.cards || []).find(c => c.id === u.id); r.done = r.done.filter(id => id !== u.id); if (c) { if (u.fs) c.fs = u.fs; else delete c.fs; c.due = u.due; ui.cardCur = c.id; save(); } ui.flip = false; ui.expText = ''; render(); crFocus(); },
  crmore: () => { const l = cardsOrder((db.cards || []).filter(cardIsDue)).slice(0, cardSet()).map(c => c.id); if (!l.length) return; ui.run = { ids: l, done: [], from: ui.run.from }; ui.cardCur = null; render(); crFocus(); }
});
document.addEventListener('fullscreenchange', () => { if (ui.run) { const t = document.getElementById('expin'), v = t && t.value; render(); const n = document.getElementById('expin'); if (n && v) n.value = v; crFocus(); } });
// The browser's or phone's Back closes the cards. The page behind may already have been drawn by the route, still with them on it.
addEventListener('popstate', () => { const r = ui.run; if (!r) return; runShut(true); ui.page = r.from; render(); });
// Space turns the card, 1 to 4 say how it went, Z takes the last one back, F is full screen. A slide clicker works too: forward turns,
// then Good; back turns, then Again. Never while typing;
// a box with nothing in it yet isn't typing, so Space still turns an "explain it" card (31 Dec 2026: the sign said the keys worked and they didn't).
document.addEventListener('keydown', (e) => {
  if (!ui.run || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.overlay')) return; const k = e.key.toLowerCase(), box = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== 'checkbox' && !(e.target.id === 'expin' && !e.target.value && /^( |pagedown|pageup)$/.test(k));
  if (k === 'escape' && !document.fullscreenElement) { e.preventDefault(); act.crshut(); return; }
  if (box || e.repeat) return; const cur = runLeft()[0], does = (f) => { e.preventDefault(); f(); crFocus(); };
  if (k === 'z') return does(() => act.crundo()); if (k === 'f' && crFull()) return does(() => act.crfull()); if (!cur) return;
  if (k === 'pagedown' || k === 'pageup') return does(() => ui.flip ? act.cardgrade(k === 'pagedown' ? '3' : '1') : act.cardflip());
  if (!ui.flip && k === ' ' && !e.target.closest('button:not(.rmb)')) does(() => act.cardflip()); else if (ui.flip && /^[1-4]$/.test(k)) does(() => act.cardgrade(k));
});
