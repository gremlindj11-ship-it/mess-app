// Mess · story.js · Understand view: a topic told as a story, in the order that builds understanding.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).
//
// Why: understanding beats memorising facts. The story gives the big idea first (Ausubel's advance
// organiser), builds each step on the one before (the illness script: who gets it → what goes wrong →
// what that causes → how you prove it → what you do and why), keeps steps short (Mayer's segmenting),
// and ends with what matters most. The reference headings are still one tap away for looking things up.

const STORY = typeof STORIES === 'object' && STORIES ? STORIES : {};
// Mess's own stories first, then any from packs the student added (labelled as such).
function storyGet(n) { if (STORY[n]) return STORY[n]; for (const p of (typeof packList === 'function' ? packList() : [])) { const s = (p.stories || {})[n]; if (s) return { ...s, status: 'From the pack ' + p.name + ' by ' + p.author + '. Check it against your own sources.' }; } return null; }
const storyHas = (n) => !!storyGet(n);
// Topics whose story and notes were taken offline on 26 Nov 2026 (they had been written from guidelines Mess may not
// use that way) and are being written again from open sources. The topic page says so instead of just looking empty.
// A name stops counting the moment Mess has a story for it again, so this list can be trimmed whenever.
const REWRITING = ['Pleural effusion', 'Atrial fibrillation', 'Asthma', 'Respiratory failure', 'COPD'];
const rewriting = (n) => REWRITING.includes(n) && !storyHas(n); // a story back from Mess, or one from a pack the student added, ends it

// Topic and drug names in a story become links, the first time each one appears. A name inside a
// different term isn't linked: "pulmonary hypertension" is not Hypertension.
// Nor is a topic whose name is also an everyday verb: "blood pressure falls" is not Falls, "it burns" is not Burns.
const LINK_NOT = ['Falls', 'Burns'];
let STORY_RE = null;
function storyLinkRe() {
  if (STORY_RE) return STORY_RE;
  const names = [...TOPICS.keys()].filter(x => x.length > 2 && !LINK_NOT.includes(x)).sort((a, b) => b.length - a.length).map(x => esc(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  STORY_RE = names.length ? new RegExp('(^|[^A-Za-z0-9&#])(' + names.join('|') + ')(?![A-Za-z0-9])', 'gi') : /$^/;
  return STORY_RE;
}
const SRC_TAIL = /\s*\[([^\]]{2,120})\]\s*$/, srcOf = (t) => (String(t || '').match(SRC_TAIL) || [])[1] || '', noSrc = (t) => String(t || '').replace(SRC_TAIL, '');
// Points were written when the button said "Full wording"; it is now a small plus (Sofia, 23 Dec 2026), so the words follow it here.
const PLUS_WORDS = [/\bin (?:the )?full wording\b/g, 'under the +'];
function storyText(t, self, seen) {
  let h = esc(t).replace(...PLUS_WORDS);
  // The source label at the end of a point ("[NHS]") stays in the data but is not drawn after the point: the page
  // reads clean, and every label is listed in the one Sources fold at the bottom (storySources). Sofia, 25 Nov 2026.
  const src = h.match(SRC_TAIL); if (src) h = h.slice(0, src.index);
  const not = [...h.matchAll(NOT_TOPIC)].map(x => [x.index, x.index + x[0].length]); // "respiratory depression" isn't Depression, "stroke volume" isn't Stroke
  h = h.replace(storyLinkRe(), (m, pre, name, at, all) => { if (not.some(([a, b]) => at + pre.length >= a && at + m.length <= b)) return m; if (/(pulmonary|portal|intracranial|ocular|idiopathic intracranial)\s+$/i.test(all.slice(Math.max(0, at - 30), at + pre.length))) return m; const real = [...TOPICS.keys()].find(k => esc(k).toLowerCase() === name.toLowerCase()); if (!real || real === self || seen.has(real)) return m; seen.add(real); return `${pre}<button class="slink" data-a="topicopen" data-v="${esc(real)}">${name}</button>`; });
  return h;
}
// A point is a string, or { t, why } where "why" says why it matters clinically (e.g. why ethnicity
// changes the first-line drug). Everyone gets the same facts; the why lines show by default in years
// 1 to 3 (and when no year is set), and fold away in later years. Anyone can switch them.
const ptT = (p) => typeof p === 'string' ? p : (p && p.t) || '';
const ptWhy = (p) => p && typeof p === 'object' ? p.why || '' : '';
const whyOn = () => db.whyOn !== undefined ? db.whyOn : !/^(4th|final)/i.test(db.profile.year || '');
// A point can also carry "full": the whole recommendation, one tap away, when "t" is a shorter version of it.
const ptFull = (p) => p && typeof p === 'object' && typeof p.full === 'string' ? p.full : '';
// A step can carry one table: { cap, head: [..], rows: [[..]], src }. Every cell is plain text and is escaped.
function storyTable(tb, n, seen) {
  if (!tb || !Array.isArray(tb.head) || !Array.isArray(tb.rows) || tb.head.length < 2 || tb.head.length > 4) return '';
  const rows = tb.rows.filter(r => Array.isArray(r) && r.length === tb.head.length).slice(0, 12); if (!rows.length) return '';
  // On phones each row becomes a card (styles.css), so every cell carries its column name; the roles keep it a table for screen readers.
  return `<div class="stable"><table role="table">${tb.cap ? `<caption>${esc(String(tb.cap))}</caption>` : ''}<thead role="rowgroup"><tr role="row">${tb.head.map(h => `<th scope="col" role="columnheader">${esc(String(h))}</th>`).join('')}</tr></thead><tbody role="rowgroup">${rows.map(r => `<tr role="row">${r.map((c, i) => i ? `<td role="cell" data-label="${esc(String(tb.head[i]))}">${storyText(String(c), n, seen)}</td>` : `<th scope="row" role="rowheader" data-label="${esc(String(tb.head[0]))}">${storyText(String(c), n, seen)}</th>`).join('')}</tr>`).join('')}</tbody></table>${typeof tb.rule === 'string' && tb.rule.trim() ? `<p class="srule"><b>The rule:</b> ${storyText(tb.rule.slice(0, 400), n, seen)}</p>` : ''}</div>`;
}
// A step can carry one diagram: { cap, steps: [{ t } | { ask, paths: [{ if, then }] }], src }. It reads top to bottom:
// a box, an arrow, the next box. A question lists its answers under it, each with what follows. Plain text, escaped.
function storyFlow(f, n, seen) {
  if (!f || !Array.isArray(f.steps)) return '';
  const steps = f.steps.filter(x => x && (typeof x.t === 'string' || (typeof x.ask === 'string' && Array.isArray(x.paths)))).slice(0, 8); if (steps.length < 2) return '';
  // One line runs down the page; a question is a diamond on it (Sofia, 23 Dec 2026: "the flow chart thing messy"). Answers with the
  // same result share it. An answer with nowhere of its own to go says so, instead of an arrow pointing at nothing.
  const ask = (x) => {
    const groups = []; x.paths.filter(p => p && typeof p.if === 'string').slice(0, 4).forEach(p => { const then = typeof p.then === 'string' ? p.then : '', g = then && groups.find(y => y.then === then); if (g) g.ifs.push(p.if); else groups.push({ ifs: [p.if], then }); });
    const wide = groups.some(g => g.ifs.length > 1 || g.ifs[0].length > 14);
    return `<div class="sfq">${storyText(x.ask, n, seen)}</div><div class="sfpaths${wide ? ' wide' : ''}">${groups.map(g => `<div class="sfpath">${g.ifs.length > 1 ? `<ul class="sfif">${g.ifs.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : `<b class="sfif">${esc(g.ifs[0])}</b>`}${g.then ? `<span class="sfthen">${storyText(g.then, n, seen)}</span>` : '<span class="sfon">Carry on down</span>'}</div>`).join('')}</div>`;
  };
  return `<figure class="sflow">${f.cap ? `<figcaption>${esc(String(f.cap))}</figcaption>` : ''}<ol>${steps.map(x => typeof x.t === 'string' ? `<li class="sfstep">${storyText(x.t, n, seen)}</li>` : `<li class="sfstep sfask">${ask(x)}</li>`).join('')}</ol></figure>`;
}
// Understand / link / memorise (Sofia, 12 Dec 2026; strip A picked 11:59): a story point can carry learn = { k: 'u' | 'l' | 'm' }.
// u: it can be worked out, and `why` is the reason, in an agreed row's own words. l: it hooks onto something else, `hook`.
// m: nothing to hang it on, unless a checked trick helps. The help sits open right under its own point (Sofia, 23 Dec 2026: "can
// barely see this as useful when doing the story"): two lines, a plus for the rest. No words to show, nothing shown; no count
// bar at the top. The same words show once in a story.
const LEARN = { u: ['Why this makes sense', 'M5 0h2v2h-2zM5 10h2v2h-2zM0 5h2v2h-2zM10 5h2v2h-2zM2 2h2v1h-1v1h-1zM8 2h2v2h-1v-1h-1zM2 8h1v1h1v1h-2zM9 8h1v2h-2v-1h1zM4 3h4v1h1v4h-1v1h-4v-1h-1v-4h1zM5 5v2h2v-2z'], l: ['Hook it onto something you know', 'M2 2h4v1h-4zM1 3h1v3h-1zM6 3h1v1h-1zM2 6h2v1h-2zM8 5h2v1h-2zM10 6h1v3h-1zM5 8h1v1h-1zM6 9h4v1h-4zM4 4h1v1h1v1h1v1h1v1h-1v-1h-1v-1h-1v-1h-1z'], m: ['A way to remember it', 'M5 0h2v3h-2zM5 9h2v3h-2zM0 5h3v2h-3zM9 5h3v2h-3zM4 4h4v4h-4zM2 2h1v1h-1zM9 2h1v1h-1zM2 9h1v1h-1zM9 9h1v1h-1z'] };
const ptLearn = (p) => p && typeof p === 'object' && p.learn && typeof p.learn === 'object' && LEARN[p.learn.k] ? p.learn : null;
const learnIco = (k, sz) => `<svg class="lpx" viewBox="0 0 12 12" width="${sz || 16}" height="${sz || 16}" shape-rendering="crispEdges" aria-hidden="true"><path fill="var(--k)" d="${LEARN[k][1]}"/></svg>`;
const AID_LONG = 130; // about two lines of a story
function learnTag(p, n, seen) {
  const l = ptLearn(p); if (!l) return ''; const trick = learnTrick(p), own = l.k === 'u' ? l.why : l.k === 'l' ? l.hook : '', txt = trick ? trick.text : typeof own === 'string' ? own.trim() : '';
  if (!txt || seen.has('aid:' + txt)) return ''; seen.add('aid:' + txt);
  const at = trick ? null : learnWhere(txt, n, p), see = at ? `<button class="tlink s lsee" data-a="learnsee" data-v="${at[1]}|${at[2]}|${esc(at[0])}">${at[0] === n ? 'Show me where' : 'Show me in ' + esc(at[0])}</button>` : '';
  return `<div class="saido k-${l.k} rdignore">${learnIco(l.k, 26)}<div class="saidt"><b>${LEARN[l.k][0]}</b><span class="saidw">${trick ? esc(txt) : storyText(txt, n, seen)}</span></div>${see || txt.length > AID_LONG ? `<details class="dd saidm">${plusSum('Show all of it')}${see}</details>` : ''}</div>`;
}
// "Show me where" (Sofia, 15 Dec 2026): a reason or a hook is another point's own words, in this story or another one. So the
// tag can take you to that sentence and light it up. Points are matched by their words (letters and digits only), because the
// built story keeps the wording and not the row number. A point never points at itself. The index is made once, on first use.
const learnKey = (t) => { const w = noSrc(t).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); let h = 5381; for (let i = 0; i < w.length; i++) h = ((h << 5) + h + w.charCodeAt(i)) >>> 0; return w ? h.toString(36) : ''; };
let LEARN_IX = null;
function learnIndex() {
  const names = Object.keys(STORY); if (LEARN_IX && LEARN_IX.size0 === names.length) return LEARN_IX;
  LEARN_IX = new Map(); LEARN_IX.size0 = names.length;
  for (const n of names) { let steps = []; try { steps = storySteps(STORY[n]) || []; } catch (e) { } steps.forEach((st, k) => { for (const p of [...((st && st.pts) || []), ...((st && st.more) || [])]) { const pk = learnKey(ptT(p)); if (!pk) continue; if (p && typeof p === 'object' && p.r != null) LEARN_IX.set('r:' + n + '#' + p.r, [[n, k, pk]]); for (const key of new Set([pk, learnKey(ptFull(p))])) if (key) { const a = LEARN_IX.get(key); if (a) a.push([n, k, pk]); else LEARN_IX.set(key, [[n, k, pk]]); } } }); }
  return LEARN_IX;
}
// Since 15 Dec 2026 the content build also writes where a reason or hook comes from: learn.at = [{ n, row }], with r: row on
// each point. That is exact, so it is used first; the wording match is the fallback for stories built before that.
function learnWhere(txt, n, p) {
  const ix = learnIndex(), me = learnKey(ptT(p)), notMe = (x) => !(x[0] === n && x[2] === me), l = ptLearn(p);
  for (const a of (l && Array.isArray(l.at) ? l.at : [])) { if (!a || typeof a.n !== 'string') continue; const hit = (ix.get('r:' + a.n + '#' + a.row) || []).filter(notMe)[0]; if (hit) return hit; }
  const all = (ix.get(learnKey(txt)) || []).filter(notMe); return all.find(x => x[0] === n) || all[0] || null;
}
// A "just remember" point can carry a checked memory trick: learn.trick = { text, words }. The fold shows the trick, and while it
// is open the words it is about are marked in the sentence (first place each one appears, never inside a tag).
const learnTrick = (p) => { const l = ptLearn(p), t = l && l.k === 'm' && l.trick; return t && typeof t === 'object' && typeof t.text === 'string' && t.text.trim() ? { text: t.text, words: (Array.isArray(t.words) ? t.words : []).filter(w => typeof w === 'string' && w.trim()).slice(0, 8) } : null; };
function learnMark(html, p) {
  const t = learnTrick(p); if (!t || !t.words.length) return html; let parts = html.split(/(<[^>]+>)/);
  for (const w of t.words) { const e = esc(w), low = e.toLowerCase(); for (let i = 0; i < parts.length; i += 2) { const at = parts[i].toLowerCase().indexOf(low); if (at < 0) continue; parts[i] = parts[i].slice(0, at) + '\u0001' + parts[i].slice(at, at + e.length) + '\u0002' + parts[i].slice(at + e.length); break; } }
  return parts.join('').replace(/\u0001/g, '<span class="lmark">').replace(/\u0002/g, '</span>');
}
act.learnsee = (v) => {
  const m = /^(\d+)\|([a-z0-9]+)\|([\s\S]+)$/.exec(String(v || '')); if (!m) return; const k = +m[1], pk = m[2], n = m[3];
  const find = () => { const root = storyDom(n), st = root && root.querySelector('#sstep' + k); return st ? st.querySelector('li[data-pk="' + pk + '"]') : null; };
  const from = document.activeElement && document.activeElement.closest ? document.activeElement.closest('.story li[data-pk]') : null;
  let el = find(), moved = false;
  if (!el) { moved = true; if (ui.stepAt) { ui.stepAt = null; ui.stepFrom = null; if (typeof stepPaint === 'function') stepPaint(); } if (ui.page !== 'Topics') go('Topics'); act.topicopen(n); el = find(); }
  if (!el) return;
  for (let d = el.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) d.open = true;
  document.querySelectorAll('.lhit').forEach(x => x.classList.remove('lhit')); document.querySelectorAll('.lback').forEach(x => x.remove());
  const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches;
  el.classList.add('lhit'); clearTimeout(ui.lhitT); ui.lhitT = setTimeout(() => el.classList.remove('lhit'), window.MESS_LHIT_MS || 9000); el.tabIndex = -1; el.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); try { el.focus({ preventScroll: true }); } catch (e) { }
  if (!moved && from && from !== el && from.isConnected) { const b = document.createElement('button'); b.className = 'tlink s lback'; b.type = 'button'; b.textContent = 'Back to where you were'; b.onclick = () => { b.remove(); el.classList.remove('lhit'); from.tabIndex = -1; from.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); try { from.focus({ preventScroll: true }); } catch (e) { } }; el.appendChild(b); }
};
// A fold inside the story opens from a small plus, no words (Sofia, 23 Dec 2026: "just have it as a plus or arrow maybe? not as
// distracting less words"). The words are its label for a screen reader and on hover.
const DEEPER = '<summary class="tlink s">Go deeper\u00a0▾</summary>'; // in words: a lone plus under every step told a stranger nothing (Sofia, 31 Dec 2026)
const plusSum = (label) => `<summary class="xp" aria-label="${label}" title="${label}"></summary>`;
const ptHTML = (p, n, seen) => `<li data-pk="${learnKey(ptT(p))}">${learnMark(storyText(ptT(p), n, seen), p)}${ukSoft(p, n)}${ptFull(p) ? `<details class="dd ddinline sfull">${plusSum('Full wording')}<span class="sfulltext">${storyText(ptFull(p), n, seen)}</span></details>` : ''}${ptWhy(p) && whyOn() ? `<span class="swhy"><b>Why it matters:</b> ${storyText(ptWhy(p), n, seen)}</span>` : ''}${learnTag(p, n, seen)}</li>`;
// Stories built from open sources (content/open/<topic>/) say what no open source covered, with where to read it,
// and list every source with the credit its licence asks for. Mess's own stories only: a pack can't add links here.
const httpsOk = (u) => typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u);
function storyGaps(n, s) {
  if (!STORY[n] || !Array.isArray(s.gaps) || !s.gaps.length) return null;
  const gs = s.gaps.filter(g => g && g.t), linkOk = (u) => httpsOk(u) && !outSite(u), urls = [...new Set(gs.map(g => linkOk(g.url) ? g.url : ''))], one = urls.length === 1 && urls[0];
  if (!gs.length) return null;
  return { n: gs.length, html: `<p class="s m" style="margin:0 0 6px">Mess only writes from sources that allow it. Read these in the guidance your course uses${one ? `: <a class="rlink" href="${esc(one)}" target="_blank" rel="noopener">where to read them ↗</a>` : ''}.</p><ul>${gs.map(g => `<li>${esc(String(g.t))}${!one && linkOk(g.url) ? ` <a class="rlink" href="${esc(g.url)}" target="_blank" rel="noopener">Where to read it ↗</a>` : ''}</li>`).join('')}</ul>` };
}
// What a student could be unsafe without and this story does not teach yet (23 Dec 2026): named at the top, not at the end.
const storyMust = (n, s) => STORY[n] && Array.isArray(s.must) && s.must.length ? `<div class="smust s"><b>Not in here yet, and you need it</b><ul>${s.must.map(t => `<li>${esc(String(t))}</li>`).join('')}</ul><p>Look these up in the guidance your course uses.</p></div>` : '';
function storySources(n, s) {
  const own = !!STORY[n]; // a pack's story lists its labels too, but can't add credit lines or links here
  // Every label in the story, in reading order, with the point it belongs to.
  const rows = [], add = (where, t, src) => { const lab = src || srcOf(t); if (lab) rows.push([where, noSrc(t), lab]); };
  add('The big idea', s.idea || '');
  (s.steps || []).forEach((st) => { if (!st || !st.h) return; for (const p of [...(st.pts || []), ...(st.more || [])]) { add(st.h, ptFull(p) || ptT(p)); }
    if (st.table && st.table.src) add(st.h, 'Table: ' + (st.table.cap || ''), String(st.table.src)); if (st.flow && st.flow.src) add(st.h, 'Diagram: ' + (st.flow.cap || ''), String(st.flow.src));
    if (st.table && Array.isArray(st.table.rows)) for (const r of st.table.rows) if (Array.isArray(r)) for (const c of r) add(st.h, String(c)); });
  (s.remember || []).forEach(r => add('If you remember nothing else', r));
  const credits = own && Array.isArray(s.sources) ? s.sources.filter(x => x && x.t) : [];
  // A story without credit lines (written before open sources) lists each source once, by its label without the paragraph number.
  const names = credits.length ? [] : [...new Set(rows.map(r => r[2].split(/;\s*/)).flat().map(l => l.replace(/\s+\d+(\.\d+)+.*$/, '').trim()).filter(Boolean))];
  if (!credits.length && !names.length) return null;
  let last = null;
  return { n: credits.length || names.length, own: own && credits.length > 0, html: `<ul class="s">${credits.map(x => `<li>${esc(String(x.t))}${httpsOk(x.url) && !outSite(x.url) ? ` <a class="rlink" href="${esc(x.url)}" target="_blank" rel="noopener">Open ↗</a>` : ''}</li>`).join('')}${names.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    ${rows.length ? `<details class="dd ddinline strace"><summary class="tlink s">Which source each point comes from (${rows.length}) ▾</summary><dl class="s">${rows.map(r => `${r[0] !== last ? `<dt>${esc(last = r[0])}</dt>` : ''}<dd>${esc(r[1])} <span class="ssrc">${esc(r[2])}</span></dd>`).join('')}</dl></details>` : ''}` };
}
// The end of a story: one quiet line of small links, each opening its own panel under the line (Sofia, 6 Dec: "things to
// click on at the end… why a huge box"). Sources, how it was checked (Mess's open stories only) and what no open source
// covered. One panel open at a time; it stays open when the page redraws (ui.sfoot).
const STORY_CHECKED = 'Every point is checked against its source by two AI models. No doctor has checked it.';
function storyFoot(n, s) {
  const src = storySources(n, s), gaps = storyGaps(n, s), parts = [];
  if (src) parts.push(['src', `Sources (${src.n})`, 'ssources', src.html]);
  if (src && src.own) parts.push(['chk', 'How this was checked', 'schecked', `<p class="s" style="margin:0">${STORY_CHECKED}</p>`]);
  if (gaps) parts.push(['gaps', `Not covered here (${gaps.n})`, 'sgaps', gaps.html]);
  if (!parts.length) return '';
  const on = ui.sfoot && ui.sfoot.n === n ? ui.sfoot.v : '';
  return `<div class="sfoot"><p class="sfootrow">${parts.map(([v, t]) => `<button class="tlink s" data-a="sfoot" data-v="${v}" aria-expanded="${on === v}" aria-controls="sfp-${v}">${esc(t)} ▾</button>`).join('<span class="sfootdot" aria-hidden="true">·</span>')}</p>${parts.map(([v, t, c, h]) => `<div class="sfootp ${c}" id="sfp-${v}" role="region" aria-label="${esc(t)}"${on === v ? '' : ' hidden'}>${h}</div>`).join('')}</div>`;
}
act.sfoot = (v) => {
  const n = pageAt(), open = !(ui.sfoot && ui.sfoot.n === n && ui.sfoot.v === v); ui.sfoot = open ? { n, v } : null;
  document.querySelectorAll('.sfootrow [data-a="sfoot"]').forEach(b => b.setAttribute('aria-expanded', String(open && b.dataset.v === v)));
  document.querySelectorAll('.sfootp').forEach(p => { p.hidden = !(open && p.id === 'sfp-' + v); });
};
function storyHTML(t) {
  const n = t.name, s = storyGet(n), seen = new Set(), steps = (s.steps || []).filter(x => x && x.h && Array.isArray(x.pts)).map(x => ({ ...x, src0: x, pts: x.pts.filter(ptT), more: (x.more || []).filter(ptT) }));
  const testAt = t.kind === 'p' ? -1 : (t.kind === 'd' ? TEACH_D : TEACH_C).findIndex(x => x[0] === 'Test me');
  return `<div class="story" data-n="${esc(n)}">
    ${typeof rdBtn === 'function' ? `<div class="srd">${typeof aaBtn === 'function' ? aaBtn() : ''}${rdBtn()}${typeof shareBtn === 'function' && !(TOPICS.get(n) || {}).mine ? shareBtn() : ''}</div>` : ''}${predTop(n, s)}${s.idea ? `<p class="sidea">${storyText(s.idea, n, seen)}</p>` : ''}${ukIdea(n)}${steps.some(st => [...st.pts, ...(st.more || [])].some(ptWhy)) ? `<p class="s" style="margin:-6px 0 14px"><button class="tlink" data-a="whytoggle" aria-pressed="${whyOn()}">${whyOn() ? 'Hide why each point matters' : 'Show why each point matters'}</button></p>` : ''}
    ${storyBack(n, steps)}<ol class="ssteps">${steps.map((st, k) => `${k && st.bridge ? `<li class="sbridge" aria-hidden="true"><span>↓</span> ${esc(st.bridge)}</li>` : ''}<li class="sstep${fixHere(n, k) ? ' sfix' : ''}" id="sstep${k}">${fixHere(n, k) ? fixNoteHTML(n, k) : fixPast(n, k)}<h2><span class="snum">${k + 1}</span>${esc(st.h)}${typeof sugBtn === 'function' ? sugBtn(n, 'story.' + (k + 1), 'step') : ''}</h2><ul class="nlist">${st.pts.map(p => ptHTML(p, n, seen)).join('')}</ul>${storyFlow(st.flow, n, seen)}${storyTable(st.table, n, seen)}${predReveal(n, s, k)}${(st.more || []).length ? `<details class="dd ddinline smore">${DEEPER}<ul class="nlist">${st.more.map(p => ptHTML(p, n, seen)).join('')}</ul></details>` : ''}${ukStep(n, (s.steps || []).indexOf(st.src0))}${readMoreHTML(st)}${typeof stepItemsHTML === 'function' ? stepItemsHTML(n, k) : ''}${typeof stepNoteHTML === 'function' ? stepNoteHTML(n, k) : ''}${lookAny() ? lookAt(n, st.h) : ''}</li>`).join('')}</ol>
    ${(s.remember || []).length ? `<div class="sremember"><h3>If you remember nothing else</h3><ol>${s.remember.map(r => `<li>${storyText(ptT(r), n, seen)}${ukSoft(r, n)}</li>`).join('')}</ol></div>` : ''}${typeof storyEndHTML === 'function' ? storyEndHTML(n) : ''}
    <div class="row" style="margin-top:18px">${testAt >= 0 ? `<button class="btn" data-a="tteach" data-v="${testAt}">✦ Test me${teachHere() ? '' : ' ↗'}</button>` : ''}</div>${storyMust(n, s)}
    ${s.status ? `<p class="s m" style="margin:14px 0 0">${esc(s.status)}</p>` : ''}${storyFoot(n, s)}${t.kind === 'p' ? '' : topicChat(n)}
  </div>`;
}
// A step's optional "Read more" (1 to 3 links, each already checked against content/rights.json by the builder). The link text
// is the page's own name, never a bare "read more", so a screen reader's list of links still makes sense. https only.
function readMoreHTML(st) {
  const l = (Array.isArray(st && st.read_more) ? st.read_more : []).filter(x => x && typeof x.t === 'string' && x.t.trim() && typeof x.url === 'string' && /^https:\/\/[^\s"'<>]+$/.test(x.url)).slice(0, 3);
  return l.length ? `<p class="s sreadmore"><span class="m">Read more:</span> ${l.map(x => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.t.slice(0, 120))} ↗</a>`).join('<span class="m" aria-hidden="true"> · </span>')}</p>` : '';
}
// Opened again partway through: one link to where you were (each story keeps its own place, db.storyAt).
function storyBack(n, steps) {
  const at = db.storyAt && typeof db.storyAt === 'object' ? db.storyAt[n] : 0, k = Number.isInteger(at) ? at : 0; if (k < 1 || k >= steps.length) return '';
  return `<p class="storyback"><button class="tlink" data-a="storyjump" data-v="${k}">Carry on from step ${k + 1}: ${esc(steps[k].h)} ↓</button></p>`;
}
act.storyjump = (v) => { ui.noPlace = null; const el = document.getElementById('sstep' + (+v)); if (el) { el.scrollIntoView({ block: 'start' }); try { el.querySelector('h2').setAttribute('tabindex', '-1'); el.querySelector('h2').focus({ preventScroll: true }); } catch (e) { } } };
// Swap the topic page's reading area for the story; the side column (drugs, links, cards, questions) stays.
{ const base = topicPage; topicPage = function (t) {
  const html = base(t); if (!t || ui.tfedit === t.name || !storyHas(t.name)) return html;
  const a = html.indexOf('<div class="tgrid"><div style="min-width:0">'), b = html.indexOf('<aside class="tside">'); if (a < 0 || b < 0) return html;

  // Beside the story: where you are in it and your note on that step (storyside in steps.js). What was there (related topics, your
  // cases, cards) comes after the story instead, where it is what to do next.
  const e = html.indexOf('</aside>', b) + 8; if (e < 8 || typeof storySide !== 'function') return html.slice(0, a) + '<div class="tgrid"><div style="min-width:0">' + storyHTML(t) + topicAdd(t.name) + '</div>\n  ' + html.slice(b);
  return html.slice(0, a) + '<div class="tgrid sgrid">' + storySide(t.name) + '<div style="min-width:0">' + storyHTML(t) + topicAdd(t.name) + html.slice(b, e).replace('class="tside"', 'class="tside tafter"') + '</div>\n  ' + html.slice(e);
}; }
Object.assign(act, {
  whytoggle: () => { db.whyOn = !whyOn(); save(); render(); }
});

// ---------- The page bundle: what is on this page, in Mess's own words, with where it came from
// One function for everything that hands the page to an AI: the ? (now), the no-AI prompt, highlight to ask and the
// connector (later). Plan and sources: claude/ask-and-ai-teardown.md, sections 3 and 4.
// Hard rule: frozen guideline wording (NICE, BTS, SIGN, GOLD) never goes into a bundle. bundleOpen() fails closed:
// if any one of its checks does not hold, or anything about the story is an odd shape, there is no bundle and the ?
// behaves as it did before. The checks, in order of how much they are relied on:
//   1. the story was in stories.js before frozen.js ran, and is still word for word what it was then (openmark.js);
//   2. it has credit lines, which only a story built from open sources has, and none names a frozen body;
//   3. every point names its source, and no tag anywhere is a frozen or link-only one (a deny list, so the weakest).
const BUNDLE_MAX = 2400, BUNDLE_IDEA_MAX = 400, BUNDLE_CREDITS_MAX = 1200;
const FROZEN_TAG = /\b(NICE|BTS|SIGN|GOLD|BNF|CKS)|\b(nice|bts|bnf|cks)\b|\bsign[-_ ]?\d|\bgold[-_ ]?(\d|report|guideline|strategy)|\b(NG|CG|TA|QS|PH|KTT|HST|DG|IPG|MTG|ES)[-_ ]?\d{1,4}\b|\b(ng|cg|qs)[-_ ]?\d{1,4}\b|british thoracic|scottish intercollegiate|global initiative for (chronic )?obstructive|national institute for health and care/;
const frozenTag = (t) => { const x = String(t || ''); return FROZEN_TAG.test(x) || FROZEN_TAG.test(x.toLowerCase()); };
const FROZEN_URL = /nice\.org\.uk|brit-thoracic\.org\.uk|thorax\.bmj\.com|sign\.ac\.uk|goldcopd\.org/i;
const bundlePts = (s) => storySteps(s).flatMap(st => [...st.pts, ...(Array.isArray(st.more) ? st.more : [])].map(ptT)).filter(Boolean);
function bundleOpen(n) {
  try {
    const s = STORY[n]; // Mess's own stories only: a pack's story is of unknown origin, so it stays out
    if (!s || typeof OPEN_AT_LOAD === 'undefined' || !OPEN_AT_LOAD.get(n) || OPEN_AT_LOAD.get(n) !== JSON.stringify(s)) return false;
    const credits = Array.isArray(s.sources) ? s.sources.filter(x => x && x.t) : [];
    if (!credits.length || credits.some(x => frozenTag(x.t) || FROZEN_URL.test(String(x.t) + ' ' + String(x.url || '')))) return false;
    if (!storySteps(s).length) return false;
    if ([s.idea || '', ...(Array.isArray(s.remember) ? s.remember : [])].some(t => frozenTag(srcOf(t)))) return false; // the big idea and the last list are Mess's own summaries, so they carry no tag; a frozen one is still refused
    return bundlePts(s).every(t => { const tag = srcOf(t); return !!tag && !frozenTag(tag); });
  } catch (e) { return false; }
}
// The story on screen right now, if it is this topic's (the page can be mid-change, in the editor or in the reference view).
const storyDom = (n) => { const el = document.querySelector('.story'); return el && el.dataset.n === n && el.querySelector('.sstep') ? el : null; };
// The step being read: the one the selection sits in, else the first step down the page that is at least half on
// screen (half of the step, or half of the screen for a long one). If none is, the one with the most of the screen.
function storyStepAt(root) {
  const sel = typeof getSelection === 'function' ? getSelection() : null, an = sel && !sel.isCollapsed && sel.anchorNode, el = an && (an.nodeType === 1 ? an : an.parentElement), inStep = el && el.closest && el.closest('.story .sstep');
  if (inStep && root.contains(inStep)) return +inStep.id.slice(5) || 0;
  let most = 0, best = 0; for (const x of root.querySelectorAll('.sstep')) { const r = x.getBoundingClientRect(), seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0), k = +x.id.slice(5) || 0; if (seen > 0 && seen >= Math.min(r.height, innerHeight) / 2) return k; if (seen > best) { best = seen; most = k; } } return most;
}
// o.k: a step to use instead of the one on screen. o.sel: selected text (highlight to ask fills this in later).
function pageBundle(o = {}) {
  try {
    if (ui.page !== 'Topics' || !pageAt() || !bundleOpen(pageAt())) return null;
    const n = pageAt(), root = storyDom(n); if (!root) return null;
    const s = STORY[n], steps = storySteps(s), k = Math.max(0, Math.min(Number.isInteger(o.k) ? o.k : storyStepAt(root), steps.length - 1)), st = steps[k];
    const pts = []; let len = 0, cut = false;
    for (const [p, deeper] of [...st.pts.map(p => [p, false]), ...(Array.isArray(st.more) ? st.more : []).map(p => [p, true])]) { const raw = ptT(p), t = noSrc(raw); if (!t) continue; if (len + t.length > BUNDLE_MAX) { cut = true; continue; } pts.push({ t, src: srcOf(raw), deeper }); len += t.length; }
    if (!pts.length) return null;
    const credits = []; let cl = 0, more = false; for (const x of s.sources.filter(x => x && x.t)) { const t = String(x.t); if (cl + t.length > BUNDLE_CREDITS_MAX) { more = true; continue; } credits.push({ t, url: httpsOk(x.url) ? x.url : '' }); cl += t.length; }
    const guess = predOk(s) && !predState()[n]; // a guess-first question they have not answered: its answer is in these points
    return { topic: n, k, step: String(st.h), steps: steps.length, idea: noSrc(s.idea || '').slice(0, BUNDLE_IDEA_MAX), points: pts, cut, credits, moreCredits: more, guess, sel: String(o.sel || '').slice(0, 400) };
  } catch (e) { return null; }
}
// The bundle as plain text for a model.
function bundleText(b, notify = true) {
  return `the topic ${b.topic}, step ${b.k + 1} of ${b.steps}: "${b.step}".\nThe big idea of the page: ${b.idea}\nMess's points for this step, each with its source in brackets:\n${b.points.map(p => '- ' + p.t + ' [' + p.src + ']' + (p.deeper ? ' (go deeper)' : '')).join('\n')}${b.cut ? '\n(More points on this step were left out for length.)' : ''}\nSources: ${b.credits.map(c => c.t).join(' | ')}${b.moreCredits ? ' | (more are listed on the page)' : ''}${b.guess ? '\nThis page opens with a guess-first question they have not answered yet. Do not give its answer away unless they ask for it.' : ''}${b.sel ? '\nThey selected this text: "' + aiOut(b.sel, false) + '"' : ''}`;
}
const BUNDLE_RULE = ' If their question is about this page, answer from Mess\'s points for this step first. If you add anything that is not in those points, say plainly that it is not from Mess\'s page and that they should check it.';
// The two lines under "Ask or search" that say where the ? thinks you are. Redrawn after every render and on scroll,
// so they always name the step that would be sent.
function askWhere() {
  const el = document.getElementById('askwhere'); if (!el) return;
  const bn = pageBundle(), html = bn ? esc(' · step ' + (bn.k + 1) + ', ' + bn.step) + (aiReady() ? `<div id="askfrom">Answers start from this step's ${bn.points.length} point${bn.points.length === 1 ? '' : 's'}.</div>` : '') : '';
  if (el.innerHTML !== html) el.innerHTML = html;
}

// ---------- Fix a mistake from anywhere
// Students get things wrong in other question banks, on the ward and in teaching. On Today they type (or paste)
// what tripped them up, and Mess opens the story step that explains it. Built from how the best do it, then
// revised after Fable's review (claude/fable-review-2.md):
// - "What was the right answer?" is weighted above a pasted stem, because stems are mostly the patient story;
// - matching is BM25 over the story's steps, with field boosts (heading > bridge > points > deeper > why), an
//   abbreviation table and light stemming, in two stages: the condition, then the step. Offline, no AI;
// - a wrong match is worse than none, so the top step opens with two alternatives and "none of these";
// - the card is built from Mess's step (its points and why lines), not the pasted question;
// - an optional cause, only for questions, and each cause changes what Mess does (error-log practice; the
//   commonest real cause, "familiar but couldn't work it out", gets an explain card);
// - steps remember mistakes (like AMBOSS Learning Radar); Stats shows the commonest cause; undo removes it all.
// Patient details are removed first. All of it stays on the device.
const storySteps = (s) => (s.steps || []).filter(x => x && x.h && Array.isArray(x.pts));
const fixHere = (n, k) => !!(ui.fixAt && ui.fixAt.n === n && ui.fixAt.k === k);
const missLog = () => Array.isArray(db.missLog) ? db.missLog : (db.missLog = []);
const FIX_FROM = [['q', 'A question'], ['ward', 'The ward'], ['teach', 'Teaching']];
const FIX_WHY = [
  ['never', 'Never knew it', 'The story is open at the step that teaches it, and there’s a flashcard for tomorrow.'],
  ['recall', 'Knew it, couldn’t recall it', 'A flashcard for tomorrow, so it comes back before you forget it again.'],
  ['familiar', 'Looked familiar, couldn’t work it out', 'Your card asks you to explain the reasoning, not just recall the fact. This is the commonest cause of wrong answers.'],
  ['two', 'Down to two, picked the wrong one', 'Your card asks what tells the right answer apart from the one you picked.'],
  ['misread', 'Misread what was asked', 'Your knowledge was fine, so no card. Read the last line first, and pull out ages, timings and numbers before the options.'],
  ['bad', 'The question was wrong', 'No card. Check it against the sources on this step. If Mess agrees with what you chose, the question may be out of date: report it to the question bank.']
];
const FIX_OLD = { know: 'never', forgot: 'recall', trap: 'two', slip: 'misread' };
const fixReason = (e) => FIX_OLD[e.reason] || e.reason || '';
const fixShort = (t, n = 160) => t.length > n ? t.slice(0, n - 3).trim() + '…' : t;
const dayLabel = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

// Words: lower case, abbreviations expanded, light stemming so "exacerbations" meets "exacerbation".
const FIX_ABBR = { o2: 'oxygen', sats: 'saturations', spo2: 'saturations oxygen', co2: 'carbon dioxide hypercapnia', abg: 'arterial blood gas', vbg: 'venous blood gas', niv: 'non-invasive ventilation', bipap: 'non-invasive ventilation', ltot: 'long-term oxygen', abx: 'antibiotics', ics: 'inhaled corticosteroid', laba: 'long-acting beta agonist', lama: 'long-acting muscarinic antagonist', saba: 'short-acting beta agonist', fev1: 'fev1 spirometry', fvc: 'fvc spirometry', cxr: 'chest x-ray', ecg: 'ecg electrocardiogram', mi: 'myocardial infarction', pe: 'pulmonary embolism', aki: 'acute kidney injury', ckd: 'chronic kidney disease', bp: 'blood pressure', hr: 'heart rate', rr: 'respiratory rate', dx: 'diagnosis', mx: 'management', ix: 'investigations', sx: 'symptoms', tx: 'treatment', hx: 'history', pred: 'prednisolone steroid', steroids: 'steroid corticosteroid', a1at: 'alpha-1 antitrypsin', aat: 'alpha-1 antitrypsin', iv: 'intravenous', po: 'oral' };
const FIX_STOP = new Set('the and for was how why not too but its are you can did has had who use got one two all any about after again also because been being could does doing done from have into just know like make more most much need only other over should some than that their them then there these they this thought what when where which while with would wrong answer question said asked didn gave forgot today patient picked chose instead right correct year old man woman male female presents presenting history following best next likely most which'.split(' '));
const fixStem = (w) => { if (w.length < 6) return w.replace(/s$/, ''); for (const x of ['ations', 'ation', 'ising', 'izing', 'ing', 'ness', 'ment', 'ies', 'es', 's', 'ed']) if (w.endsWith(x) && w.length - x.length >= 4) return w.slice(0, -x.length); return w; };
const fixWords = (t) => String(t).toLowerCase().replace(/\[[^\]]*\]/g, ' ').replace(/[^a-z0-9%.\-]+/g, ' ').split(/\s+/).flatMap(w => { w = w.replace(/^[.\-]+|[.\-]+$/g, ''); return FIX_ABBR[w] ? FIX_ABBR[w].split(' ') : [w]; }).filter(w => w.length > 2 && !FIX_STOP.has(w)).map(fixStem);

// Stage 1, the condition: count topic mentions, the right answer weighted 3 times the stem. Topics with a story win ties.
function fixTopic(stem, right) {
  const score = {}; [[right, 3], [stem, 1]].forEach(([t, w]) => { if (!t) return; topicsIn(t).forEach(n => { const c = topicRe.filter(x => x[1] === n).reduce((a, [re]) => a + (String(t).match(new RegExp(re.source, 'gi')) || []).length, 0) || 1; score[n] = (score[n] || 0) + c * w; }); });
  return Object.keys(score).sort((a, b) => (score[b] + (storyHas(b) ? .5 : 0)) - (score[a] + (storyHas(a) ? .5 : 0)))[0] || null;
}
// Stage 2, the step: BM25 over the story's steps, fields boosted.
const FIX_FIELDS = [['h', 3], ['bridge', 1.5], ['pts', 1], ['more', .7], ['why', .5]];
function fixRank(n, stem, right) {
  const s = storyGet(n); if (!s) return [];
  const steps = storySteps(s), docs = steps.map(st => ({ h: fixWords(st.h), bridge: fixWords(st.bridge || ''), pts: fixWords(st.pts.map(ptT).join(' ')), more: fixWords((st.more || []).map(ptT).join(' ')), why: fixWords([...st.pts, ...(st.more || [])].map(ptWhy).join(' ')) }));
  const nameWords = new Set(fixWords(n)), q = {};
  [[right, 2], [stem, 1]].forEach(([t, w]) => fixWords(t || '').forEach(x => { if (!nameWords.has(x)) q[x] = Math.max(q[x] || 0, w); }));
  const N = docs.length, avg = {}; FIX_FIELDS.forEach(([f]) => { avg[f] = docs.reduce((a, d) => a + d[f].length, 0) / N || 1; });
  const has = (d, w) => FIX_FIELDS.some(([f]) => d[f].includes(w));
  return docs.map((d, k) => {
    let sc = 0; Object.entries(q).forEach(([w, wq]) => { const df = docs.filter(x => has(x, w)).length; if (!df) return; const idf = Math.log(1 + (N - df + .5) / (df + .5));
      FIX_FIELDS.forEach(([f, boost]) => { const tf = d[f].filter(x => x === w).length; if (tf) sc += wq * boost * idf * tf * 2.2 / (tf + 1.2 * (.25 + .75 * d[f].length / avg[f])); }); });
    return { k, score: sc };
  }).filter(r => r.score > 0).sort((a, b) => b.score - a.score);
}
// The points in a step that best match, with their why lines, for the card's back.
function fixPoints(n, k, stem, right) {
  const st = storySteps(storyGet(n))[k]; if (!st) return [];
  const q = new Set([...fixWords(right || ''), ...fixWords(stem || '')]);
  const all = [...st.pts, ...(st.more || [])].filter(ptT).map(p => ({ t: ptT(p), why: ptWhy(p), sc: fixWords(ptT(p) + ' ' + ptWhy(p)).filter(w => q.has(w)).length }));
  const hit = all.filter(p => p.sc).sort((a, b) => b.sc - a.sc).slice(0, 2);
  return (hit.length ? hit : all.slice(0, 2)).map(p => ({ t: p.t, why: p.why }));
}
// When nothing names the condition (a vignette usually doesn't), search every story's steps instead.
const storyNames = () => [...new Set([...Object.keys(STORY), ...(typeof packList === 'function' ? packList() : []).flatMap(p => Object.keys(p.stories || {}))])].filter(storyHas);
// No condition named: the story that shares the most of their words, a word few stories use counting for more. One step that
// says one of the words over and over is not enough (1 Jan 2027: "oxygen" sent a COPD question to Anaphylaxis).
function fixGuess(stem, right) {
  const q = {}; [[right, 2], [stem, 1]].forEach(([t, w]) => fixWords(t || '').forEach(x => { q[x] = Math.max(q[x] || 0, w); }));
  const all = storyNames().map(n => ({ n, has: new Set(storySteps(storyGet(n)).flatMap(st => fixWords([st.h, st.bridge || '', ...[...st.pts, ...(st.more || [])].map(ptT)].join(' ')))) }));
  const df = {}; Object.keys(q).forEach(w => { df[w] = all.filter(x => x.has.has(w)).length; });
  return all.map(x => ({ n: x.n, step: (fixRank(x.n, stem, right)[0] || { score: 0 }).score, score: Object.keys(q).reduce((a, w) => a + (x.has.has(w) ? q[w] * Math.log(1 + all.length / df[w]) : 0), 0) }))
    .filter(x => x.score > 0).sort((a, b) => b.score - a.score || b.step - a.step);
}
function fixFind(stem, right) {
  let n = fixTopic(stem, right);
  if (!n) { const best = fixGuess(stem, right).find(x => x.step >= 3); if (best) n = best.n; }
  if (!n) return null;
  if (!storyHas(n)) return { n, ranked: [], hit: false };
  const ranked = fixRank(n, stem, right); return { n, ranked: ranked.slice(0, 3).map(r => r.k), hit: ranked.length > 0 };
}

function fixNoteHTML(n, k) {
  const e = missLog().find(x => x.id === ui.fixAt.id); if (!e) return '';
  const r = fixReason(e), why = FIX_WHY.find(w => w[0] === r), steps = storySteps(storyGet(n)), qs = fixQs(n).length;
  const alts = (e.alts || []).filter(a => a !== k && steps[a]);
  return `<div class="sfixnote"><p style="margin:0 0 6px"><b>What you got wrong:</b> ${esc(fixShort(e.text))}</p>${e.right ? `<p style="margin:0 0 6px"><b>Right answer:</b> ${esc(fixShort(e.right, 200))}</p>` : ''}
  <p class="s" style="margin:0 0 8px">${alts.length ? 'Not this step? ' + alts.map(a => `<button class="tlink" data-a="fixstep" data-v="${a}">${esc(steps[a].h)}</button>`).join(' · ') + ' · ' : ''}<button class="tlink" data-a="fixnone">None of these</button></p>
  ${e.from === 'q' ? `<details class="dd ddinline fixwhyd"${ui.fixWhyOpen ? ' open' : ''}><summary class="tlink s">${why ? 'Why: ' + esc(why[1]) + ' · change ▾' : 'Why did you get it wrong? (optional) ▾'}</summary><div class="fixwhy" role="group" aria-label="Why did you get it wrong?">${FIX_WHY.map(([v, l]) => `<button class="seg ${r === v ? 'on' : ''}" aria-pressed="${r === v}" data-a="fixwhy" data-v="${v}">${l}</button>`).join('')}</div></details>` : ''}${why ? `<p class="s" style="margin:6px 0 0">${esc(why[2])}</p>` : e.card ? '<p class="s" style="margin:6px 0 0">There’s a flashcard for tomorrow, made from this step.</p>' : ''}
  <div class="row" style="gap:6px;margin-top:10px"><button class="btn sm" data-a="fixai">✦ Ask AI about it${teachHere() ? '' : ' ↗'}</button>${qs ? `<button class="btn sm" data-a="fixqs" data-v="${esc(n)}">Practise ${qs} ${qs === 1 ? 'question' : 'questions'} on this</button>` : ''}<button class="tlink s" data-a="fixundo">Undo</button></div></div>`;
}
// Steps you've got wrong before carry a quiet mark, newest first.
function fixPast(n, k) { const e = missLog().find(x => x.n === n && x.k === k); return e ? `<p class="spast s">You got this wrong on ${esc(dayLabel(e.d))}: ${esc(fixShort(e.right || e.text, 120))}</p>` : ''; }
const fixQs = (n) => typeof allQs === 'function' ? qsFor(n) /* the topic page's own rule: a question written for another topic isn't one of this one's */.sort((a, b) => !!a.warm - !!b.warm) : [];
// The commonest cause so far, once there are a few, with its tip (shown in How it’s going).
function fixPattern() {
  const done = missLog().filter(fixReason); if (done.length < 3) return null;
  const c = {}; done.forEach(x => { const r = fixReason(x); c[r] = (c[r] || 0) + 1; }); const [r, k] = Object.entries(c).sort((a, b) => b[1] - a[1])[0], w = FIX_WHY.find(x => x[0] === r);
  return w ? { label: w[1], k, of: done.length, tip: w[2].replace(/^(Your knowledge was fine, so no card\. |No card\. )/, '') } : null;
}
function fixBox() {
  return `<section aria-label="Got something wrong?" class="tsec fixbox"><button class="xsec" data-a="secoff" data-v="fix" aria-label="Remove this section">×</button><h2>Got something wrong today?</h2>${fixForm()}</section>`;
}
function fixForm() { // also in the + sheet on a phone's Home (phonehome.js)
  const from = ui.fixFrom || 'q';
  return `<p class="s m" style="margin:-4px 0 10px">Mess opens the step that explains it and makes you a flashcard for tomorrow.</p>
  <div class="ssrange fixfrom" role="group" aria-label="Where was it?">${FIX_FROM.map(([v, l]) => `<button class="seg ${from === v ? 'on' : ''}" aria-pressed="${from === v}" data-a="fixfrom" data-v="${v}">${l}</button>`).join('')}</div>
  <div class="fixin"><input class="f" id="fixin" maxlength="3000" aria-label="${from === 'q' ? 'What tripped you up? You can paste the question' : 'What did you get wrong or see?'}" placeholder="${from === 'q' ? 'What tripped you up? Or paste the question' : from === 'ward' ? 'e.g. gave high-flow oxygen to a COPD patient' : 'e.g. didn’t know why spirometry ratio matters'}" data-enter="fixgo">${from === 'q' ? '<input class="f" id="fixright" maxlength="400" aria-label="What was the right answer? (optional)" placeholder="The right answer (optional)" data-enter="fixgo">' : ''}<button class="btn" data-a="fixgo">Explain it</button></div>`;
}
const fixStep = (e) => { const s = storyGet(e.n); return s && e.k >= 0 ? storySteps(s)[e.k] : null; };
function fixCardText(e) {
  const st = fixStep(e), r = fixReason(e), pts = e.pts || [], what = e.right ? '“' + fixShort(e.right, 140) + '”' : 'what you got wrong';
  const back = (pts.length ? pts.map(p => p.t.replace(/\s*\[[^\]]+\]\s*$/, '') + (p.why ? '\nWhy: ' + p.why : '')).join('\n\n') : (e.right || '')) + (st ? '\n(' + e.n + ': ' + st.h + ')' : '');
  const place = st ? e.n + ', ' + st.h.toLowerCase() : e.n;
  const front = r === 'familiar' ? 'Explain the reasoning (' + place + '): why is ' + what + ' right?' : r === 'two' ? 'You were down to two (' + place + '). What tells ' + what + ' apart from the option you picked?' : e.right ? place + ': why is it ' + what + '?' : place + ': you got this wrong: “' + fixShort(e.text, 120) + '”. What’s right, and why?';
  return { front, back };
}
function fixCard(e) {
  if (['misread', 'bad'].includes(fixReason(e))) return fixDropCard(e);
  if (!e.pts || !e.pts.length) { if (!e.right) return; }
  const { front, back } = fixCardText(e), c = (db.cards || []).find(x => x.id === e.card);
  if (c) { c.f = front; c.b = back; return; }
  if (addCard(front, back, 'Got wrong', e.n)) { const nc = db.cards[db.cards.length - 1]; nc.due = Date.now() + 864e5; e.card = nc.id; }
}
const fixDropCard = (e) => { if (e.card) { db.cards = (db.cards || []).filter(c => c.id !== e.card); e.card = ''; } };
// 9 Dec 2026 (Sofia: "shouldn't we just make it so Mess does that"): a wrong answer in Practise finds the story step that
// explains it and makes a flashcard from that step's own checked lines, by itself. Only Mess's own stories (never a
// pack's, never AI text). No step found, no card: the question's own "Make a flashcard" stays. The same question missed
// again keeps its one card. Undo is right there.
function autoFix(Q) {
  if (!Q || !Array.isArray(Q.opts)) return null;
  const right = String(Q.opts[Q.a] || ''), text = qxText(Q) || '';
  const old = missLog().find(x => x.auto && x.text === text); if (old) { if (!old.card || !(db.cards || []).some(c => c.id === old.card)) { old.card = ''; if (db.autoCard) fixCard(old); } return old; }
  // A question written for a step knows its step. Any other question is matched to a step the way "Got something wrong" does.
  let n = null, k = -1, alts = [];
  if (Q.item) { n = STORY[Q.item.n] ? Q.item.n : null; k = n && typeof stepOf === 'function' ? stepOf(n, Q.item.step) : -1; }
  else {
    n = [Q.tp, Q.topic].find(x => x && STORY[x]) || null;
    if (!n) { const f = fixFind(text, right); n = f && f.hit && STORY[f.n] ? f.n : null; }
    const ranked = n ? fixRank(n, text, right) : []; if (ranked.length) { k = ranked[0].k; alts = ranked.slice(1, 3).map(r => r.k); }
  }
  if (!n || k < 0) return null;
  const line = Q.item && typeof missLine === 'function' ? missLine(n, k, missWant(Q)) : null, pts = line && line.k === k ? [{ t: line.t, why: '' }] : fixPoints(n, k, text, right); if (!pts.length) return null;
  const e = { id: 'm' + Date.now(), d: new Date().toISOString(), text, right, from: 'q', auto: true, n, k, alts, pts, reason: '', card: '' };
  // Sofia 20:48: "should be optional". Finding the step always happens; the card is made by itself only when the student
  // has switched that on (db.autoCard), otherwise one tap makes it from the same checked lines.
  if (db.autoCard) fixCard(e); missLog().unshift(e); db.missLog = missLog().slice(0, 200); return e;
}
function autoFixHTML(q) {
  { const Q = pool()[q.i], h = Q && Q.item && typeof missHTML === 'function' ? missHTML(Q, q.fix && q.fix.i === q.i ? missLog().find(x => x.id === q.fix.id) : null) : ''; if (h) return h; } // a question written for a step (steps.js)
  const e = q.fix && q.fix.i === q.i && missLog().find(x => x.id === q.fix.id), st = e && fixStep(e); if (!st) return '';
  const on = !!db.autoCard;
  return `<div class="autofix" role="status"><span class="didtag">Mess found this</span><p style="margin:0 0 4px"><b>The step that explains it:</b> ${esc(e.n)}, ${esc(st.h)}</p><p class="s m" style="margin:0 0 10px">${e.card ? 'A flashcard made from that step comes back tomorrow.' : 'Make a flashcard from that step and it comes back tomorrow.'}</p><div class="row" style="gap:8px;align-items:center"><button class="btn sm" data-a="afopen">Open the step</button>${e.card ? '<button class="tlink s" data-a="afundo">Undo the card</button>' : '<button class="btn sm" data-a="afcard">Make the flashcard</button>'}<button class="afauto tlink s" data-a="afauto" aria-pressed="${on}">${on ? '✓ Always making the card' : 'Always make the card'}</button></div><p class="s m afsay">${on ? AF_ON : AF_OFF}</p></div>`;
}
const fixEntry = () => ui.fixAt && missLog().find(x => x.id === ui.fixAt.id);
const fixScrollTo = (k) => setTimeout(() => { const el = document.getElementById('sstep' + k); if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 60);
Object.assign(act, {
  fixfrom: (v) => { ui.fixFrom = v; render(); },
  afopen: () => { const q = ui.q, e = q && q.fix && missLog().find(x => x.id === q.fix.id); if (!e || e.k < 0) return; ui.fixAt = { n: e.n, k: e.k, text: e.text, id: e.id }; ui.fixWhyOpen = false; act.topicopen(e.n); fixScrollTo(e.k); },
  afcard: () => { const q = ui.q, e = q && q.fix && missLog().find(x => x.id === q.fix.id); if (!e || e.card) return; fixCard(e); if (e.card) q.carded = q.i; save(); render(); },
  afauto: () => { db.autoCard = !db.autoCard; const q = ui.q, e = q && q.fix && missLog().find(x => x.id === q.fix.id); if (db.autoCard && e && !e.card) { fixCard(e); if (e.card) q.carded = q.i; } save(); render(); sayNow(db.autoCard ? AF_ON : AF_OFF); },
  afundo: () => { const q = ui.q, e = q && q.fix && missLog().find(x => x.id === q.fix.id); if (!e) return; fixDropCard(e); if (q.carded === q.i) q.carded = -1; save(); render(); toast('Card removed.'); },
  fixgo: () => {
    const raw = val('fixin'), rawR = val('fixright') || ''; if (!raw && !rawR) return needText('fixin', 'Type or paste what you got wrong first.');
    const text = intakeIn(raw || rawR, 3000).replace(/\s+/g, ' ').trim(), right = raw && rawR ? intakeIn(rawR, 400).replace(/\s+/g, ' ').trim() : '', from = ui.fixFrom || 'q'; if (!text) return;
    db.missed = [fixShort(right || text), ...(db.missed || []).filter(x => x !== fixShort(right || text))].slice(0, 30);
    const f = fixFind(text, right);
    if (!f) { save(); const q = 'I got this wrong (or saw it) today: "' + text + '".' + (right ? ' The right answer was: "' + right + '".' : '') + ' Explain it so I understand it: the big idea first, then why the right answer is right, the clue that decides it, and one rule to remember. Say where you are unsure.'; if (teachHere()) { ui.askOpen = true; render(); ask(q); } else openOwn(db.ownAI || 'Claude', buildPrompt(q)); return; }
    const k = f.hit ? f.ranked[0] : -1;
    const e = { id: 'm' + Date.now(), d: new Date().toISOString(), text, right, from, n: f.n, k, alts: f.ranked.slice(1), pts: k >= 0 ? fixPoints(f.n, k, text, right) : [], reason: '', card: '' };
    if (k >= 0) fixCard(e);
    missLog().unshift(e); db.missLog = missLog().slice(0, 200);
    ui.fixAt = k >= 0 ? { n: f.n, k, text, id: e.id } : null; ui.fixWhyOpen = false; save(); act.topicopen(f.n);
    if (k >= 0) fixScrollTo(k);
    toast(!storyHas(f.n) && rewriting(f.n) ? 'The story for ' + f.n + ' is being rewritten from open sources, so here is its topic page. No flashcard was made.' : !storyHas(f.n) ? 'Mess hasn’t written a story for ' + f.n + ' yet, so here are its notes.' : k < 0 ? 'Here’s the story for ' + f.n + '. Mess couldn’t tell which step, so start from the top.' : 'This step should explain it. Not right? Pick another just above it.');
  },
  fixstep: (v) => { const e = fixEntry(); if (!e) return; const k = +v; e.alts = [e.k, ...(e.alts || []).filter(a => a !== k)].slice(0, 2); e.k = k; e.pts = fixPoints(e.n, k, e.text, e.right); fixCard(e); ui.fixAt.k = k; save(); render(); fixScrollTo(k); },
  // None of these: a content gap. The card keeps their own right answer, if they gave one.
  fixnone: () => { const e = fixEntry(); if (!e) return; e.k = -1; e.gap = true; e.pts = []; if (e.right) fixCard(e); else fixDropCard(e); ui.fixAt = null; save(); window.scrollTo(0, 0); render(); toast('Noted as a gap in Mess’s notes.' + (e.card ? ' Your right answer is a flashcard for tomorrow.' : '')); },
  fixwhy: (v) => { const e = fixEntry(); if (!e) return; e.reason = fixReason(e) === v ? '' : v; ui.fixWhyOpen = false; fixCard(e); save(); render(); },
  fixundo: () => {
    const e = fixEntry(); if (!e) return;
    fixDropCard(e); db.missLog = missLog().filter(x => x !== e); db.missed = (db.missed || []).filter(x => x !== fixShort(e.right || e.text));
    ui.fixAt = null; save(); go('Today'); toast('Undone. Nothing was kept.');
  },
  fixai: () => {
    const e = fixEntry(), st = e && fixStep(e); if (!st) return;
    if (STORY[e.n] && typeof bundleOpen === 'function' && !bundleOpen(e.n)) return toast('This story isn\'t one Mess can send to an AI. Ask about it in your own words.'); // Mess's own story, not built from open sources
    const pts = [...st.pts, ...(st.more || [])].map(p => '- ' + ptT(p) + (ptWhy(p) ? ' (why it matters: ' + ptWhy(p) + ')' : '')).join('\n');
    const q = 'I got this wrong: "' + e.text + '".' + (e.right ? ' The right answer was: "' + e.right + '".' : '') + '\n\nHere is the relevant step from my notes on ' + e.n + ' (' + st.h + '), written from current guidance:\n' + pts + '\n\nUsing these notes as the source of truth, explain why I went wrong, the clue that decides it, and one rule to remember. If my notes don\'t cover it, say so plainly instead of guessing.';
    if (teachHere()) { ui.askOpen = true; render(); ask(q); } else openOwn(db.ownAI || 'Claude', buildPrompt(q));
  },
  fixqs: (n) => { const qs = fixQs(n); if (!qs.length) return; ui.fixAt = null; Object.assign(ui.q, { only: qs, extra: [], i: 0, pick: null, score: 0, stage: 'session' }); ui.mode = 'Questions'; go('Practice'); }
});

// ---------- Guess first, explain later
// Each story can carry one question asked before reading and one explain question a week later. From the
// research (Pan & Carpenter 2023; St. Hilaire & Carpenter 2020; Dunlosky et al. 2013; Fable's review, claude/fable-review-2.md):
// - one prequestion, multiple choice with tempting wrong options taken from common misconceptions, on a fact
//   the story states directly (inference questions work less well); the student taps an answer (overt beats covert);
// - it only helps if they find the answer, so Mess says which step answers it and reveals it there;
// - wrong guesses don't stick if they're corrected, and students avoid guessing unless told why, so one line says so;
// - the stronger half is retrieval a week later: they type an explanation, then tick a checklist, which suggests
//   the grade (all ticked Good, some Hard, none Again). Skippable, asked once per story, stored on the device.
const predSteps = (s) => (s.steps || []).filter(x => x && x.h && Array.isArray(x.pts));
const predState = () => db.predict && typeof db.predict === 'object' && !Array.isArray(db.predict) ? db.predict : (db.predict = {});
const predOk = (s) => { const p = s && s.predict; return !!(p && p.q && Array.isArray(p.opts) && p.opts.length >= 2 && Number.isInteger(p.a) && p.opts[p.a] && Number.isInteger(p.step) && predSteps(s)[p.step]); };
// Show the options in a fixed but mixed order, so the right one isn't always first.
const predOrder = (n, k) => { let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0; return [...Array(k).keys()].sort((a, b) => ((a * 7 + h) % 11) - ((b * 7 + h) % 11)); };
// In full, with why it helps, on the first three stories that ask one; after that a single line, the question itself,
// and a tap opens the answers (Sofia, 28 Dec: "would get annoying on every single story after seen a few times").
function predFull(n) {
  const l = Array.isArray(db.predSeen) ? db.predSeen : (db.predSeen = []); if (l.includes(n)) return true;
  if (new Set([...l, ...Object.keys(predState())].filter(x => x !== n)).size >= 3) return false;
  l.push(n); save(); return true;
}
const AF_ON = 'Every wrong answer makes its own flashcard. Tap again to stop.', AF_OFF = 'Then every wrong answer makes its own flashcard.';
// The card a guess makes, said where it happens, until it has been gone over once.
const predMade = (n) => (db.cards || []).filter(c => c.kind === 'explain' && c.topic === n && !c.fs);
function predTop(n, s) {
  if (!predOk(s)) return ''; const p = s.predict, st = predState()[n], step = predSteps(s)[p.step];
  const opts = () => `<div class="spopts">${predOrder(n, p.opts.length).map(i => `<button class="opt" data-a="predpick" data-v="${i}">${esc(p.opts[i])}</button>`).join('')}</div>`;
  if (!st && !predFull(n)) { const open = ui.predOpen === n; return `<section class="spred spq1" aria-label="Before you read"><button class="spqb" data-a="predopen" aria-expanded="${open}"><span><b>Guess first:</b> ${esc(p.q)}</span></button>${open ? opts() : ''}</section>`; }
  if (!st) return `<section class="spred" aria-label="Before you read"><p class="s m" style="margin:0 0 4px"><b>Before you read: one question.</b> Guess first, even if you're not sure. Guessing, then finding the answer, makes it stick.</p><p class="spq">${esc(p.q)}</p>${opts()}<p class="s" style="margin:8px 0 0"><button class="tlink" data-a="predskip">Skip</button></p></section>`;
  if (st.skip) return '';
  return `<p class="spred spdone s">You guessed: <b>${esc(p.opts[st.pick] || '')}</b>. Look for the answer as you read: it's in step ${p.step + 1}, <button class="tlink" data-a="predjump" data-v="${p.step}">${esc(step.h)} ↓</button>${(k => k ? ` <span class="m">${k === 1 ? 'A card on it comes' : k + ' cards on it come'} back in a week.</span> <button class="tlink" data-a="predundo">Undo</button>` : '')(predMade(n).length)}</p>`;
}
function predReveal(n, s, k) {
  if (!predOk(s) || s.predict.step !== k) return ''; const p = s.predict, st = predState()[n]; if (!st || st.skip) return '';
  const right = st.pick === p.a;
  return `<div class="spans ${right ? 'ok' : 'no'}"><p style="margin:0 0 4px"><b>${right ? 'You guessed right.' : 'Before reading, you guessed: ' + esc(p.opts[st.pick] || '') + '.'}</b>${right ? '' : ' The answer: ' + esc(p.opts[p.a]) + '.'}</p>${p.why ? `<p class="s" style="margin:0">${esc(p.why)}</p>` : ''}</div>`;
}
// The explain cards a story has: saved for a week's time, and kept true to the story after that (saved.js).
const savedLoad = () => loadScript('js/saved.js', () => typeof explainSave === 'function');
const predExplainCard = (n, s) => typeof explainSave === 'function' ? explainSave(n, s) : savedLoad().then(() => { explainSave(n, s); if (ui.page === 'Topics' && pageAt() === n && !ui.askOpen) render(); /* the line that says so */ }, () => {});
// Read to the end without opening the small line: the explain card still comes back in a week, as it does after a guess or a skip.
function predRead(n) { const s = storyGet(n); if (predOk(s) && !predState()[n] && !predFull(n)) predExplainCard(n, s); }
Object.assign(act, {
  predopen: () => { const n = pageAt(); ui.predOpen = ui.predOpen === n ? null : n; render(); const b = document.querySelector('.spqb'); if (b) b.focus({ preventScroll: true }); },
  predpick: (v) => { const n = pageAt(), s = storyGet(n); if (!predOk(s)) return; predState()[n] = { pick: +v, d: new Date().toISOString().slice(0, 10) }; predExplainCard(n, s); save(); render(); if (KEYED) stayOn(document.querySelector('.spdone')); },
  predundo: () => { const l = predMade(pageAt()); if (!l.length) return; db.cards = db.cards.filter(x => !l.includes(x)); save(); render(); toast(l.length === 1 ? 'Card removed.' : 'Cards removed.'); if (KEYED) stayOn(document.querySelector('.spdone')); },
  predskip: () => { const n = pageAt(), s = storyGet(n); if (!predOk(s)) return; predState()[n] = { skip: true, d: new Date().toISOString().slice(0, 10) }; predExplainCard(n, s); save(); render(); },
  predjump: (v) => { const el = document.getElementById('sstep' + v); if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
});
