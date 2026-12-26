// Mess · home/lpmore.js · Links and More on a computer, one screen each. Links: a card for each site, pinned first. More: every calculator
// with a search on the left; the candle, your files, games and pinned links on the right. Sofia, 24 Dec 2026: "thinking how make laptop look
// better too?"; 25 Dec on the mock: "Laptop much better". More is laid out from tools.js's own sections, so a new one there shows here too.
// Fetched with lpages.js; the older pages show until then. Tests: tests/laptop-more.test.js.
LP_IC.pin = '<path d="M9 3h6M10 3v6l-3 4h10l-3-4V3M12 13v8"/>';
{ const m = links; links = function () {
  if (isPhone()) return m(); const rank = (l) => (db.pins[l.name] ? 1000 : 0) + (db.opens[l.name] || 0);
  return `<div class="lpg lp-links">${lpHead('Links', '<p>Good sites for what Mess doesn’t do. Pinned and most used come first.</p>')}<ul class="lkgrid" data-keep="links">${[...LINKS].sort((a, b) => rank(b) - rank(a)).map(l => { const on = !!db.pins[l.name]; return `<li><a href="${l.url}" target="_blank" rel="noopener" data-open="${esc(l.name)}"><b>${esc(l.name)}&nbsp;<span aria-hidden="true">↗</span></b><span>${esc(l.why)}</span></a><button class="ib${on ? ' on' : ''}" data-a="pin" data-v="${esc(l.name)}" aria-pressed="${on}" aria-label="Pin ${esc(l.name)}" title="${on ? 'Unpin' : 'Pin'}">${lpIc('pin')}</button></li>`; }).join('')}</ul></div>`;
}; }
{ const base = act.pin; act.pin = function (v) { const r = base(v); if (!isPhone() && ui.page === 'Links') lpAt('pin', v); return r; }; } // the card moves up, and the focus goes with it
const lmCalcs = () => ui.page === 'More' && !isPhone() && db.pages.Tools !== false;
{ const m = more; more = function () {
  const h = m(); if (isPhone()) return h; if (lmCalcs()) ui.toolsOpen = false;
  const t = document.createElement('template'); t.innerHTML = h; const cards = [...t.content.querySelectorAll('.mcard')], tl = cards.find(c => c.querySelector('[data-a="tools"]')), rest = cards.filter(c => c !== tl), files = rest.find(c => c.querySelector('[data-a="lecopen"]')), q = (ui.calcQ || '').trim().toLowerCase(), open = (db.wins || []).map(w => w.id);
  if (files) { files.querySelector('h2').textContent = 'Your files'; const play = rest.indexOf(rest.find(c => c.querySelector('.mtiles'))), at = rest.indexOf(files); if (play >= 0 && play < at) { rest.splice(at, 1); rest.splice(play, 0, files); } }
  if (tl) { const p = document.createElement('section'), pills = tl.querySelector('.pills:last-child'); p.className = 'mcard'; p.innerHTML = '<h2>Pinned links</h2>'; if (pills && pills.childNodes.length) { p.append(pills); rest.push(p); } }
  const l = CALCS.filter(c => c.name.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q)), chip = (id, n) => `<button class="calcchip${open.includes(id) ? ' on' : ''}" data-a="winopen" data-v="${esc(id)}">${esc(n)}</button>`;
  const calcs = tl ? `<section class="lmcalc" data-keep="calcs"><div class="lmtop"><h2>Calculators <small>${CALCS.length}</small></h2><div class="lpfind">${lpIc('find')}<input id="calcq" data-calcq type="search" autocomplete="off" aria-label="Find a calculator" placeholder="Find a calculator" value="${esc(ui.calcQ || '')}"></div></div>${l.length ? `<div class="toolgr">${l.map(c => chip(c.id, c.name)).join('')}</div>` : '<p class="m">No calculator by that name.</p>'}<p class="s m">Not here? <a href="https://www.mdcalc.com/" target="_blank" rel="noopener">Search MDCalc ↗</a></p></section>` : '';
  return `<div class="more lpg lp-more">${lpHead('More', `<p>${calcs ? 'Calculators, focus and your own files.' : 'Everything that isn’t a lesson.'}</p>`)}<div class="lmtwo${calcs ? '' : ' lmone'}">${calcs}<div class="lmside" data-keep="more">${rest.map(c => c.outerHTML).join('')}</div></div></div>`;
}; }
// The Toolbox is the same list as the one on this page, so here it is the search.
{ const base = act.tools; act.tools = function (v) { if (!lmCalcs() || ui.toolsOpen) return base(v); ui.bmore = false; const i = document.getElementById('calcq'); if (i) i.focus(); }; }
{ const m = tools; tools = function () { return lmCalcs() ? '' : m(); }; }
