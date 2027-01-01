// Mess · profile.js · Profile: you, the AI, looks, memory, backup.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

// ---------- colours
// How far apart two colours are to the eye (WCAG): words need 4.5, a symbol 3. Takes [r, g, b].
const colLum = (c) => { const [r, g, b] = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const colGap = (a, b) => { const x = colLum(a), y = colLum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
// Any colour a look can be written in (#hex or hsl) as [r, g, b].
function colRgb(s) {
  const n = /^#([0-9a-f]{6})/i.exec(s); if (n) return [0, 2, 4].map(i => parseInt(n[1].slice(i, i + 2), 16));
  const h = /^hsl\(([\d.]+),\s*([\d.]+)%,\s*([\d.]+)%\)/.exec(s); if (!h) return null;
  const l = h[3] / 100, a = h[2] / 100 * Math.min(l, 1 - l); return [0, 8, 4].map(k => { k = (k + h[1] / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); });
}
// Words on the main colour: white or near black, whichever is easier to read (black where neither quite is).
const onOf = (hex) => { const c = colRgb(hex), w = colGap(c, [255, 255, 255]), d = colGap(c, [17, 17, 17]); return w >= 4.5 ? '#FFFFFF' : d >= 4.5 ? '#111111' : '#000000'; };
// The main colour as words, symbols and lines on the page. A pale one (yellow, pink) is mixed with the text colour until it can be read there.
function markOf(c) {
  const [bg, sf, text, acc] = [c[0], c[1], c[3], c[5]].map(colRgb); if (!bg || !sf || !text || !acc) return c[5];
  const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k)), on = [bg, sf, mix(sf, acc, .16), mix(bg, acc, .16)];
  for (let k = 0; k < 1; k += .1) { const m = mix(acc, text, k); if (on.every(b => colGap(m, b) >= 4.5)) return k ? `rgb(${m.join()})` : c[5]; }
  return c[3];
}
// The highlight sits behind words, so a dark one is lightened until the quiet ones (hue h, 16% strong, 34% light) read on it.
function readHi(hi, h) { const f = (n) => { const k = (n + h / 30) % 12; return 255 * (.34 - .0544 * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }, q = [f(0), f(8), f(4)]; let c = colRgb(hi); if (colGap(c, q) >= 4.5 && colLum(c) > colLum(q)) return hi; for (let i = 0; i < 40 && (colGap(c, q) < 4.6 || colLum(c) < colLum(q)); i++) c = c.map(x => x + (255 - x) * .08); return '#' + c.map(x => Math.round(x).toString(16).padStart(2, '0')).join(''); }
function genTheme(hex, hi) { const n = parseInt(hex.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min; let h = 0; if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4; h = Math.round(h * 60 + 360) % 360; return ['hsl(' + h + ',30%,96%)', '#FFFFFF', 'hsl(' + h + ',25%,86%)', 'hsl(' + h + ',45%,12%)', 'hsl(' + h + ',16%,34%)', hex, onOf(hex), hi ? readHi(hi, h) : 'hsl(' + h + ',85%,86%)', '#FFC9B8', '#7A1405']; }
function colourFrom(text) { const extra = { mauve: '#915F6D', sage: '#7D9A7E', mustard: '#C99A1B', burgundy: '#6D1A36', rust: '#A9471D', terracotta: '#B85C38', emerald: '#0B7A55', lilac: '#A583C9', peach: '#E79B72', blush: '#C9788A', mint: '#2FA67F', sky: '#3D9BDA' }; const words = text.toLowerCase().trim(); const tries = [words.replace(/\s+/g, ''), ...words.split(/\s+/).reverse()]; const cv = document.createElement('canvas').getContext('2d'); for (const w of tries) { if (extra[w]) return extra[w]; if (typeof CSS !== 'undefined' && CSS.supports('color', w) && !/^(inherit|initial|unset|currentcolor|transparent|revert)$/.test(w)) { cv.fillStyle = '#000'; cv.fillStyle = w; const v = cv.fillStyle; if (/^#/.test(v)) return v; } } return null; }
const profileCard = () => pfCard() + buddyRow();
function pfCard() {
  const p = db.profile, nm = (p.name || '').trim(), F = [['name', 'Name', 'text', 'Your first name'], ['year', 'Year', ['1st year', '2nd year', '3rd year', '4th year', 'Final year']], ['uni', 'Uni', 'text', 'Where you study'], ['curriculum', 'Course', COURSES]];
  const field = ([k, l, kind, ph]) => { const v = p[k] || '', editing = ui.pEdit === k || !v; return `<div class="pfrow"><span class="s m pfl">${l}</span>${!editing ? `<span class="pfv">${esc(v)}</span><button class="icob lockbtn" style="margin:0;font-weight:500" data-a="pfedit" data-v="${k}" title="Edit ${l}" aria-label="Edit ${l}">${PEN}</button>` : Array.isArray(kind) ? `<div class="row" style="gap:5px;flex:1">${(v && !kind.includes(v) ? [...kind, v] : kind).map(o => `<button class="seg ${v === o ? 'on' : ''}" data-a="pfset" data-v="${k}|${esc(o)}">${esc(o)}</button>`).join('')}</div>` : `<div class="row" style="flex-wrap:nowrap;flex:1"><input class="f grow" id="pf-${k}" placeholder="${esc(ph)}" value="${esc(v)}" data-enter="pfsave" data-pfk="${k}"><button class="btn" data-a="pfsave" data-v="${k}">Save</button></div>`}</div>`; };
    return `<section class="pfcard"><div class="pfav" aria-hidden="true">${nm ? esc(nm[0].toUpperCase()) : '?'}</div><div style="flex:1;min-width:0">${F.map(field).join('')}</div></section>`;
}
// Every part of You, apart, so a phone can put each in a sheet of its own (js/phonerest.js). A computer shows them down one page.
function pfBits() {
  return {
    ai: () => `<section id="aisec" style="padding:20px 0;border-top:1px solid var(--line)"><h2>AI</h2>${aiNow()}${typeof odRow === 'function' ? odRow() : ''}${ui.aiFrom ? `<button class="btn" style="margin-top:12px" data-a="aiback">← Back to ${esc(ui.aiFrom)}</button>` : ''}</section>`,
    apps: () => ui.mcp ? '<div style="margin-bottom:18px"><h2>Your apps</h2><p class="s m">Connect email, calendars, files, notes and more.</p><button class="btn pri" data-a="appsopen">Connect apps</button></div>' : '',
    help: () => inClaude() ? '' : '<div style="margin-bottom:18px"><h2>Help</h2><p class="s m">How everything works, and how to install Mess.</p><div class="row"><a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="../help.html">Help guide</a><a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="mailto:hello@messmed.co.uk?subject=Mess">Message us</a><button class="btn" data-a="toolbox" data-v="moved">What moved</button><a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="../index.html">Mess website</a></div><p class="s m" style="margin:10px 0 0">Mess is free, with no ads, made by one student. <a class="tlink s" href="../kofi.html" target="_blank" rel="noopener">Keep Mess free ☕</a></p></div>',
    save: (warn) => `<h2>Backup</h2><p class="s m">Save everything to your computer, so it can't get lost. AI keys aren't included.</p>${warn}<div class="row"><button class="btn pri" data-a="backup">Download a backup</button><label class="btn" style="display:inline-flex;align-items:center;cursor:pointer">Restore a backup<input type="file" accept=".json" data-restore style="position:absolute;opacity:0;width:1px"></label>${beforeRestore() ? '<button class="btn" data-a="undorestore">Undo the restore</button>' : ''}<details class="dd"><summary class="btn">More</summary><div class="ddmenu" role="menu" style="left:0;right:auto">${db.reports.length ? `<button role="menuitem" data-a="reports"><b>Export ${db.reports.length} reports</b></button>` : ''}<span id="weekrows" role="none" style="display:contents">${weeksRow()}</span><button role="menuitem" data-a="wipe" style="color:var(--bad)"><b>Delete everything on this device</b><small>Your work, backups kept for Undo, AI keys and imported decks. Tap twice. It can't be undone.</small></button></div></details></div>`,
    // at the foot of You: see the tour or the opening film again (Sofia, 26 Dec 2026: "maybe option to replay rely small somewhere too settings").
    tour: `<p class="s meagain" style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px 20px;margin:18px 0 0"><button class="tlink s" data-a="tourstart">Show me around</button><button class="tlink s" data-a="seeintro">Replay the intro</button></p>`
  };
}
function profile() {
  const B = pfBits();
  return `<h1 style="font-size:clamp(40px,6vw,72px)">Make it yours</h1><p class="m" style="font-size:18px">Set Mess up your way. Type in a box and press Save.</p><p id="note" style="color:var(--mark);min-height:22px">${esc(ui.note)}</p>
  ${damagedRow()}${profileCard()}
  ${lookRow()}
  ${typeof rdRow === 'function' ? rdRow() : ''}
  ${B.ai()}
  <section style="padding:20px 0;border-top:1px solid var(--line)">${B.apps()}${profileInstall()}${offlineLine()}${B.help()}${typeof lockerRow === 'function' ? lockerRow() : ''}${B.save(spaceRow())}</section>${B.tour}`;
}
// Saved data Mess could not read when it opened (store.js keeps the text). Shown until the student deletes the copy.
function damagedRow() { const raw = typeof damagedGet === 'function' ? damagedGet() : ''; if (!raw) return ''; return `<div class="card damaged" role="status" style="margin:0 0 14px"><b style="font-weight:600">Mess could not read what was saved on this device.</b><p class="s m" style="margin:4px 0 10px">It started fresh so you can keep working, and kept a copy of the old data (${Math.max(1, Math.round(raw.length / 1024))} KB). Download it and send it to hello@messmed.co.uk if you want help getting it back. If you have a backup, Restore a backup brings it back now.</p><div class="row" style="gap:8px"><button class="btn sm pri" data-a="damageddl">Download the copy</button><button class="btn sm" data-a="damagedrm">${ui.damagedAsk ? 'Yes, delete it for good' : 'Delete the copy'}</button></div></div>`; }
async function backup() { const pics = await skAll(), deck = await akOut(); db.lastBackup = new Date().toISOString().slice(0, 10); save(); const out = { app: 'med-school-os', version: 1, data: db, ...(pics ? { sketches: pics } : {}), ...(deck ? { anki: deck } : {}) }; saveFile('mess-backup-' + db.lastBackup + '.json', JSON.stringify(out, null, 2)); if (ui.page === 'Today') render(); }
Object.assign(act, {
  sampleon: () => sampleOn(),
  sampleoff: () => sampleOff()
});
Object.assign(act, {
  lookset: (v) => { const [k, c] = v.split('|'); lookApply(k, c); },
  railstyle: (v) => { db.railPlain = v === 'plain'; save(); theme(); render(); },
  lookgo: () => { ui.todayEdit = false; go('Profile'); render(); setTimeout(() => { const el = document.getElementById('look'); if (el) el.scrollIntoView({ block: 'start' }); }, 0); },
  lookpreset: (v) => { db.theme = v; save(); theme(); render(); }
});
Object.assign(act, {
  togglepage: (v) => { db.pages[v] = db.pages[v] === false; save(); render(); },
});
Object.assign(act, {
  pname: () => { const t = val('pname'); if (!t) return; db.profile.name = t.split(/\s+/)[0]; save(); render(); },
  pfedit: (k) => { ui.pEdit = k; render(); const n = $('#pf-' + k); if (n) n.focus(); },
  pfset: (v) => { const i = v.indexOf('|'); db.profile[v.slice(0, i)] = v.slice(i + 1); ui.pEdit = null; save(); render(); },
  pfsave: (k) => { k = k || (document.activeElement && document.activeElement.dataset.pfk); if (!k) return; const v = val('pf-' + k); if (!v && !db.profile[k]) { needText('pf-' + k, 'Type it in first, then Save'); return; } /* an empty box clears what was saved */ db.profile[k] = k === 'name' ? v.split(/\s+/)[0] : v; ui.pEdit = null; save(); render(); },
  pabout: () => { const t = val('pabout'); if (!t) return; db.profile = readProfile(t, db.profile); const u = t.match(/\b(?:at|from)\s+([A-Z][\w'-]*(?:\s+[A-Z][\w'-]*)*)/); if (u) db.profile.uni = u[1]; save(); render(); },
  plook: (v) => { const t = v || val('plook'); if (!t) return; const named = /^(ward chart|bright green|sunset red|sunset|sunrise|ocean blue|midnight|mud green|black and white|dusk|forest)$/i.test(t.trim()), c0 = named ? null : colourFrom(t), th = c0 ? null : pickTheme(t); if (th) { db.theme = th; ui.note = ''; } else { const c = c0 || colourFrom(t); if (c) { db.theme = 'custom'; db.customColour = c; db.customHi = ''; ui.note = ''; } else ui.note = "I don't know that one. Try another word, or use Custom to pick it."; } theme(); save(); render(); },
});
Object.assign(act, {
  backup: backup,
  damageddl: () => { const raw = damagedGet(); if (raw) saveFile('mess-unreadable-data-' + new Date().toISOString().slice(0, 10) + '.txt', raw); },
  damagedrm: () => { if (!ui.damagedAsk) { ui.damagedAsk = true; render(); return; } ui.damagedAsk = false; try { localStorage.removeItem(KEY + '.damaged'); } catch (e) { } render(); },
  reports: () => { saveFile('mess-reports.json', JSON.stringify(db.reports, null, 2)); },
  wipe: () => { if (!ui.wipeAsk) { ui.wipeAsk = true; toast('Tap again to delete everything on this device.'); setTimeout(() => { ui.wipeAsk = false; }, 5000); return; } toast('Deleting…'); wipeAll().then(ok => { if (ok) return location.reload(); ui.page = 'intro'; render(); toast("Your work and keys are deleted, but the decks saved in this browser couldn't be. Close any other Mess tabs, then press Delete everything again."); }); }
});
const MAINS = [['#12264F', 'Navy'], ['#1F6B45', 'Green'], ['#0F6E6E', 'Teal'], ['#1D5FB8', 'Blue'], ['#5B2A86', 'Purple'], ['#A3232A', 'Red'], ['#111111', 'Black']];
const ACCENTS = [['#FFF27A', 'Yellow'], ['#FFD2B0', 'Peach'], ['#FFC4DA', 'Pink'], ['#DCCCFF', 'Lilac'], ['#C6E6FF', 'Sky'], ['#BFF0D4', 'Mint']];
function lookNow() { const t = THEMES[db.theme] || THEMES.clean; return db.theme === 'custom' && db.customColour ? [db.customColour, db.customHi || '#FFF27A'] : [t.c[5], t.c[7]]; }
// Bolder looks (Sofia, 6 Dec: "colours need to pop way more"). Same ten slots as data.js's THEMES:
// bg, surface, line, text, muted, acc, on, soft, warm, onwarm. tests/colours.test.js checks every pair people read.
Object.assign(THEMES, {
  electric: { name: 'Electric', c: ['#F3F5FF', '#FFFFFF', '#D9DFFB', '#0B1240', '#4A5280', '#2342E8', '#FFFFFF', '#DDFF4F', '#FFC9B8', '#7A1405'] },
  bubblegum: { name: 'Bubblegum', c: ['#FFF4F8', '#FFFFFF', '#F7D3E2', '#3A0A1F', '#7A4459', '#C8185F', '#FFFFFF', '#FFD3E5', '#FFE08A', '#4A2A00'] },
  tangerine: { name: 'Tangerine', c: ['#FFF6EE', '#FFFFFF', '#F6D9C2', '#33170A', '#76503B', '#C2410C', '#FFFFFF', '#FFE066', '#FFC9B8', '#7A1405'] },
  grape: { name: 'Grape', c: ['#F7F3FF', '#FFFFFF', '#E2D8FA', '#1E0E45', '#5A4C80', '#6A2BD8', '#FFFFFF', '#FFD84D', '#FFC9E0', '#5A0A2E'] },
  lagoon: { name: 'Lagoon', c: ['#F0FAF9', '#FFFFFF', '#CDEBE8', '#062A2B', '#3E6466', '#00737E', '#FFFFFF', '#FFE16B', '#FFC9B8', '#7A1405'] }
});
THEMES.clean.name = 'Mess';
const THEME_ORDER = ['clean', 'electric', 'bubblegum', 'tangerine', 'grape', 'lagoon', 'forest', 'sunrise', 'wake', 'mono', 'midnight', 'ocean', 'dusk', 'sunset', 'mud'];
// A tiny picture of the app in each look: the sidebar in its main colour, a page, a highlighted line and a button.
const lookMini = (c) => `<span class="lmini" aria-hidden="true" style="background:${c[0]}"><i style="background:${db.railPlain ? c[1] : c[5]};border-right:1px solid ${c[2]}"><b style="background:${c[7]}"></b></i><em><u style="background:${c[7]}"></u><s style="background:${c[2]}"></s><s style="background:${c[2]};width:60%"></s><small style="background:${c[5]}"></small></em></span>`;
function lookRow() {
  const [m, a] = lookNow(), own = (list, cur) => db.theme === 'custom' && /^#[0-9a-f]{6}$/i.test(cur) && !list.some(([c]) => c.toLowerCase() === cur.toLowerCase()), sw = (list, cur, k) => list.map(([c, n]) => `<button class="lsw ${cur.toLowerCase() === c.toLowerCase() ? 'on' : ''}" style="--c:${c}" data-a="lookset" data-v="${k}|${c}" aria-label="${n}" aria-pressed="${cur.toLowerCase() === c.toLowerCase()}" title="${n}"></button>`).join('') + `<label class="lsw lpick${own(list, cur) ? ' on' : ''}"${own(list, cur) ? ` style="background:${cur};${k === 'a' ? 'color:#0E1B33;text-shadow:none' : ''}"` : ''} title="${own(list, cur) ? 'Your colour. Tap to change it' : 'Any colour'}" aria-label="${own(list, cur) ? 'Your own colour, ' + cur + '. Change it' : 'Pick any colour'}"><input type="color" value="${/^#[0-9a-f]{6}$/i.test(cur) ? cur : '#888888'}" data-lookpick="${k}">+</label>`;
  const tiles = THEME_ORDER.filter(k => THEMES[k]).map(k => { const t = THEMES[k], on = db.theme === k; return `<button class="ltile ${on ? 'on' : ''}" data-a="lookpreset" data-v="${k}" aria-pressed="${on}">${lookMini(t.c)}<span>${esc(t.name)}</span></button>`; }).join('');
  const plain = !!db.railPlain;
  return `<section class="prow look" id="look"><h2 style="margin:0">Colours</h2><p class="s m" style="margin:4px 0 14px">${db.theme === 'custom' ? 'Your own mix. Pick a look to go back to one.' : 'Pick a look. It changes straight away, and you can change it back any time.'}</p>
  <div class="ltiles">${tiles}</div>
  <div class="lkrow"><span>Sidebar</span><div class="seg2" role="group" aria-label="Sidebar"><button class="seg ${plain ? '' : 'on'}" aria-pressed="${!plain}" data-a="railstyle" data-v="colour">In colour</button><button class="seg ${plain ? 'on' : ''}" aria-pressed="${plain}" data-a="railstyle" data-v="plain">Plain</button></div></div>
  <details class="lmix" ${db.theme === 'custom' ? 'open' : ''}><summary class="tlink s">Mix your own</summary><p class="s m" style="margin:0 0 10px">Main colour is ${plain ? 'the buttons' : 'the sidebar and buttons'}. Highlight marks whatever you've picked.</p><div class="lkrow"><span>Main colour</span><div>${sw(MAINS, m, 'm')}</div></div><div class="lkrow"><span>Highlight</span><div>${sw(ACCENTS, a, 'a')}</div></div></details></section>`;
}
function lookApply(k, c) { const [m, a] = lookNow(); db.theme = 'custom'; db.customColour = k === 'm' ? c : m; db.customHi = k === 'a' ? c : a; save(); theme(); render(); }

// Restoring replaces everything, so the work from just before is kept for 7 days and can be put back.
function beforeRestore() { try { const o = JSON.parse(localStorage.getItem(KEY + '.before') || 'null'); return o && o.db && Date.now() - new Date(o.d) < 7 * 864e5 ? o : null; } catch (e) { return null; } }
Object.assign(act, {
  undorestore: () => { const o = beforeRestore(); if (!o) return; db = cleanBackup(o.db); ui.oc = null; syncMyTopics(db.myTopics); save(); try { localStorage.removeItem(KEY + '.before'); } catch (e) {} theme(); ui.note = 'Put back what you had before the restore.'; render(); }
});

// Whether this device has Mess saved for use with no internet (the service worker's cache), said plainly (job 4 of
// claude/ask-and-ai-teardown.md). Checked on each visit to Profile until it is saved; nothing shows where the browser can't keep it.
function offlineLine(filling) {
  if (typeof caches === 'undefined' || !('serviceWorker' in navigator) || inClaude()) return '';
  if (!filling && ui.offline !== true && !ui.offlineBusy) { ui.offlineBusy = true; navigator.serviceWorker.getRegistration().then(g => !g ? 'none' : caches.keys().then(k => Promise.all(k.filter(x => /^mess-/.test(x)).map(x => caches.open(x).then(c => c.match('index.html'))))).then(r => r.some(Boolean))).catch(() => 'none').then(v => { ui.offlineBusy = false; ui.offline = v; const el = document.getElementById('offline'); if (el) el.outerHTML = offlineLine(true); }); } // fill in this line only: a full redraw would replace the restore file input. No worker registered (http, private windows): say nothing, as it will never save.
  if (ui.offline === undefined || ui.offline === 'none') return '<div id="offline"></div>';
  return `<div style="margin-bottom:18px" id="offline"><h2>Offline</h2><p class="s m">${ui.offline ? 'Saved for offline: Mess opens on this device with no internet.' : 'Not saved for offline yet. Mess saves itself on this device while it is open with a signal; check back in a minute.'}</p>${offlineListHTML(!ui.offline)}</div>`;
}
