// Mess · notetpl.js · Templates for a note, behind one small icon (Sofia, 30 Dec 2026: "no templates in a litle icon to choose from"). Fetched with notes.js.
// A template is headings and frames only: Mess never fills in the medicine. It goes under what is written, never over it. Condition and Drug also sort the
// lines already there: no line is dropped, and one Mess is unsure of waits under "Where do these go?". Everything has Undo.
// On a blank page the title or the topic can offer one ("Asthma vs COPD", a drug, a symptom), from Mess's own topics first. Word lists on the device, no AI.
// Their own: db.noteTpls = [{ id, n: its name, c: [blocks] }], a page's headings, tables and tick lists without its words. Tests: tests/note-templates.test.js.
// q: the heading, ph: the grey hint under it, h: headings that belong there, k: words in a line that do.
const NT_COND = [
 {q:'What goes wrong?',ph:'In the body, step by step',h:/patho|mechanism|what (is|it)|definition|overview|cause|aetiology|etiology|risk factor|epidemiology|background/,k:/\b(caused by|autoimmune|antibod|mutation|due to|deficien|risk factor|more common in|immune system|damages?)\b/},
 {q:'What do you see, and why?',ph:'Symptoms and signs, and how they follow',h:/feature|symptom|sign|present|history|examination|clinical/,k:/\b(pain|weak|tired|vision|swell|fever|cough|breathless|rash|nausea|vomit|headache|droop|worse|better|slurred|weight loss)/},
 {q:'What is it mixed up with?',ph:'The look-alike, and what gives it away',h:/differential|confus|ddx|versus|\bvs\b|mixed up|look.?alike/,k:/\b(vs\.?|versus|unlike|differentiat|mistaken for|as opposed to|rather than)\b/},
 {q:'How do you prove it?',ph:'The test, and what it shows',h:/investigat|diagnos|tests?\b|bloods|imaging|\bix\b/,k:/\b(blood test|bloods|x-?ray|ct|mri|ultrasound|ecg|biopsy|antibody test|function test|scan|fbc|crp|troponin|spirometry|peak flow|urine dip|cultures?|swabs?)\b/},
 {q:'What do you do first, and why that?',ph:'First step, then the rest',h:/manage|treat|therap|\bmx\b|\brx\b|first.?line/,k:/\b(first.?line|give|start|treat|medicine|surgery|refer|avoid|stop|therapy|tablets?)\b/},
 {q:'What would change the plan?',ph:'Sicker, pregnant, or a drug they can’t have',h:/complicat|red flag|caution|contraindic|emergenc|prognos|special/,k:/\b(urgent|emergency|999|life.?threatening|pregnan|contraindicated|allerg|sepsis|severe|sudden)/}];
// sort: the order the questions are tried in for a line with no heading of its own
const NT_DRUG = [{q:'How does it work?',ph:'What it does in the body',h:/mechanism of action|mechanism|\bmoa\b|how it works|action|pharmacodynamic/,k:/\b(inhibit|block|bind|agonist|antagonist|enzyme|receptor|channel|works by)/},
 {q:'What is it for?',ph:'Who gets it',h:/indication|\buses?\b|used (for|in)|what.*for/,k:/\b(used (for|in|to)|indicated|first.?line|prophylaxis)\b/},
 {q:'What can it do to people?',ph:'Common ones, then the ones not to miss',h:/side.?effects|adverse (effects|reactions)|side|adverse|toxic|harm/,k:/\b(side effect|nausea|vomit|cough|rash|headache|dizz|diarrh|constipat|bleed|angioedema|toxicity|causes?)\b/},
 {q:'When not to give it?',ph:'Who can’t have it, and what clashes',h:/contraindic|caution|interact|avoid/,k:/\b(avoid|contraindicated|allerg|interact|pregnan|caution|not (in|with)|asthma)\b/},
 {q:'How is it given, and what do you check?',ph:'The route, and what to keep an eye on',h:/monitor|\bdos|route|given|check|administ/,k:/\b(monitor|check|bloods?|levels?|u&e|inr|lft|oral|tablets?|iv|injection|daily)\b/}];
const NT_SYM = [{q:'What could it be?',ph:'The common ones first'},{q:'What must you not miss?',ph:'The dangerous ones, and their giveaways'},{q:'What would you ask?',ph:'Each question, and what a yes points to'},{q:'What would you look for?',ph:'On examination'},{q:'What would you do first?',ph:'First tests, and who to call'}];
const NT_LEC = [{q:'What was it about?',ph:'One line'},{q:'The main points',ph:'As few as you can'},{q:'What didn’t make sense?',ph:'Look these up later'},{q:'Questions I could be asked',ph:'Write them, then answer without looking'}];
const NT_STA = [{q:'How do you open?',ph:'What you say first'},{q:'What do you ask or do, in order?',ph:'Your order, not a list to memorise'},{q:'What do you say at the end?',ph:'Sum it up in two lines'},{q:'What did I forget last time?',ph:'Add to this after every go'}];
const NT_HOW = [{q:'What do you need?',tick:1},{q:'The steps',ol:1},{q:'What can go wrong?',ph:'And how you’d notice'}];
const NT = { cond: { n: 'Condition', s: NT_COND, sort: [2, 5, 3, 0, 4, 1] }, drug: { n: 'Drug', s: NT_DRUG, sort: [3, 2, 1, 4, 0] }, sym: { n: 'Symptom', s: NT_SYM }, vs: { n: 'Compare two' }, pic: { n: 'Label a picture' }, how: { n: 'How to do it', s: NT_HOW }, sta: { n: 'Practice station', s: NT_STA }, lec: { n: 'Lecture', s: NT_LEC }, acr: { n: 'Acronym' } };
const NT_PH = Object.fromEntries(Object.values(NT).flatMap(t => t.s || []).filter(x => x.ph).map(x => [x.q, x.ph])), NT_LOOSE = 'Where do these go?', NT_TODO = /^(ask|check|look up|todo)\b/i;
const NT_IC = npIc('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9h16M8 13h8M8 16.500h5"/>');
// ---- which one the title or the topic is asking for. Says nothing unless it is fairly sure.
const NT_DRUGS = /(olol|pril|sartan|statin|azole|cillin|mycin|floxacin|dipine|gliptin|gliflozin|glutide|parin|xaban|gatran|mab|tidine|triptan|setron|thiazide|terol|tropium|asone|solone|pam|caine|triptyline|oxetine|cycline|cyclovir|tinib|dronate)$|^(metformin|digoxin|warfarin|aspirin|paracetamol|ibuprofen|naproxen|morphine|codeine|insulin|lithium|adrenaline|furosemide|amiodarone|clopidogrel|heparin|methotrexate|levothyroxine|sertraline|citalopram|salbutamol|naloxone|spironolactone|gentamicin|vancomycin|phenytoin|carbamazepine|ssris?|nsaids?|opioids?|diuretics|beta.?blockers|ace inhibitors)$/i;
const NT_SYMS = /(\bpain|ache|breathless(ness)?|short(ness)? of breath|\bcough|vertigo|dizziness|syncope|collapse|palpitations|fever|\brash|jaundice|vomiting|diarrhoea|constipation|bleeding|haematuria|haemoptysis|weight loss|fatigue|tired all the time|confusion|weakness|swelling|falls|seizures?|numbness)$/i;
function ntGuess(title, topic) {
  const t = title.trim(), v = /^(.{2,40}?)\s+(?:vs\.?|versus)\s+(.{2,40})$/i.exec(t); if (v) return ['vs', `Compare ${v[1]} and ${v[2]}`, v[1] + '|' + v[2]];
  if (t) {
    if (/^(how to|taking an?|putting in|inserting)\b|\b(cannulation|cannula|venepuncture|catheterisation|abg|insertion|suturing)$/i.test(t)) return ['how', 'How to do it template']; if (/\b(station|osce|history|examination|exam)$/i.test(t)) return ['sta', 'Practice station template'];
    if (/^(lecture|week|seminar|tutorial|pbl|cbl)\b|\blecture$/i.test(t)) return ['lec', 'Lecture template'];
    const l = t.toLowerCase(), k = [...TOPICS].find(([n, x]) => n.toLowerCase() === l || (x.al || []).some(a => a.toLowerCase() === l)); if (k) return ntKind(k[1]); if (NT_DRUGS.test(t)) return ['drug', 'Drug template'];
    if (NT_SYMS.test(t) || typeof SYMPTOMS === 'object' && SYMPTOMS.some(([n, also]) => n.toLowerCase() === l || also.toLowerCase().split(', ').includes(l))) return ['sym', 'Symptom template'];
  }
  return topic && TOPICS.has(topic) && !t ? ntKind(TOPICS.get(topic)) : null;
}
const ntKind = (t) => t.kind === 'd' ? ['drug', 'Drug template'] : ['cond', 'Condition template'];
const NT_STEP = 'closeHistory$'; // its own step for Undo, however soon after typing it is added (the editor's own mark for that)
// ---- a template goes in under whatever is there
const ntBare = () => { const d = NP.ed.state.doc; return d.childCount === 1 && d.firstChild.type.name === 'paragraph' && !d.firstChild.content.size; };
const ntSaid = (t) => undoToast(t, () => { if (NP && NP.ed) { NP.ed.commands.undo(); npSave(); } });
const ntP = (t) => ({ type: 'paragraph', ...(t ? { content: [{ type: 'text', text: t }] } : {}) }), ntH = (t) => ({ type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: t }] });
const ntFrame = (id) => NT[id].s.flatMap(x => [ntH(x.q), x.tick ? { type: 'taskList', content: [0, 0].map(() => ({ type: 'taskItem', attrs: { checked: false }, content: [ntP()] })) } : x.ol ? { type: 'orderedList', content: [{ type: 'listItem', content: [ntP()] }] } : ntP()]);
const ntTable = (a, b) => { const c = (t, h) => ({ type: h ? 'tableHeader' : 'tableCell', content: [ntP(t)] }); return [{ type: 'table', content: [{ type: 'tableRow', content: [c('', 1), c(a, 1), c(b, 1)] }, ...['The same', 'Different', 'How to tell'].map(t => ({ type: 'tableRow', content: [c(t, 1), c(''), c('')] }))] }, ntP()]; };
function ntPut(c, name, pick) {
  const e = NP.ed, d = e.state.doc, end = d.content.size, l = d.lastChild, bare = ntBare(), from = l.type.name === 'paragraph' && !l.content.size ? end - l.nodeSize : end, ti = document.getElementById('nptitle');
  if (bare && !ti.value.trim() && NP.n) { ti.value = NP.n; npGrow(); }
  e.view.dispatch(e.state.tr.replaceWith(from, end, c.map(x => e.schema.nodeFromJSON(x))).setMeta(NT_STEP, true)); let at = null; // the first empty place to write
  e.state.doc.descendants((n, p) => { if (at === null && p >= from && n.type.name === 'paragraph' && (pick ? n.textContent === pick : !n.content.size || /^[A-Z]: $/.test(n.textContent))) at = [p + 1, p + 1 + n.content.size]; return at === null; });
  if (bare && !ti.value.trim() && !pick) ti.focus(); else if (at) e.chain().focus().setTextSelection(pick ? { from: at[0], to: at[1] } : at[1]).scrollIntoView().run(); npSave(); ntSaid(name + ' template added.');
}
// ---- Condition and Drug, on a page that has words: each line goes under its question
function ntSort(id) {
  const tp = NT[id], S = tp.s, e = NP.ed, s = e.schema, put = S.map(() => []), loose = [], li = s.nodes.listItem, p = s.nodes.paragraph, ps = []; let cur = -1, fixed = false; e.state.doc.forEach(n => ps.push(n)); const ac = yoAcr(ps.map(n => n.type.name === 'paragraph' ? n.textContent : ''));
  const where = (t, bul) => { const low = t.toLowerCase(), todo = NT_TODO.test(t) && !(id === 'drug' && /^check/i.test(t)); let k = cur; if (!fixed) { if (id === 'cond' && S[5].k.test(low) && (cur < 0 || cur === 4)) k = 5; if (todo && !bul) k = -1; if (k < 0 && !todo) { k = tp.sort.find(i => S[i].k.test(low)); if (k === undefined) k = -1; } } return k < 0 ? loose : put[k]; };
  const just = (x, t) => { const m = t.toLowerCase().match(x.h); return !!m && (!/\s/.test(t) || m[0].length >= t.length - 5); }; // a heading that says no more than the question does; any other keeps its words
  const whole = (n) => (cur < 0 ? loose : put[cur]).push({ n });
  ps.forEach((n, i) => {
    const t = n.textContent.trim(), nm = n.type.name;
    if (nm === 'heading' || (nm === 'paragraph' && !ac[i] && !n.attrs.ask && t.split(/\s+/).length < 4 && S.some(x => just(x, t)))) {
      const at = S.findIndex(x => x.q === t); if (at >= 0 || t === NT_LOOSE) { cur = at; fixed = true; return; } fixed = false; const k = S.findIndex(x => x.h.test(t.toLowerCase()));
      if (k >= 0 || !t) { cur = k; if (t && !just(S[k], t)) put[k].push({ n: s.nodes.heading.create({ level: 3 }, n.content) }); return; } cur = -1; whole(n); return;
    }
    if (nm === 'paragraph') { if (ac[i]) whole(n); else if (t) where(t, false).push(p.create(n.attrs, n.content)); return; }
    if (nm === 'bulletList') { n.forEach(it => { if (it.textContent.trim()) where(it.textContent.trim(), true).push({ it }); }); return; }
    if (nm === 'orderedList') { if (t) where(t, true).push({ n }); return; } whole(n);
  });
  const out = [], H = (q) => s.nodes.heading.create({ level: 2 }, s.text(q)), lay = (a) => { let b = []; const end = () => { if (b.length) out.push(s.nodes.bulletList.create(null, b)); b = []; }; a.forEach(x => { if (x.n) { end(); out.push(x.n); } else b.push(x.it || li.create(null, x)); }); end(); };
  if (loose.length) { out.push(H(NT_LOOSE)); lay(loose); } S.forEach((x, k) => { out.push(H(x.q)); if (put[k].length) lay(put[k]); else out.push(p.create()); });
  e.view.dispatch(e.state.tr.replaceWith(0, e.state.doc.content.size, out).setMeta(NT_STEP, true)); document.querySelector('.nppaper').scrollTop = 0; npSave(); const g = put.filter(x => x.length).length; ntSaid(g ? `Sorted into ${g} of ${S.length} questions.` : tp.n + ' template added.');
}
// ---- their own: this page's headings and frames, with the words taken out
const ntBones = (doc) => { const o = []; let e = null; for (const n of yoL(doc && doc.content)) { const t = npInline(n).trim(); if (n.type === 'heading' && t && t !== NT_LOOSE) { o.push({ ...ntH(t), attrs: { level: n.attrs && n.attrs.level === 3 ? 3 : 2 } }, e = ntP()); } else if (/^(table|taskList|orderedList)$/.test(n.type)) { if (e && o[o.length - 1] === e) o.pop(); o.push(n.type === 'table' ? { type: 'table', content: yoL(n.content).map((r, i) => ({ type: 'tableRow', content: yoL(r.content).map(c => ({ type: c.type, ...(c.attrs ? { attrs: c.attrs } : {}), content: [ntP(c.type === 'tableHeader' ? npText(c).trim() : '')] })) })) } : n.type === 'taskList' ? { type: 'taskList', content: yoL(n.content).map(c => ({ type: 'taskItem', attrs: { checked: false }, content: [ntP(npText(yoL(c.content)[0]).trim())] })) } : { type: 'orderedList', content: [{ type: 'listItem', content: [ntP()] }] }, e = ntP()); } } return o; };
// A page with nothing on it but a template nobody wrote in.
const ntOnly = (doc) => { const l = yoL(doc && doc.content), Q = new Set(Object.values(NT).flatMap(t => (t.s || []).map(x => x.q))); return l.some(n => n.type === 'heading') && l.every(n => n.type === 'heading' ? Q.has(npInline(n)) : !npText(n).replace(/\d+\. |\[ \] |- /g, '').trim()); };
const ntPic = (id) => {const L=(y,w,x=12,c='#CFC3AE')=>`<rect x="${x}" y="${y}" width="${w}" height="4" rx="2" fill="${c}"/>`,H=(y,w=34)=>L(y,w,12,'#2B2152'),box=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f}"/>`;
 const g={cond:()=>[12,25,38,51,64,77].map((y,i)=>H(y,[30,40,36,28,42,34][i])+L(y+6,[54,48,58,44,50,56][i])).join(''),drug:()=>'<g transform="rotate(-35 72 20)"><rect x="58" y="13" width="28" height="13" rx="6.500" fill="#FFCDB0"/><path d="M72 13h7.500a6.500 6.500 0 0 1 0 13H72z" fill="#2B2152"/></g>'+[14,34,50,66,82].map(y=>H(y-2,26)+L(y+5,y<30?32:56)).join(''),sym:()=>box(12,14,72,9,'#FFD76A')+H(32,30)+L(39,54)+L(46,40)+H(58,40)+L(65,50)+H(77,34)+L(84,56),vs:()=>box(12,14,72,14,'#FFD76A')+[34,50,66].map(y=>L(y+1,14)+box(32,y-3,24,12,'#EDE6D8')+box(60,y-3,24,12,'#EDE6D8')).join(''),
 pic:()=>'<circle cx="42" cy="38" r="19" fill="#FFCDB0"/><path d="M54 30l16-10M56 44l14 6" stroke="#2B2152" stroke-width="2"/>'+L(17,14,71,'#2B2152')+L(49,14,71,'#2B2152')+H(70,34)+L(78,56),how:()=>[14,24].map(y=>`<rect x="12" y="${y-3}" width="8" height="8" rx="2" fill="none" stroke="#2B2152" stroke-width="1.800"/>`+L(y-1,42,25)).join('')+[42,56,70].map((y,i)=>`<circle cx="17" cy="${y+2}" r="5.500" fill="#2B2152"/><text x="17" y="${y+4.6}" font-size="7.500" font-weight="700" text-anchor="middle" fill="#FFF6E2">${i+1}</text>`+L(y,[54,46,50][i],28)).join(''),
 sta:()=>'<path d="M12 14h44a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5H26l-8 7v-7h-6z" fill="#FFD76A"/><path d="M84 46H44a5 5 0 0 0-5 5v9a5 5 0 0 0 5 5h26l8 7v-7h6z" fill="#EDE6D8"/>'+H(82,40),lec:()=>H(12,44)+L(22,68)+L(30,60)+L(38,66)+box(12,50,72,16,'#FFE9A8')+L(56,44,18,'#2B2152')+L(74,50)+L(82,58),acr:()=>[12,31,50,69].map((y,i)=>box(12,y,15,15,'#2B2152')+`<text x="19.500" y="${y+11.500}" font-size="11" font-weight="700" text-anchor="middle" fill="#FFF6E2">${'SOAP'[i]}</text>`+L(y+6,[44,38,50,30][i],33)).join('')};
 return`<svg viewBox="0 0 96 98" aria-hidden="true"><rect x=".5" y=".5" width="95" height="97" rx="8" fill="#fff" stroke="#EDE6D8"/>${g[id]?g[id]():H(14,40)+L(22,60)+H(38,30)+L(46,56)+H(62,44)+L(70,52)}</svg>`};
// ---- the pop-up
function npBox(h) { let d = document.getElementById('npdlg'); if (!d) { d = document.createElement('dialog'); d.id = 'npdlg'; d.className = 'mbox'; d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'npdh'); d.addEventListener('cancel', (e) => { e.preventDefault(); npBoxShut(); }); d.addEventListener('click', (e) => { if (e.target === d) npBoxShut(); }); document.getElementById('npage').append(d); } d.innerHTML = h; if (!d.open) d.showModal(); }
const npBoxShut = () => { const d = document.getElementById('npdlg'); if (d) d.remove(); const b = [...document.querySelectorAll('#npage [data-a="nptpl"]')].find(x => getComputedStyle(x).visibility === 'visible'); if (b) b.focus({ preventScroll: true }); };
const ntHead = (t) => `<div class="ihead"><h2 id="npdh">${t}</h2><button class="ib" data-a="npboxx" aria-label="Close">×</button></div>`, ntOwn = () => yoL(db.noteTpls).filter(o => o && yoS(o.id) && yoL(o.c).length);
Object.assign(act, {
  npboxx: npBoxShut,
  nptpl: () => {
    if (!NP || !NP.ed) return; const bare = ntBare(), some = !bare && ntBones(NP.ed.getJSON()).length; npBox(`${ntHead('Templates')}${bare ? '' : '<p class="s m">What you’ve written stays.</p>'}<div class="nttpls">${Object.entries(NT).map(([k, t]) => `<button class="nttpl" data-a="ntuse" data-v="${k}">${ntPic(k)}<b>${esc(t.n)}</b></button>`).join('')}${ntOwn().map(o => `<div><button class="nttpl" data-a="ntown" data-v="${esc(o.id)}">${ntPic('own')}<b>${esc(yoS(o.n))}</b></button><button class="ib ntx" data-a="ntdel" data-v="${esc(o.id)}" aria-label="Delete ${esc(yoS(o.n))}" title="Delete">×</button></div>`).join('')}</div>${some ? '<button class="btn" data-a="ntkeep">Keep this page as my own template</button>' : ''}`);
  },
  ntuse: (v) => {
    const [id, a, b] = v.split('|'), t = NT[id]; if (!t || !NP || !NP.ed) return; npBoxShut(); if (id === 'vs') { ntPut(ntTable(a || 'This', b || 'That'), t.n, a ? '' : 'This'); return; }
    if (id === 'pic') { SK.label(); return; } if (id === 'acr') { npBox(`${ntHead('Acronym')}<label for="ntaw">The letters</label><input class="f" id="ntaw" maxlength="12" placeholder="SOAP" autocomplete="off" autocapitalize="characters" data-enter="ntacr"><button class="btn pri" data-a="ntacr">Make it</button>`); document.getElementById('ntaw').focus(); return; }
    if (t.sort && !ntBare()) ntSort(id); else ntPut(ntFrame(id), t.n);
  },
  ntacr: () => { const i = document.getElementById('ntaw'), w = i.value.toUpperCase().replace(/[^A-Z]/g, ''); if (w.length < 2) { i.focus(); return; } npBoxShut(); const ti = document.getElementById('nptitle'); if (ntBare() && !ti.value.trim()) { ti.value = w; npGrow(); } ntPut([...w].map(c => ntP(c + ': ')).concat(ntP()), 'Acronym'); },
  ntown: (v) => { const o = ntOwn().find(x => x.id === v); npBoxShut(); if (o) ntPut(JSON.parse(JSON.stringify(o.c)), yoS(o.n)); },
  ntdel: (v) => { const was = db.noteTpls; db.noteTpls = yoL(was).filter(x => x && x.id !== v); save(); npBoxShut(); undoToast('Template deleted.', () => { db.noteTpls = was; }); },
  ntkeep: () => { npBox(`${ntHead('Your own template')}<label for="ntn">What do you call it?</label><input class="f" id="ntn" maxlength="30" placeholder="My template" autocomplete="off" data-enter="ntkept"><div id="ntsay" role="alert"></div><p class="s m">Keeps the headings, tables and tick lists. Not your notes.</p><button class="btn pri" data-a="ntkept">Keep it</button>`); document.getElementById('ntn').focus(); },
  ntkept: () => { const c = ntBones(NP.ed.getJSON()), n = document.getElementById('ntn').value.trim() || 'My template', f = flagIn(n + '\n' + npText({ type: 'doc', content: c }), []); if (f) { document.getElementById('ntsay').innerHTML = `<p>${esc(f.what)} <b>${esc(f.it)}</b>. Take it out first.</p>`; return; } db.noteTpls = [...ntOwn(), { id: 't' + Date.now().toString(36), n, c }]; save(); npBoxShut(); toast('Kept. It’s in Templates now.'); }
});
