// Mess · boot.js · Start-up: runs last, once everything above is loaded.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, diagrams.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

// Check what was saved before drawing anything, so one damaged entry can't break a page.
try { db = cleanItems(db); syncMyTopics(db.myTopics); } catch (e) {}
// The one door for files: every file picked in Mess is checked (what it really is, and its size) before
// the part of Mess that asked for it sees it. Lecture and import files are checked in lecImport.
const INTAKE_INPUTS = { packfile: ['json'], tdfile: ['image', 'svg'], ankiapkg: ['zip'], libimport: ['text'], timport: ['json'], ics: ['text', 'zip'], memfile: ['text'], scorefile: ['pdf', 'text'], restore: ['json'] };
document.addEventListener('change', async (e) => { const t = e.target; if (!t || t.type !== 'file' || !t.files || !t.files.length || t._intakeOk) { if (t) t._intakeOk = false; return; } const k = Object.keys(INTAKE_INPUTS).find(x => t.dataset && x in t.dataset); if (!k) return; e.stopImmediatePropagation(); for (const f of [...t.files]) { const c = await intakeCheck(f, INTAKE_INPUTS[k]); if (!c.ok) { t.value = ''; ui.note = c.err; ui.tdnote = c.err; ui.ankiNote = c.err; ui.icsNote = c.err; toast(c.err); render(); return; } } t._intakeOk = true; t.dispatchEvent(new Event('change', { bubbles: true })); }, true);
osceCheck();
setInterval(tick, 1000);
document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); const shut = ui.askOpen && !e.target.closest('.panel, .ask, [data-mailpanel], #pgbox, #pfbox, #tsbox') && getSelection().isCollapsed && !ui.xpSwallow; /* not the follow-on click of "Ask about this" */ if (ui.xpSwallow && !e.target.closest('.ask')) ui.xpSwallow = false; if (shut) { ui.askOpen = false; ui.report = false; if (!b) render(); } if (!isWide() && paneOpen() && !e.target.closest('.panetoggle') && (!e.target.closest('.pane1') || (b && b.classList.contains('paneitem')))) { ui.p1 = false; if (!b && $('.pane1')) { render(); return; } } if (b) { const tw = b.closest('.twin'); if (tw) ui.calcId = tw.dataset.calc; act[b.dataset.a](b.dataset.v); if (shut && !ui.askOpen && $('.panel')) render(); return; } const o = e.target.closest('[data-open]'); if (o) { db.opens[o.dataset.open] = (db.opens[o.dataset.open] || 0) + 1; save(); } });
document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && e.target.dataset && e.target.dataset.enter) { e.preventDefault(); act[e.target.dataset.enter](); } });
// The browser offers install: add the menu item in place; redraw only Today and Profile (where the card and the Install section live), and never while typing.
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ui.installEvt = e; const re = document.querySelector('.railend'); if (re && !re.querySelector('.railinst')) re.insertAdjacentHTML('afterbegin', installRail()); const a = document.activeElement, typing = a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable); if (!typing && ['Today', 'Profile'].includes(ui.page)) render(); });
if (window.claude && claude.use) claude.use('mcp').then(m => { if (!m) return; ui.mcp = m; const se = SKETCHES.find(x => x[0] === 'email'), sc = SKETCHES.find(x => x[0] === 'calendar'); if (se) se[2] = 'New email, search and AI actions'; if (sc) sc[2] = "Today's events on your day bar"; Object.keys(db.connOn || {}).forEach(connWatch); render(); }).catch(() => {});
document.addEventListener('click', (e) => { document.querySelectorAll('details.dd[open]:not(.ddinline)').forEach(d => { if (!d.contains(e.target)) d.open = false; }); });
document.addEventListener('change', (e) => { if (e.target.dataset && 'ownai' in e.target.dataset) { db.ownAI = e.target.value; save(); return; } const k = e.target.dataset && e.target.dataset.lookpick; if (k) lookApply(k, e.target.value); });
document.addEventListener('change', async (e) => { const t = e.target; if (!t.dataset || !('packfile' in t.dataset)) return; const f = t.files[0]; t.value = ''; if (!f) return; if (f.size > PACK_LIMITS.bytes) return packDone({ err: 'That pack is too big.' }); try { packDone(packInstall(JSON.parse(intakeIn(await f.text())))); } catch (e2) { packDone({ err: "That file isn't a Mess pack." }); } });
{ const base = syncMyTopics; syncMyTopics = (list) => base([...(list || []), ...packList().flatMap(p => p.topics)]); syncMyTopics(db.myTopics); }
 render = function () { renderBase(); phAfter(); paintMailDot(); drawMermaid(); };
document.addEventListener('selectionchange', showNBar);
{ let due = false; addEventListener('scroll', () => { if (!ui.askOpen || due) return; due = true; requestAnimationFrame(() => { due = false; askWhere(); }); }, { passive: true }); } // the ? names the step you have scrolled to
 libLoad();
document.addEventListener('mousedown', (e) => { if (e.target.closest('#nbar,.paintbar') && !e.target.matches('input')) e.preventDefault(); });
document.addEventListener('mouseup', paintUp);
 document.addEventListener('touchend', () => setTimeout(paintUp, 350));
document.addEventListener('input', (e) => { if (e.target.dataset && 'pcustom' in e.target.dataset) { db.pCol = e.target.value; save(); } });
document.addEventListener('change', (e) => { if (e.target.dataset && 'pcustom' in e.target.dataset) { const c = e.target.value; e.target.blur(); db.pCol = c; save(); if (ui.nsel) applyMark(db.pTool || 'h', c); else render(); } });
['qgo', 'qkind', 'qstage'].forEach(k => { const f = act[k]; if (f) act[k] = (v) => { ui.q.only = null; return f(v); }; });
document.addEventListener('change', async (e) => { const t = e.target, d = t.dataset || {};
  if ('aiprov' in d) { db.ai = t.value; db.aiLast = t.value; save(); render(); return; }
  if ('tdfile' in d) { const f = t.files[0]; t.value = ''; tdFile(f); return; }
  if ('lecfile' in d) { const fl = [...t.files]; t.value = ''; if (fl.length) lecImport(fl); return; }
  if ('lecsel' in d) { if (ui.lec && ui.lec.sel) ui.lec.sel[d.lecsel] = t.checked; return; }
  if ('ankiapkg' in d) { const f = t.files[0]; if (!f) return; ui.ankiNote = 'Reading ' + f.name + '...'; render(); try { const r = await ankiFileStats(f), n = Object.keys(r.out).length; if (!r.seen) ui.ankiNote = r.read ? "Those cards haven't been studied yet, or the file was exported without scheduling. Tick Include scheduling information and try again." : "That file has no cards in it. If you're on a new Anki, try ticking Support older Anki versions when you export."; else { db.ankiStats = r.out; save(); ui.ankiNote = 'Read ' + r.seen + ' studied cards across ' + n + ' topics.'; } } catch (e) { ui.ankiNote = e.message === 'noload' ? INTAKE_NOLOAD : "Couldn't read that file. It needs to be an Anki deck package (.apkg) or collection (.colpkg)."; } render(); return; }
  if ('libimport' in d) { const file = t.files[0]; if (file) libImport(file); return; }
  if ('timport' in d) { const file = t.files[0]; if (!file) return; try { ui.note = importMine(JSON.parse(await file.text())); syncMyTopics(db.myTopics); } catch (err) { ui.note = "Couldn't read that file. It needs to be one downloaded from Mess."; } render(); return; }
  if (d.change === 'calckind') { ui.calc = t.value; render(); }
  if (d.change === 'casefolder') { db.cases.find(x => x.id === ui.curId).folder = t.value; save(); render(); }
  if (d.otherfile !== undefined && t.value) { const o = db.other.splice(+d.otherfile, 1)[0], i = db.scores.findIndex(([k]) => k === t.value); if (i >= 0) db.scores[i][1] = o.v; else db.scores.push([t.value, o.v]); save(); render(); }
  if ('ics' in d) { try { const f = t.files[0]; let txt = ''; if (/\.zip$/i.test(f.name)) { const z = await intakeZip(await f.arrayBuffer()); for (const e of Object.values(z.files).filter(e => !e.dir && /\.ics$/i.test(e.name)).slice(0, 20)) txt += (await e.async('string')) + '\n'; } else txt = await f.text(); const ev = readICS(intakeText(txt)); ev.forEach(x => db.day.push(x)); db.todayOn.day = true; save(); ui.icsNote = ev.length ? 'Added ' + ev.length + ' from today.' : 'Nothing on today in that file.'; } catch (err) { ui.icsNote = "Couldn't read that file."; } render(); }
  if ('memfile' in d) { await readFiles(t.files); }
  if ('scorefile' in d && t.files[0]) { const f = t.files[0]; ui.note = 'Reading ' + f.name + '...'; render(); try { let text = ''; if (/\.pdf$/i.test(f.name)) { const pdf = await intakePDF(await f.arrayBuffer()); for (let p = 1; p <= Math.min(pdf.numPages, 30); p++) { const c = await (await pdf.getPage(p)).getTextContent(), lines = {}; c.items.forEach(it => { const y = Math.round(it.transform[5]); (lines[y] = lines[y] || []).push(it.str); }); text += Object.keys(lines).sort((a, b) => b - a).map(y => lines[y].join(' ')).join('\n') + '\n'; } } else text = await f.text(); const rows = text.split(/\r?\n/).map(l => l.replace(/[,;\t]+/g, ' ').trim()).filter(l => /\d/.test(l) && (scoreHits(l).length || fileTopic(l))); if (!rows.length) { ui.note = "Couldn't find any scores in that file. If it's a scan or a picture, type them in instead."; render(); return; } const box = $('#scorein'); box.value = rows.join('\n'); await act.scoreadd(); } catch (err) { ui.note = err.message === 'noload' ? INTAKE_NOLOAD : "Couldn't read that file. Try typing the scores in."; render(); } }
  if ('restore' in d) { try { const f = t.files[0]; t.value = ''; if (!f || f.size > 120e6) throw 0; const o = JSON.parse(await f.text()); if (!o || o.app !== 'med-school-os' || !o.data || typeof o.data !== 'object' || Array.isArray(o.data)) throw 0; try { localStorage.setItem(KEY + '.before', JSON.stringify({ d: new Date().toISOString(), db })); } catch (e) {} if (o.sketches && typeof skOn === 'function') await skOn().then(() => SK.take(o.sketches)).catch(() => {}); db = cleanBackup(o.data); ui.oc = null; /* a shift in progress was dealt from the old data */ syncMyTopics(db.myTopics); save(); theme(); ui.note = 'Backup restored. If it was the wrong one, Undo the restore is under it.'; render(); } catch (err) { ui.note = "That file isn't a backup from this app."; render(); } }
});
document.addEventListener('input', (e) => { const t = e.target, d = t.dataset || {};
  if ('note' in d) { const sel = getSelection(), n = sel.anchorNode; if (n && n.nodeType === 3 && e.data === ' ') { const before = n.nodeValue.slice(0, sel.anchorOffset), m = before.match(/(?:^|\s)(PC|HPC|PMH|DH|SH|FH|ROS|OE|IMP|PLAN)\/ $/i); if (m) { const r = document.createRange(), len = m[1].length + 2; r.setStart(n, sel.anchorOffset - len); r.setEnd(n, sel.anchorOffset); sel.removeAllRanges(); sel.addRange(r); document.execCommand('insertText', false, SHORT[m[1].toUpperCase()] + ': '); } } saveNote(t); }
  if (d.casefield) { const c = db.cases.find(x => x.id === ui.curId); c[d.casefield] = t.value || (d.casefield === 'title' ? 'New case' : ''); save(); if (d.casefield === 'title') { const on = $('.case.on'); if (on && on.firstChild) on.firstChild.textContent = t.value || 'New case'; } const el = $('#flag'); if (el && whoOn()) el.innerHTML = flagBox(c); }
  if ('cv' in d) { const id = t.closest('.twin').dataset.calc, c = CALCS.find(x => x.id === id); ui.cv[id][d.cv] = t.value; const o = $('#out-' + id); if (o) o.innerHTML = calcOutHTML(c, calcResult(c, ui.cv[id])); }
  if ('cvs' in d) { const id = t.closest('.twin').dataset.calc, c = CALCS.find(x => x.id === id); ui.cv[id]['s' + d.cvs] = +t.value; const o = $('#out-' + id); if (o) o.innerHTML = calcOutHTML(c, calcResult(c, ui.cv[id])); }
  if ('oq' in d) { ui.oq = t.value; render(); }
  if ('tq' in d) { ui.tq = t.value; render(); }
  if ('calcq' in d) { ui.calcQ = t.value; render(); }
  if ('gsearch' in d) { const q = t.value.trim().toLowerCase(), box = $('#gresults'); if (!q || ui.report) { box.innerHTML = ''; return; } const r = [...tabs().filter(x => x.toLowerCase().includes(q)).map(x => `<button data-a="go" data-v="${x}"><small>Page</small>${x}</button>`), ...['OSCE', 'Questions', 'Prescribing', 'Flashcards', 'Consultant'].filter(x => x.toLowerCase().includes(q)).map(x => `<button data-a="goto" data-v="Practice/${x}"><small>Practise</small>${x}</button>`), ...findAll(q).practice.map(h => h.t).slice(0, 3).map(x => `<button data-a="practiceopen" data-v="${esc(x.name)}"><small>${esc(typeof BEYOND === 'string' ? BEYOND : PRACTICE_NAME)}</small>${esc(x.name)}</button>`), ...db.cases.filter(c => (c.title + ' ' + db.layout.map(([k]) => c[k] || '').join(' ')).toLowerCase().includes(q)).slice(0, 5).map(c => `<button data-a="caseopen" data-v="${c.id}"><small>Case</small>${esc(c.title)}</button>`), ...[['Calculators', 'Calculators']].filter(x => x[0].toLowerCase().includes(q)).map(x => `<button data-a="goto" data-v="Tools/${x[1]}"><small>Tool</small>${x[0]}</button>`), ...LINKS.filter(l => (l.name + ' ' + l.why).toLowerCase().includes(q)).slice(0, 4).map(l => `<a href="${l.url}" target="_blank" rel="noopener"><small>Link</small>${esc(l.name)} ↗</a>`)]; box.innerHTML = r.length ? `<div class="gpanel">${r.slice(0, 5).join('')}</div>` : ''; }
  if ('search' in d) { ui.search = t.value; const p = t.selectionStart; render(); const n = $('#casesearch'); n.focus(); n.setSelectionRange(p, p); }
  if ('calc' in d && ui.calcForms[ui.calc]) { const [ls, fn] = ui.calcForms[ui.calc], vals = ls.map((_, i) => parseFloat($('#cf' + i).value)); $('#calcout').textContent = vals.every(x => x > 0) ? fn(...vals) : ''; }
  if (d.dayf && db.day[ui.dayOpen]) { const it = normDay(db.day[ui.dayOpen], ui.dayOpen); delete it.i; if (d.dayf === 'start' || d.dayf === 'end') { if (!t.value) return; const [a, b] = t.value.split(':').map(Number); it[d.dayf] = a * 60 + b; if (it.end <= it.start) it.end = it.start + 15; } else it[d.dayf] = t.value; db.day[ui.dayOpen] = it; save(); if (d.dayf !== 'notes' && d.dayf !== 'where') render(); }
  if (d.rx) { ui.rx[d.rx] = t.value; ui.rx.checked = false; rxSuggest(d.rx, t.value); }
});
document.addEventListener('mousedown', (e) => { const b = e.target.closest('[data-pick]'); if (b) { e.preventDefault(); const k = b.dataset.pick; ui.rx[k] = b.dataset.val; $('#rx-' + k).value = b.dataset.val; $('#tal-' + k).innerHTML = ''; } });
document.addEventListener('focusout', (e) => { if (e.target.dataset && e.target.dataset.rx) { const b = $('#tal-' + e.target.dataset.rx); if (b) b.innerHTML = ''; } });
document.addEventListener('dragover', (e) => { if (e.target.closest('[data-drop]')) { e.preventDefault(); return; } if (![...(e.dataTransfer.types || [])].includes('Files') || ui.page === 'intro' || ui.page === 'setup') return; e.preventDefault(); if (!ui.lec) { ui.lec = { drag: true }; lecPaint(); } const z = document.querySelector('[data-lecdrop]'); if (z) z.classList.add('over'); });
document.addEventListener('drop', (e) => { if (e.target.closest('[data-drop]')) { e.preventDefault(); readFiles(e.dataTransfer.files); return; } if (ui.lec && e.dataTransfer.files.length) { e.preventDefault(); lecImport([...e.dataTransfer.files]); } });
document.addEventListener('dragleave', (e) => { if (!e.relatedTarget && ui.lec && ui.lec.drag && !ui.lec.stage) { ui.lec = null; lecPaint(); } });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
addEventListener('resize', () => { const band = isWide() ? 2 : isPhone() ? 0 : 1; if (band === lastBand) return; lastBand = band; ui.p1 = undefined; const tag = document.activeElement && document.activeElement.tagName; if (tag !== 'INPUT' && tag !== 'TEXTAREA') render(); });
if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) addEventListener('pointermove', (e) => { if (ui.page !== 'Profile') return; const r = document.documentElement.style; r.setProperty('--mx', e.clientX + 'px'); r.setProperty('--my', e.clientY + 'px'); }, { passive: true });
theme();
 render();
if (window.claude && claude.use) claude.use('sample').then(sm => { if (sm) { ui.sample = sm; render(); } }).catch(() => {});
// Move and resize pulled-out tools. They always stay fully on screen.
document.addEventListener('pointerdown', (e) => {
  const el = e.target.closest('.twin'); if (!el || el.classList.contains('full')) return;
  const id = el.dataset.win, w = (db.wins || []).find(x => x.id === id), grip = e.target.closest('[data-grip]'), head = e.target.closest('[data-drag]');
  const idx = db.wins.indexOf(w); if (idx !== db.wins.length - 1) { db.wins.push(db.wins.splice(idx, 1)[0]); document.querySelectorAll('.twin').forEach(n => { n.style.zIndex = 50 + db.wins.findIndex(x => x.id === n.dataset.win); }); }
  if (!grip && (!head || e.target.closest('button'))) return; e.preventDefault();
  const r = el.getBoundingClientRect(), sx = e.clientX, sy = e.clientY;
  const mv = (m) => { const dx = m.clientX - sx, dy = m.clientY - sy; if (grip) { el.style.width = Math.max(260, Math.min(r.width + dx, innerWidth - r.left - 6)) + 'px'; el.style.height = Math.max(170, Math.min(r.height + dy, innerHeight - r.top - 6)) + 'px'; } else { const b = el.getBoundingClientRect(); el.style.left = Math.max(6, Math.min(r.left + dx, innerWidth - b.width - 6)) + 'px'; el.style.top = Math.max(6, Math.min(r.top + dy, innerHeight - b.height - 6)) + 'px'; } };
  const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); const b = el.getBoundingClientRect(); w.x = b.left; w.y = b.top; w.w = b.width; if (grip) w.h = b.height; save(); };
  addEventListener('pointermove', mv); addEventListener('pointerup', up);
});
addEventListener('resize', () => { clearTimeout(ui.rzT); ui.rzT = setTimeout(fitWins, 120); });
document.addEventListener('selectionchange', showHlBar);
document.addEventListener('pointerdown', (e) => { const xp = e.target.closest('[data-xp]'); if (xp) { e.preventDefault(); ui.eatClick = Date.now(); /* this tap's click only */ const t = getSelection().toString().trim(); if (t) explainPhrase(t); else if (xp.classList.contains('ask') && ui.xpText) explainPhrase(ui.xpText, ui.xpBundle); return; } const h = e.target.closest('[data-hl]'); if (h) { e.preventDefault(); applyHl(h.dataset.hl); return; } if (!e.target.closest('#linkpop') && !e.target.closest('mark')) hideLinkPop(); });
// The press above already did its work and redrew the page; the click that follows the same tap would land on whatever
// is now under the finger (a button that moved there), so it is dropped.
document.addEventListener('pointerdown', () => { ui.eatClick = 0; }, true); // a new tap: nothing to drop yet
document.addEventListener('click', (e) => { if (ui.eatClick && Date.now() - ui.eatClick < 1000) { ui.eatClick = 0; ui.xpSwallow = false; e.preventDefault(); e.stopPropagation(); } }, true);
document.addEventListener('click', (e) => { const m = e.target.closest('.noteed mark'); if (m && getSelection().isCollapsed) showLinkPop(m); });
document.addEventListener('paste', (e) => { if (!e.target.closest || !e.target.closest('.noteed')) return; e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); });

// Anything going to an AI leaves the device, so patient details are taken out of what the student sends first
// (the system prompt is Mess's own words and the station scripts, so it's left alone).
{ const base = callAI; callAI = (system, turns, o) => base(guideText(system), (turns || []).map(t => t && typeof t.content === 'string' && t.role !== 'assistant' ? { ...t, content: guideText(intakeOut(t.content)) } : t), o); }
{ const base = manualAI; manualAI = (system, user) => base(guideText(system), guideText(intakeOut(user))); }
{ const base = openOwn; openOwn = (name, prompt, link, said) => base(name, guideText(intakeOut(prompt)), link, said); }
// If a page fails to draw, show a way out instead of a blank screen.
{ const draw = render; render = function () { try { return draw.apply(this, arguments); } catch (e) { oops(e, 'drawing ' + ui.page); const a = document.getElementById('app'); if (a && !a.querySelector('.oops')) a.insertAdjacentHTML('beforeend', `<div class="oops" role="alert"><b>This page didn't load properly.</b> Your work is saved.<div class="row" style="margin-top:10px"><button class="btn pri" data-a="go" data-v="Today">Go to Home</button></div></div>`); } }; }

// Section tabs on a phone scroll sideways: keep the current one in view, and fade the edge only while there's more.
const ttabsFit = () => { const tt = document.querySelector('.ttabs'); if (!tt) return; const on = tt.querySelector('.on'); if (on && tt.scrollWidth > tt.clientWidth) tt.scrollLeft = Math.max(0, on.offsetLeft - tt.offsetLeft - 24); tt.classList.toggle('atend', tt.scrollLeft + tt.clientWidth >= tt.scrollWidth - 4); };
{ const draw = render; render = function () { const r = draw.apply(this, arguments); try { ttabsFit(); } catch (e) { } try { sideFit(); } catch (e) { } try { markFrom(); } catch (e) { } try { routeSync(); } catch (e) { } return r; }; }
document.addEventListener('toggle', (e) => { const d = e.target; if (d && d.classList && d.classList.contains('sentfold')) { ui.sentOpen = ui.sentOpen || {}; ui.sentOpen[d.dataset.at] = d.open; } }, true);
// The "Being built" line's height, so the split pages' panes still fit the screen under it.
let wipRO = null, wipEl = null;
// The bar at the top and the session bar sit above the panes too, so they count as well.
const wipSet = () => document.documentElement.style.setProperty('--wiph', ((wipEl && wipEl.isConnected ? wipEl.offsetHeight : 0) + [...document.querySelectorAll('.work > .topbar, .work > .sessbar')].reduce((h, e) => h + e.offsetHeight, 0)) + 'px');
// Follows the line's real height (fonts loading, wrapping), not only redraws.
const wipFit = () => { const w = document.querySelector('.work > .wipline'); if (w !== wipEl) { wipEl = w; if (wipRO) wipRO.disconnect(); if (w && typeof ResizeObserver === 'function') { wipRO = new ResizeObserver(wipSet); wipRO.observe(w); } } wipSet(); };
{ const draw = render; render = function () { const r = draw.apply(this, arguments); try { wipFit(); } catch (e) { } try { resumeNote(); } catch (e) { } try { onePrimary(); } catch (e) { } try { askDodge(); } catch (e) { } try { pfAfterRender(); } catch (e) { } return r; }; }
try { resumeNote(); } catch (e) { } // the first draw ran before this was in place (e.g. a shared link opening a topic)
addEventListener('resize', () => { try { wipFit(); } catch (e) { } });
try { wipFit(); } catch (e) { } // the first draw ran before this was in place (e.g. a shared link opening on a split page)
// Going offline or back online redraws the line at the top (not while typing).
for (const ev of ['online', 'offline']) addEventListener(ev, () => { const w = document.querySelector('.work > .wipline') || document.querySelector('.wipline'); if (w) { w.outerHTML = wipLine(); try { wipFit(); } catch (e) { } } toast(ev === 'offline' ? 'You\'re offline. Your work is still saved here.' : 'Back online.'); });
// Escape closes the ? panel.
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && ui.askOpen) { ui.askOpen = false; ui.report = false; ui.askFocus = 'closed'; render(); } });
// Focus for the ? panel (WAI-ARIA dialog pattern): into the panel when it opens (the question box with a keyboard or
// mouse; the panel itself on a phone, so the keyboard doesn't cover it), kept in the panel after an answer redraws it,
// and back to the ? when it closes.
// Works for every way the panel opens or closes (the ?, Explain, "Ask about this", topic and curriculum asks), by
// watching it change between redraws, not by each opener remembering to ask.
function askFocusFix(before) {
  let f = ui.askFocus; ui.askFocus = null;
  if (!f && !before.open && ui.askOpen) f = 'open';
  if (!f && before.open && !ui.askOpen && before.page === ui.page) f = 'closed';
  const go = (el) => { if (el) try { el.focus({ preventScroll: true }); } catch (e) { } };
  if (f === 'closed') return go(askEl());
  if (!ui.askOpen) return;
  const panel = $('.panel'); if (!panel) return;
  const touch = matchMedia && matchMedia('(pointer: coarse)').matches, home = () => touch ? panel : $('#askin') || panel;
  if (f === 'open') return go(home());
  const a = document.activeElement; if (!before.in || (a && a !== document.body)) return;
  // Kept in the panel after a redraw: the same control if it is still there, else where it would open.
  const same = before.id ? document.getElementById(before.id) : before.da ? [...panel.querySelectorAll('[data-a]')].find(x => x.dataset.a === before.da && (x.dataset.v || '') === before.dv) : before.tx ? [...panel.querySelectorAll('a[href], button, summary')].find(x => x.tagName === before.tag && (x.getAttribute('href') || '') === before.href && x.textContent.trim() === before.tx) : null;
  go(same && panel.contains(same) ? same : home());
}
// open and page are as they were at the last redraw (openers change ui.askOpen before they call render).
let askWas = { open: false, page: '' };
{ const draw = render; render = function () { const a = document.activeElement, inP = !!(a && a.closest && a.closest('.panel')), before = { open: askWas.open, page: askWas.page, in: inP, id: inP && a.id && a !== $('.panel') ? a.id : '', da: inP && a.dataset ? a.dataset.a || '' : '', dv: inP && a.dataset ? a.dataset.v || '' : '', tag: inP ? a.tagName : '', href: inP && a.getAttribute ? a.getAttribute('href') || '' : '', tx: inP && a !== $('.panel') ? (a.textContent || '').trim().slice(0, 200) : '' }; const r = draw.apply(this, arguments); if (before.open && !ui.askOpen) { ui.askKey = ''; try { askDodge(); } catch (e) { } } /* the open chat pulls a high buddy down to fit; closed, it goes back to where the student put it */ try { askFocusFix(before); } catch (e) { } askWas = { open: !!ui.askOpen, page: ui.page }; return r; }; }
document.addEventListener('scroll', (e) => { const t = e.target; if (t && t.classList && t.classList.contains('ttabs')) t.classList.toggle('atend', t.scrollLeft + t.clientWidth >= t.scrollWidth - 4); }, true);
// Ask the browser to keep Mess's data instead of clearing it when space runs low.
try { if (db.setupDone && navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(p => p || navigator.storage.persist()).catch(() => {}); } catch (e) {}
// Delete everything in another tab: reload, so this tab can't save its old copy back.
window.addEventListener('storage', e => { if (e.key === 'mess-wipe' && e.newValue) location.reload(); });

// The round ? sits over the page. When a page opens it picks a spot that covers nothing you can press (its corner, or a
// row or two up), and then it stays there: it does not move as you scroll (9 Dec 2026: it used to step out of the way
// of every button that passed under it, which on a phone read as the ? wandering about). After a redraw it only moves
// if something to press is now under it. Checked after each redraw and when the window changes size, never on scroll.
// Not while its panel is open.
function askDodge() {
  const b = document.querySelector('.ask'); if (!b) { ui.askD = [0, 0]; ui.askKey = ''; return; } // no ? on this page: nothing is carried over to the next one
  if (ui.askOpen) return; // open: the ? and its panel stay where you pressed
  if (typeof petDrag !== 'undefined' && petDrag && petDrag.on) return; // being dragged: it stays under the finger
  const apply = () => { const p = askPos(); b.style.transform = p ? p.match(/transform:([^;"]*)/)[1] : ''; };
  b.style.transition = 'none'; b.style.transform = ''; const r = b.getBoundingClientRect(); apply(); b.offsetWidth; b.style.transition = '';
  if (!r.width) { ui.askD = [0, 0]; ui.askKey = ''; return; } // hidden here (a phone's own pages): the same as none
  // How bad a spot is: points all over the button, close enough that a thin row can't slip between two of them (24 Dec 2026: with
  // five points it sat on two topic names at once). Words, a picture or a small button under it count far more than the empty
  // end of a long row, which can still be read and pressed.
  // On a computer, words that can't be pressed count too, so it takes empty space before a heading's count (25 Dec 2026).
  // On a phone the words fill the width, and stepping round them would only make it wander.
  // Home's main button also answers for its whole card (28 Dec 2026): away from the button itself, what the card shows there counts.
  const wide = innerWidth >= 760, ink = new Map(), inkOf = (q) => { if (!ink.has(q)) { const g = document.createRange(); g.selectNodeContents(q); ink.set(q, q.matches('input, select, textarea') || !q.textContent.trim() ? null : [...g.getClientRects()].filter(c => c.width < q.offsetWidth * .9 || c.height < 30)); } return ink.get(q); };
  const weigh = (x, y) => { for (const el of document.elementsFromPoint(x, y)) { if (el.closest('.ask, .rail, .bbar, #ftoast')) continue; const q = el.closest('button, a[href], input, select, textarea, summary, [data-a]'); if (q && q.matches('.lplay, .phplay, .starthere .btn')) { const o = q.getBoundingClientRect(); if (x < o.left || x > o.right || y < o.top || y > o.bottom) continue; } if (!q || q === document.body) { if (wide && [...el.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && inkOf(el).some(c => x > c.left - 2 && x < c.right + 2 && y > c.top && y < c.bottom)) return 45; continue; } const t = inkOf(q); return !t || t.some(c => x > c.left - 5 && x < c.right + 5 && y > c.top - 3 && y < c.bottom + 3) ? 50 : 1; } return 0; };
  const G = [.5, .05, .95, .27, .73, .16, .84, .39, .61], P = G.flatMap(fx => G.map(fy => [fx, fy])).filter(([fx, fy]) => Math.hypot(fx - .5, fy - .5) <= .52); // the middle and the edges first, so a bad spot is given up on early
  const covers = (dx, dy, most = 1e6) => { let n = 0; for (const [fx, fy] of P) { const x = r.left - dx + r.width * fx, y = r.top - dy + r.height * fy; if (y < 8 || x < 0) return 1e6; n += weigh(x, y); if (n >= most) return n; } return n; };
  // up the right-hand side first, then the same on the left (past the side rail on a computer)
  const rail = document.querySelector('.rail'), left = Math.max(0, r.left - ((rail && rail.offsetParent ? rail.getBoundingClientRect().right : 0) + 12));
  // A buddy the student dragged somewhere starts from that spot (its side first, then the other), and only steps off it
  // when it would cover something to press.
  const spot = b.classList.contains('askpet') && !b.classList.contains('tucked') && typeof petSpot === 'function' ? petSpot() : null, up0 = spot ? Math.min(spot.up, Math.max(0, r.top - 8)) : 0;
  // the same page as last time, and where it sits still covers nothing: it stays put
  const key = ui.page + '|' + (ui.topic || '') + '|' + innerWidth + 'x' + innerHeight + '|' + (spot ? spot.left + ':' + spot.up : '') + '|' + b.className, cur = ui.askD || [0, 0];
  if (ui.askKey !== key) { ui.askKey = key; ui.askNew = Date.now() + 450; } // a page that has just opened is still laying itself out: it may choose again for a moment, then it stays
  else if (Date.now() > (ui.askNew || 0) && cur[1] <= Math.max(0, r.top - 8) && (ui.askBack /* back after hiding while they read down (phDock): the same place, as when scrolling */ || covers(cur[0], cur[1]) <= (ui.askN || 0))) { apply(); return; }
  // The first spot over nothing wins, its own side first. A page that is all list has none: then the first over no words and no
  // small button (once there is one, the rest are only asked if they are quite empty), and failing that the least bad one.
  const ks = Array.from({ length: Math.max(13, Math.floor(innerHeight / 52)) }, (x, i) => i * 26); let at = null, least = 1e6;
  for (const dx of spot && spot.left ? [left, 0] : [0, left]) { for (const k of spot ? [...ks, -26, -52, -78, -104, -130, -156] : ks) { const dy = up0 + k; if (dy < 0) continue; const n = covers(dx, dy, least < 50 ? 1 : least); if (n < least && (!n || least >= 50)) { least = n; at = [dx, dy]; } if (!n) break; } if (!least) break; }
  ui.askN = at ? least : 0;
  ui.askD = at || (spot ? [spot.left ? left : 0, up0] : [0, 0]); apply();
}
{ let t; const later = () => { clearTimeout(t); t = setTimeout(() => { try { askDodge(); } catch (e) { } }, 140); }; addEventListener('resize', later); { const draw2 = render; render = function () { const r = draw2.apply(this, arguments); setTimeout(later, 300); return r; }; } /* once more when a new page has settled */ try { new ResizeObserver(later).observe(document.body); } catch (e) { } } // and when the page grows or shrinks (a summary or picture arriving)
// A redraw of the same story leaves the page where it was (Sofia, 23 Dec 2026: "when i click on test me sometimes page jumps around").
// Every answer redraws the whole page, which shut the folds the student had opened, closed a test on another step and could add a
// line at the top; all of that moved what they were looking at. So the folds open again, and what was pressed (or the step at the
// top of the screen) goes back to the same height.
let storyTap = null; addEventListener('click', (e) => { const s = e.target && e.target.closest && e.target.closest('.story'), a = s && e.target.closest('.sitems, .squick, .sstep'); storyTap = s ? { id: a ? a.id : '', at: Date.now() } : null; /* no id: pressed above the steps, so the page just stays put */ }, true);
const storyFoldKeys = (root) => { const seen = {}; return [...root.querySelectorAll('details:not([id]):not(.fixwhyd)')].map(d => { const p = d.closest('[data-pk]'), s = d.closest('.sstep'), k = (s ? s.id : '') + '|' + (p ? p.dataset.pk : '') + '|' + d.className; seen[k] = (seen[k] || 0) + 1; return [d, k + '|' + seen[k]]; }); };
{ const draw = render; render = function () {
  const s0 = ui.page === 'Topics' && !ui.fresh && document.querySelector('.story'); if (!s0) return draw.apply(this, arguments);
  const n = s0.dataset.n, open = new Set(storyFoldKeys(s0).filter(x => x[0].open).map(x => x[1])), fresh = storyTap && Date.now() - storyTap.at < 1500, el = fresh ? storyTap.id && document.getElementById(storyTap.id) : [...s0.querySelectorAll('.sstep')].find(x => x.getBoundingClientRect().bottom > 80), id = el && el.id, y = el ? el.getBoundingClientRect().top : 0;
  const r = draw.apply(this, arguments), s1 = document.querySelector('.story'); if (!s1 || s1.dataset.n !== n) return r;
  if (open.size) storyFoldKeys(s1).forEach(([d, k]) => { if (open.has(k)) d.open = true; });
  const now = id && document.getElementById(id); if (now) { const dy = now.getBoundingClientRect().top - y; if (Math.abs(dy) > 1) window.scrollBy({ top: dy, behavior: 'instant' }); }
  return r;
}; }
// The optional locker is off for almost everyone, so its code comes in once Mess is open, not before (23 Dec 2026).
addEventListener('load', () => { const s = document.createElement('script'); s.src = 'js/locker.js'; document.head.append(s); });
// Matching with the student's own Anki (ankimatch.js) is not needed to open Mess, so it comes in just after. Everything that calls it copes without it.
addEventListener('load', () => osceLoad().then(() => { if (ui.page === 'Practice' && ui.mode === 'OSCE') render(); }, () => {}));
addEventListener('load', () => loadScript('js/ankimatch.js', () => typeof ankixBox === 'function').then(() => { if (/^(Practice|Topics)$/.test(ui.page)) render(); }, () => {}));
// So does the "Message us" form (mailpanel.js): until it is in, an email link is a plain email link.
addEventListener('load', () => loadScript('js/mailpanel.js', () => false).catch(() => {}));
// So do the weekly counts, off until the student says yes (uses.js).
addEventListener('load', () => loadScript('js/uses.js', () => typeof useRow === 'function').then(() => { if (/^(Today|Profile)$/.test(ui.page)) render(); }, () => {}));
// So does the "Clear" or "Got lost" tap at the end of a story (felt.js).
addEventListener('load', () => loadScript('js/felt.js', () => typeof feltHTML === 'function').then(() => { if (ui.page === 'Topics' && ui.topic) render(); }, () => {}));
// So do the student's own things on top of a topic page (yours.js), sooner when a topic is what opened.
{ const go = () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'js/yours.css'; const css = new Promise((ok, no) => { l.onload = ok; l.onerror = no; }); document.head.append(l); css.then(() => loadScript('js/yours.js', () => typeof yoBox === 'function')).then(() => { if (ui.page !== 'Topics' || !ui.topic) return; const top = scrollY < 9; render(); if (top) window.scrollTo(0, 0); /* it goes in above the story, which holds its place */ }, () => l.remove()); }; if (ui.page === 'Topics') go(); else addEventListener('load', go); }
// Learn's subjects as drawings that fill as you read, or a list (shelf.js); until it is in, the usual list is there.
{ const go = () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'js/shelf.css'; const css = new Promise((ok, no) => { l.onload = ok; l.onerror = no; }); document.head.append(l); css.then(() => loadScript('js/shelf.js', () => typeof shfLap === 'function')).then(() => { if (ui.page === 'Topics' && !ui.topic && !ui.ptopic) render(); }, () => l.remove()); }; if (ui.page === 'Topics') go(); else addEventListener('load', go); }
// "Goes with it" at the end of a story (goes.js); until it is in, the plain list of related topics is there.
addEventListener('load', () => loadScript('js/goes.js', () => typeof goesBox === 'function').then(() => { if (ui.page === 'Topics' && ui.topic) render(); }, () => {}));
// So does what follows a placement log: five minutes on it that evening (seen.js).
addEventListener('load', () => loadScript('js/seen.js', () => typeof seenOffer === 'function').then(() => { if (ui.page === 'Today' && db.seen) render(); }, () => {}));
