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
const NOT_TOPIC = /\b(st|st[- ]segment|respiratory|cns|(bone )?marrow|sternal|skull|convex)[- ]depression\b|\b(dc|electric|synchronised) shocks?\b|\bfalls asleep\b/gi;
const caseTopics = (c) => topicsIn(caseText(c).replace(NOT_TOPIC, ' '));
const caseTags = (c) => db.autoTag === false ? [] : caseTopics(c).slice(0, 6);
// ---------- links + profile
// ---------- topics: the web that joins everything up
// A quick log (js/logs.js) has one Notes section, plus any case sections already filled in. A case has the student's whole layout.
// What the box sorts a sentence into when the student's own layout has no section for it (js/logsmart.js). Shown only when filled in.
const LOG_SECS = [['s_hx', 'History'], ['s_ex', 'Exam and tests'], ['s_ice', 'Concerns'], ['s_dx', 'Impression'], ['s_plan', 'Plan'], ['s_how', 'How it went'], ['s_fb', 'Feedback'], ['s_learn', 'What you learned'], ['s_look', 'To look up']];
const fullCase = (c) => !c.kind || c.kind === 'case' || Array.isArray(c.also) && c.also.includes('case');
const secsOf = (c) => { const full = fullCase(c), own = LOG_SECS.filter(([k]) => c[k]), rest = full ? db.layout : db.layout.filter(([k]) => c[k]); return [...(c.note || !full ? [['note', 'Notes', 'What happened, what you want to remember']] : []), ...rest, ...own]; };
const caseText = (c) => [c.title, ...secsOf(c).map(([k]) => c[k] || '')].join(' ');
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
function links() {
  const rank = (l) => (db.pins[l.name] ? 1000 : 0) + (db.opens[l.name] || 0), cats = ['All', ...new Set(LINKS.map(l => l.cat))]; ui.linkCat = ui.linkCat || 'All';
  return `${panesTop(ui.linkCat === 'All' ? 'All links' : ui.linkCat, 'Categories')}<aside class="pane1">${hideP1()}<h2 class="panehead">Links</h2>${cats.map(c => `<button class="paneitem ${ui.linkCat === c ? 'on' : ''}" data-a="linkcat" data-v="${esc(c)}"><span>${esc(c)}</span><span class="count">${c === 'All' ? LINKS.length : LINKS.filter(l => l.cat === c).length}</span></button>`).join('')}</aside><section class="pane3"><h1 style="font-size:clamp(28px,4vw,38px)">${esc(ui.linkCat === 'All' ? 'All links' : ui.linkCat)}</h1><p class="m">The best resources elsewhere, for what this app doesn't do. Pinned and most-used come first.</p>${LINKS.filter(l => ui.linkCat === 'All' || l.cat === ui.linkCat).sort((a, b) => rank(b) - rank(a)).map(l => `<div class="row" style="flex-wrap:nowrap;padding:11px 0;border-top:1px solid var(--line)"><a class="grow" style="text-decoration:none" href="${l.url}" target="_blank" rel="noopener" data-open="${esc(l.name)}"><b style="display:block;font-weight:600">${esc(l.name)} ↗</b><span class="s m">${esc(l.why)}</span></a><button class="seg ${db.pins[l.name] ? 'on' : ''}" style="border:1px solid var(--line)" data-a="pin" data-v="${esc(l.name)}" aria-pressed="${!!db.pins[l.name]}">${db.pins[l.name] ? 'Pinned' : 'Pin'}</button></div>`).join('')}</section></div>`;
}
Object.assign(act, {
  linkcat: (v) => { ui.linkCat = v; render(); },
  pin: (v) => { db.pins[v] = !db.pins[v]; save(); render(); }
});
