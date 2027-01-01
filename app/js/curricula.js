// Mess · curricula.js · Topics laid out by the student's own curriculum, with every section there.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).
//
// Mess has one topic web; a curriculum is a view onto it (assets/curricula.js). Pick yours and Topics
// shows its areas and items in its own words. Items Mess hasn't written yet still show, so nothing in the
// curriculum is missing: open one to have it taught, bring in your own notes, or make it one of your topics.

const CURS = typeof CURRICULA === 'object' && CURRICULA ? CURRICULA : {};
function curNow() { const c = db.profile.curriculum || ''; const id = Object.keys(CURS).find(k => CURS[k].exams && CURS[k].exams.test(c)); return id ? { id, ...CURS[id] } : null; }
const curItems = (cur) => Object.entries(cur.areas).flatMap(([area, list]) => list.map(([label, tops, part]) => ({ area, label, part: !!part, tops: (tops || []).filter(t => TOPICS.has(t)), pr: (tops || []).filter(t => !TOPICS.has(t) && PRACTICE.has(t)) })));
// An item counts as written when it points at a Mess topic, or the student has made it one of theirs.
const curTopicFor = (it) => it.tops[0] || (TOPICS.has(it.label) ? it.label : null);
// pr: "In practice" pages (screening, abortion law), which open differently; used when no topic page covers the item.
const curPageFor = (it) => curTopicFor(it) || it.pr[0] || null;
function curStats(cur) { const all = curItems(cur), has = all.filter(curPageFor), part = has.filter(x => x.part && (x.tops.length || x.pr.length)).length; return { all: all.length, done: has.length - part, part }; }

function curItemPage(cur, it) {
  return `<section class="tpage"><button class="tlink s" data-a="curback">← ${esc(it.area)}</button><h1 style="margin:8px 0 2px;font-size:clamp(28px,4vw,44px)">${esc(it.label)}</h1><div class="s m" style="margin-bottom:16px">${esc(cur.short)} · ${esc(it.area)}</div>
  <div class="card" style="max-width:640px"><p style="margin:0 0 6px"><b>Mess hasn't written notes for this yet.</b></p><p class="s m" style="margin:0 0 14px">It's on the ${esc(cur.name)} (${esc(cur.version)}), so it's here for you. Learn it now, bring in notes you already have, or make it one of your topics so everything you add links to it.</p>
  <div class="row"><button class="btn pri" data-a="curteach">✦ Teach me${teachHere() ? '' : ' ↗'}</button><button class="btn" data-a="lecopen">Bring in your notes</button><button class="btn" data-a="curmake">Make it one of my topics</button></div></div></section>`;
}
function curTopics(cur) {
  const q = (ui.tq || '').toLowerCase(), items = curItems(cur), areaNames = Object.keys(cur.areas), st = curStats(cur);
  const area = ui.carea && (areaNames.includes(ui.carea) || ui.carea === 'Drugs') ? ui.carea : areaNames[0], picked = area === ui.carea;
  const btn = (it) => { const t = curTopicFor(it); return t ? topicBtn(t, esc(it.label), it.part && it.tops.length ? ' <span class="m s">· partly</span>' : it.tops.length > 1 ? ` <span class="m s">· ${it.tops.length} topics</span>` : '', true, 'cbtn') : it.pr[0] ? topicBtn(it.pr[0], esc(it.label), it.part ? ' <span class="m s">· partly</span>' : '', true, 'cbtn').replace('data-a="topicopen"', 'data-a="practiceopen"') : `<button class="cbtn cunwritten" data-a="curopen" data-v="${esc(it.area + '\u0001' + it.label)}">${esc(it.label)} <span class="m s">· not written yet</span></button>`; };
  const list = area === 'Drugs' ? [...TOPICS.values()].filter(t => t.kind === 'd').sort((a, b) => a.name.localeCompare(b.name)).map(t => `<button data-a="topicopen" data-v="${esc(t.name)}">${esc(t.name)}</button>`).join('') : (cur.areas[area] || []).map(([label]) => items.find(x => x.area === area && x.label === label)).map(btn).join('');
  const found = q ? items.filter(it => it.label.toLowerCase().includes(q) && !curPageFor(it)) : [];
  // Written ones only, unless the student asks for the whole map (UKMLA lists over 400; most aren't written yet).
  const rk = (it) => { const t = curPageFor(it); return t ? topicRank(t) : 3; }; // finished first, then written, then being written, then not on Mess at all
  const listFor = (a) => (cur.areas[a] || []).map(([label]) => items.find(x => x.area === a && x.label === label)).filter(it => it && (ui.curAll || curPageFor(it))).sort((x, y) => rk(x) - rk(y)).map(it => Object.assign(new String(btn(it)), { ready: rk(it) === 0 }));
  return { area, areaNames, st, list, found, picked, listFor, ready: items.filter(it => rk(it) === 0).length, wrote: items.filter(it => rk(it) < 2).length };
}
// How much of the course Mess has written, with its source. brief: the count alone, for the computer page (lpages.js), whose lists show the rest.
const covLine = (cur, v, brief) => `<p class="s m ccov">${esc(cur.short)}: ${wroteSay(v.ready, v.wrote, v.st.all) || `Mess has written <b>${v.ready}</b> of ${v.st.all} conditions so far.`} ${brief ? '' : `${v.st.done + (v.st.part || 0) - v.wrote} more have a page you can add your own to while Mess writes them. `}<a href="${cur.source}" target="_blank" rel="noopener">Source ↗</a></p>`;
// Wrap the Topics page: same header, search and "Yours so far", but the areas and lists come from the curriculum.
{ const base = topics; topics = function () {
  const cur = curNow(); if (!cur || ui.tnew || (ui.topic && TOPICS.has(ui.topic)) || (ui.ptopic && PRACTICE.has(ui.ptopic))) return base();
  if (ui.citem) { const [a, l] = ui.citem.split('\u0001'), it = curItems(cur).find(x => x.area === a && x.label === l); if (it && !curPageFor(it)) return curItemPage(cur, it); ui.citem = null; if (it && !curTopicFor(it)) { ui.ptopic = it.pr[0]; return base(); } }
  const html = base(), v = curTopics(cur), q = (ui.tq || '').trim();
  const cov = covLine(cur, v);
  if (q) { if (!v.found.length) return html; const extra = `<div class="row" style="gap:6px;margin-top:10px"><span class="s m">On the ${esc(cur.short)}, not written yet:</span>${v.found.slice(0, 12).map(it => `<button class="tag big cunwritten" data-a="curopen" data-v="${esc(it.area + '\u0001' + it.label)}">${esc(it.label)}</button>`).join('')}</div>`; const i = html.lastIndexOf('</div>'); return i > 0 ? html.slice(0, i) + extra + html.slice(i) : html + extra; }
  // Conditions show the curriculum's own areas, all at once like the base page (topicIndex); Drugs and Beyond conditions are the base page's.
  const at = html.indexOf('<div class="tall'); if (at < 0) return html;
  if (topicView() !== 'c') return html.slice(0, at) + cov + html.slice(at);
  const phone = isPhone(), groups = v.areaNames.map((a, i) => { const l = v.listFor(a); return l.length ? topicGroup('cur-' + a, a, l.join(''), l.length, i, phone, l.filter(x => x.ready).length) : ''; }).join('');
  const left = v.st.all - v.st.done - (v.st.part || 0), more = left > 0 ? `<button class="tlink s curall" data-a="curall" aria-pressed="${!!ui.curAll}">${ui.curAll ? 'Show only what Mess has written' : `Also show the ${left} on the ${esc(cur.short)} with no page yet`}</button>` : '';
  return html.slice(0, at) + (phone ? '' : cov + more) + `<div class="tall${phone ? ' tphone' : ''}" id="tpanel" role="tabpanel" aria-labelledby="tv-c">${groups}</div>${phone ? topicKey() + cov + more : ''}<p class="s m" style="margin:8px 0 0">${esc(cur.licence)}</p>`;
}; }
Object.assign(act, {
  curall: () => { ui.curAll = !ui.curAll; render(); const b = document.querySelector('[data-a=curall]'); if (b) b.focus({ preventScroll: true }); },
  careaset: (v) => { ui.carea = v; ui.citem = null; render(); },
  curopen: (v) => { ui.citem = v; ui.topic = null; window.scrollTo(0, 0); render(); },
  curback: () => { ui.citem = null; render(); },
  curteach: () => { const cur = curNow(), [, l] = (ui.citem || '').split('\u0001'); if (!cur || !l) return; const q = 'Teach me ' + l + ' for the ' + cur.name + '. Use ' + cur.guidance + '. Start with the big idea, then build it step by step so each part explains the next: who gets it, what goes wrong, what that causes, how you prove it, what you do and why. Say where you are unsure.'; if (teachHere()) { ui.askOpen = true; render(); ask(q); } else openOwn(db.ownAI || 'Claude', buildPrompt(q)); },
  curmake: () => { const cur = curNow(), [a, l] = (ui.citem || '').split('\u0001'); if (!cur || !l) return; db.myTopics = db.myTopics || []; if (!TOPICS.has(l)) { db.myTopics.push({ name: l, kind: 'c', area: a, al: [], rel: [], drugs: [] }); syncMyTopics(db.myTopics); } save(); ui.citem = null; act.topicopen(l); toast('Added to your topics. Anything you write about ' + l + ' links here now.'); }
});
{ const g = act.go; act.go = (v) => { ui.citem = null; return g(v); }; }
document.addEventListener('change', (e) => { const d = e.target && e.target.dataset; if (!d || !e.target.value) return; const id = e.target.id; if ('careapick' in d) act.careaset(e.target.value); else if ('tareapick' in d) act.tareaset(e.target.value); else return; const s = document.getElementById(id); if (s) s.focus({ preventScroll: true }); }); // the redraw made a new picker: keep the keyboard on it
// Guidance follows the curriculum: Mess's AI prompts are written for UK students (NICE, BNF; the copy-and-paste
// prompts and the in-app ones say "where UK guidance matters, name the guideline"). For a student on
// another country's curriculum, they're rewritten on the way out to name that country and its own guidance.
function guideText(t) {
  const cur = curNow() || (courseCountry() ? { country: courseCountry() } : null); if (typeof t !== 'string' || !cur || !cur.country || cur.country === 'UK') return t;
  const g = cur.guidance || ('current national guidance in ' + cur.country);
  return t.replace(/\bUK (final-year )?medical student/g, (m, f) => 'medical student in ' + cur.country + (f ? ' (final year)' : ''))
    .replace(/\b(following|Follow|Use) (UK guidance \()?NICE(,| and)( the)? BNF\)?/g, (m, v) => v + ' ' + g)
    .replace(/\b(where|Where) UK guidance matters\b/g, (m, w) => w + ' ' + g + ' matters').replace(/\bper UK guidance\b/g, 'per ' + g)
    .replace(/\bfollowing NICE\b/g, 'following ' + g).replace(/\bUse UK spelling\.?\s*/g, '');
}
// ---------- "Not complete yet": which topics is topicPart in topics.js; how it is said and where a tap goes is here
// The one sentence every count uses. done: finished, wrote: with a story to read.
const wroteSay = (done, wrote, of) => ncOn() ? `<b>${done}</b> of ${of} conditions finished.${wrote > done ? ` ${wrote - done} more to read, not complete yet.` : ''}` : '';
const ncTag = (n) => topicPart(n) ? ' <button class="aiflag tnc" style="background:none;cursor:pointer" data-a="tncgo" title="See what is missing">Not complete yet</button>' : '';
act.tncgo = () => { if (!document.querySelector('.story') && storyHas(pageAt())) act.tview(); const pt = document.querySelector('.smust, .sfoot'); if (!pt) return; if (pt.closest('.lps') && pt.dataset.lsp && typeof lsShow === 'function') lsShow(pt.dataset.lsp, true);
  const el = document.querySelector('.smust, .sfoot'), h = el.querySelector('b, button'); el.scrollIntoView({ block: 'center' }); if (h) { if (h.matches('b')) h.tabIndex = -1; h.focus({ preventScroll: true }); } };
