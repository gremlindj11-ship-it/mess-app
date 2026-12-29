// Mess · links.js · The topic web: what links to what (cases, cards, questions, stations) and the Links page.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, diagrams.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

// ---------- course
const MLA = ['Acute and emergency', 'Cancer', 'Cardiovascular', 'Child health', 'Clinical haematology', 'Clinical imaging', 'Dermatology', 'Ear, nose and throat', 'Endocrine, diabetes and metabolic', 'Gastrointestinal (GI)', 'General practice and primary healthcare', 'Infection', 'Medicine of the older adult', 'Mental health', 'Musculoskeletal', 'Neurosciences', 'Obstetrics and gynaecology', 'Ophthalmology', 'Palliative and end of life care', 'Perioperative medicine and anaesthesia', 'Renal and urology', 'Respiratory', 'Sexual health', 'Surgery'];
const ALIASES = [[/cardio|heart|\bcvs?\b|cardiac/, 'Cardiovascular'], [/resp|lung|pulmon|asthma|copd/, 'Respiratory'], [/renal|kidney|\burolog|nephro|\buro\b/, 'Renal and urology'], [/psych|mental/, 'Mental health'], [/gastro|\bgi\b|liver|hepat|bowel/, 'Gastrointestinal (GI)'], [/neuro|\bcns\b|stroke|epilep/, 'Neurosciences'], [/obs|gyn|o\s*&\s*g|maternity|pregnan/, 'Obstetrics and gynaecology'], [/paed|child/, 'Child health'], [/derm|skin/, 'Dermatology'], [/\bmsk\b|musculo|ortho|rheum/, 'Musculoskeletal'], [/endo|diabet|thyroid|metabolic/, 'Endocrine, diabetes and metabolic'], [/haem|blood/, 'Clinical haematology'], [/\bonc|cancer/, 'Cancer'], [/\bent\b|\bears?\b|nose|throat/, 'Ear, nose and throat'], [/ophth|eye/, 'Ophthalmology'], [/\bgp\b|primary|general practice/, 'General practice and primary healthcare'], [/infect|\bid\b|micro/, 'Infection'], [/older|geri|elderly|frail/, 'Medicine of the older adult'], [/palliat|end of life/, 'Palliative and end of life care'], [/peri-?op|anaes/, 'Perioperative medicine and anaesthesia'], [/sexual|\bgum\b/, 'Sexual health'], [/surg/, 'Surgery'], [/radiol|imaging|x-?ray/, 'Clinical imaging'], [/acute|emergency|\bed\b|a&e|resus/, 'Acute and emergency']];
const GENERAL = ['Cardiovascular', 'Respiratory', 'Renal and urology', 'Gastrointestinal (GI)', 'Neurosciences', 'Endocrine, diabetes and metabolic', 'Mental health', 'Musculoskeletal', 'Clinical haematology', 'Infection', 'Obstetrics and gynaecology', 'Child health', 'Surgery', 'Acute and emergency'];
// The courses a student can pick. Only the UK ones have a curriculum map so far; the others get the same notes with a plain line about whose guidance they follow.
const COURSES = ['UKMLA', 'PLAB', 'USMLE', 'NEET PG / NExT (India)', 'AMC (Australia)', 'Something else'];
const courseCountry = () => { const c = db.profile.curriculum || ''; return /usmle/i.test(c) ? 'the United States' : /india|neet|next/i.test(c) ? 'India' : /australia|\bamc\b/i.test(c) ? 'Australia' : ''; };
const abroadNote = () => courseCountry() ? `<p class="s m abroad" style="margin:0 0 12px;max-width:640px">How a condition works is the same everywhere. Management here follows UK guidance (NICE) for now, so check it against national guidance in ${esc(courseCountry())}.</p>` : '';
const hasMap = () => /ukmla|mla|plab/i.test(db.profile.curriculum || '');
const areas = () => hasMap() ? MLA : GENERAL;
function fileTopic(t) { const l = t.toLowerCase(); const hit = ALIASES.find(([re]) => re.test(l)); return hit && areas().includes(hit[1]) ? hit[1] : null; }
const qTags = (Q) => [...new Set([...(Q.tp ? [Q.tp] : []), ...topicsIn(Q.stem + ' ' + Q.opts[Q.a] + ' ' + (Q.why || ''))])];
// ---------- gaps
const histTopics = (x) => x.ts || [];
const areaOf = (n) => { const t = TOPICS.get(n); if (!t) return (PRACTICE.get(n) || {}).area || ''; return t.kind === 'c' ? t.area : ((TOPICS.get(t.rel[0]) || {}).area || 'Drugs'); };
// Words that hold a topic's name but mean something else, so "ST depression" isn't tagged as Depression.
const NOT_TOPIC = /\b(st|pr|segment|respiratory|cns|(bone )?marrow|sternal|skull|convex)[- ]depression\b|\b(dc|electric|synchronised) shocks?\b|\bfalls asleep\b|\bstroke volume\b|\binsulin (resistance|secretion|sensitivity)\b/gi;
// "No history of asthma" doesn't file the patient under Asthma (29 Dec 2026). Only the name straight after the words that rule it out is left out, and its
// "or" list ("denies angina or COPD"); "no asthma attacks", "no change in heart failure" and "no PE on CTPA" are still about them. The student's words are never changed.
const NOT_HAD = /\b(?:no|nil|denies|denied|denying|without|never had|(?:does|do|did)(?:n['’]t| not) have)\s+(?:(?:any|known|previous|prior|past|current|personal|family|medical|history|hx|pmh|fh|of)\s+)*/gi, NOT_HAD_END = /^\s*(?:$|[.,;:!?)\n/]|(?:or|nor|and|but|previously|before|currently)\b)/i;
function notHad(text) {
  let out = text, m; NOT_HAD.lastIndex = 0;
  while ((m = NOT_HAD.exec(text))) {
    let at = m.index + m[0].length, wait = []; const cut = ([i, n]) => { out = out.slice(0, i) + ' '.repeat(n) + out.slice(i + n); };
    for (let k = 0; k < 12; k++) {
      const rest = text.slice(at, at + 90), names = topicsIn(rest); let n = 0; topicRe.forEach(([re, t]) => { if (!names.includes(t)) return; const x = re.exec(rest); if (x && x.index === 0 && !x[1]) n = Math.max(n, x[0].length); });
      if (!n || !NOT_HAD_END.test(rest.slice(n))) break; if (k === 0 || !wait.length) cut([at, n]); else wait.push([at, n]);
      const or = /^\s*(?:,\s*)?(?:or|nor|\/)\s*/i.exec(rest.slice(n)), comma = /^\s*,\s*/.exec(rest.slice(n)); if (or) { wait.filter(Boolean).forEach(cut); wait = []; at += n + or[0].length; } else if (comma) { if (!wait.length) wait.push(null); at += n + comma[0].length; } else break;
    }
  }
  return out;
}
const CASE_TP = new WeakMap(); // the topics in a log, kept until its words or the list of topics change
function caseTopics(c) {
  const text = caseText(c), was = CASE_TP.get(c), off = Array.isArray(c.untag) ? c.untag : []; let l = was && was.text === text && was.re === topicRe ? was.l : null;
  if (!l) { l = topicsIn(notHad(text.replace(NOT_TOPIC, ' '))); CASE_TP.set(c, { text, re: topicRe, l }); }
  return l.filter(n => !off.includes(n));
}
const caseTags = (c) => db.autoTag === false ? [] : caseTopics(c).slice(0, 6);
// A log's own tags, on the log: each opens its topic and has a small × for when it's wrong. What was taken off stays off that log, with one tap to put it back.
const caseChips = (c) => { const l = caseTags(c), off = db.autoTag !== false && Array.isArray(c.untag) && c.untag.length; return l.map(n => `<span class="ctag">${tChip(n)}<button class="ctagx" data-a="tagoff" data-v="${esc(n)}" aria-label="Take ${esc(n)} off this log" title="Not about ${esc(n)}">×</button></span>`).join('') + (off ? `<button class="tag ctagback" data-a="tagback" aria-label="Put back the tags you took off" title="Put back the tags you took off">↺ ${c.untag.length}</button>` : ''); };
const tagCase = () => db.cases.find(x => x.id === ui.curId), tagShow = (f) => { save(); render(); const g = document.getElementById('casetags'), t = g && (g.querySelector(f) || g.querySelector('button')) || document.getElementById('casetitle'); if (t) t.focus({ preventScroll: true }); };
act.tagoff = (v) => { const c = tagCase(); if (!c) return; c.untag = [...new Set([...(Array.isArray(c.untag) ? c.untag : []), v])]; tagShow('.ctagback'); };
act.tagback = () => { const c = tagCase(); if (!c) return; delete c.untag; tagShow('.ctagx'); };
// ---------- links + profile
// ---------- topics: the web that joins everything up
// A quick log (js/logs.js) has one Notes section, plus any case sections already filled in. A case has the student's whole layout.
// What the box sorts a sentence into when the student's own layout has no section for it (js/logsmart.js). Shown only when filled in.
const LOG_SECS = [['s_hx', 'History'], ['s_ex', 'Exam and tests'], ['s_ice', 'Concerns'], ['s_dx', 'Impression'], ['s_plan', 'Plan'], ['s_how', 'How it went'], ['s_fb', 'Feedback'], ['s_learn', 'What you learned'], ['s_look', 'To look up']];
const fullCase = (c) => !c.kind || c.kind === 'case' || Array.isArray(c.also) && c.also.includes('case');
const secsOf = (c) => { const full = fullCase(c), own = LOG_SECS.filter(([k]) => c[k]), rest = full ? db.layout : db.layout.filter(([k]) => c[k]); return [...(c.note || !full ? [['note', 'Notes', 'What happened, what you want to remember']] : []), ...rest, ...own]; };
const caseText = (c) => [c.title, ...secsOf(c).map(([k]) => c[k] || '')].join(' ');
// What a log says to look up, one line each: [] when unsure (26 Dec 2026, knowledge/claude/notes-come-back-brief.md). s_look is where logsmart.js
// put it; a one-line log saved before that existed has only its title and note, so there it takes the plain words "look up" or "find out".
const LOOK_S = /\b(?:look(?:ing)? (?:(?:this|it|that) )?up|read (?:up )?(?:on|about)|find out(?: about)?)\b(?! (?:at|and|to|or)\b)[:\s,]*/i, LOOK_T = /\b(?:look (?:(?:this|it|that) )?up|find out)\b(?! (?:at|and|to|or)\b)[:\s,]*/i;
function lookUps(c) {
  if (!c || typeof c !== 'object') return []; const own = typeof c.s_look === 'string' && !!c.s_look.trim(), out = [];
  const t = own ? c.s_look : [c.title, c.note].filter(x => typeof x === 'string' && !/…$/.test(x)).join('\n');
  for (const s of t.split(/\n|(?<=[.?!;])\s+/)) {
    const m = (own ? LOOK_S : LOOK_T).exec(s); if (!m && !own) continue; const trim = (x) => x.replace(/^[\s\-•*:,.;]+|[\s.;,]+$/g, '');
    let q = trim(m ? s.slice(m.index + m[0].length) : s); if (!q && m && own) q = trim(s.slice(0, m.index)).replace(/[\s,]*(?:\b(?:i|need|needs|want|must|should|will|to|so|and|then|go)\b\s*)+$/i, ''); // "Didn't know the Wells score, look it up"
    if (!/[a-z]{2}/i.test(q)) continue; if (/^[a-z](?![A-Z])/.test(q)) q = q[0].toUpperCase() + q.slice(1); if (/^(why|what|how|when|which|who)\b/i.test(q) && !/\?$/.test(q)) q += '?';
    q = q.slice(0, 300); if (!out.includes(q)) out.push(q); if (out.length > 9) break;
  }
  return out;
}
// Still to answer, newest first: [{ id, on, q }]. Answered ones are in the log's `looked`, ones they left in its `lookSkip`, both by their first words.
const lookDid = (c, q) => Array.isArray(c.looked) && c.looked.some(e => e && e.was === q) || Array.isArray(c.lookSkip) && c.lookSkip.includes(q);
const lookTodo = () => db.cases.flatMap(c => lookUps(c).filter(q => !lookDid(c, q)).map(q => ({ id: c.id, on: /^\d{4}-\d\d-\d\d$/.test(c.on || '') ? c.on : '', q }))).sort((a, b) => a.on < b.on ? 1 : a.on > b.on ? -1 : 0);
const casesFor = (n) => db.cases.filter(c => caseTopics(c).includes(n));
const cardsFor = (n) => (db.cards || []).filter(c => topicsIn(c.f + ' ' + c.b + ' ' + (c.topic || '')).includes(n));
// A topic's questions are its own: a Mess question (tp set, from assets/items.js) belongs to the topic it was written for,
// even when its words mention another condition. A student's own or pack question has no topic of its own, so it goes by its words.
// (22 Dec 2026: Pneumonia's "Do questions" opened on a COPD question; 16 topics with none of their own showed other topics'.)
const qsFor = (n) => allQs().filter(q => q.tp ? q.tp === n : qTags(q).includes(n));
const stationsFor = (n) => allStations().filter(st => topicsIn(st.focus + ' ' + st.teach.dx + ' ' + st.teach.ddx.join(' ')).includes(n));
const neighbours = (t) => [...new Set([...t.rel, ...t.drugs, ...[...TOPICS.values()].filter(x => x.rel.includes(t.name) || x.drugs.includes(t.name)).map(x => x.name)])].filter(n => TOPICS.has(n) && n !== t.name);
// Mess's hand-written links between a condition and a drug ("Drugs" on a condition, "Used in" on a drug) are hidden until
// they are checked (9 Dec 2026): a bare list of drugs under Sepsis reads as "the drugs for sepsis". Condition to condition
// and drug to drug still show, marked not checked. A student's own topic shows everything they linked.
const checkedNear = (t) => neighbours(t).filter(n => ownTopic(t) || (TOPICS.get(n).kind === 'd') === (t.kind === 'd'));
function topicWeb(t) { const ns = checkedNear(t).slice(0, 12), W = 680, H = 330, cx = W / 2, cy = H / 2, pts = ns.map((n, i) => { const a = i / Math.max(ns.length, 1) * Math.PI * 2 - Math.PI / 2; return [n, cx + Math.cos(a) * 255, cy + Math.sin(a) * 125]; }); return `<svg class="tweb" viewBox="0 0 ${W} ${H}" role="group" aria-label="Related topics${ownTopic(t) ? '' : ' (list not checked yet)'}">${pts.map(([, x, y]) => `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`).join('')}${pts.map(([n, x, y]) => { const d = TOPICS.get(n).kind === 'd', w = Math.min(170, n.length * 7 + 18); return `<g class="tn ${d ? 'dr' : ''}" data-a="topicopen" data-v="${esc(n)}" tabindex="0"><rect x="${x - w / 2}" y="${y - 14}" width="${w}" height="28" rx="14"/><text x="${x}" y="${y + 4}" text-anchor="middle">${esc(n.length > 23 ? n.slice(0, 22) + '…' : n)}</text></g>`; }).join('')}<g class="tn me"><rect x="${cx - Math.min(110, t.name.length * 4.5 + 20)}" y="${cy - 17}" width="${Math.min(220, t.name.length * 9 + 40)}" height="34" rx="17"/><text x="${cx}" y="${cy + 5}" text-anchor="middle">${esc(t.name.length > 28 ? t.name.slice(0, 27) + '…' : t.name)}</text></g></svg>`; }

Object.assign(act, {
  pin: (v) => { db.pins[v] = !db.pins[v]; save(); render(); }
});
