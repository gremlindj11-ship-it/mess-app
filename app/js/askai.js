// Mess · askai.js · Ask: a step-by-step AI answer in the buddy's chat (or the ? with no buddy), on a topic page.
// Brief: claude/ask-ai-brief.md, job B. The prompts and the checks Mess runs on an answer are in grounding.js.
// - With a key the answer comes back here, as a card. Mess checks each step in code: its quote must be word for word
//   in a point it cites, and its numbers must be in that point, or the step is marked "not from Mess".
// - With no key the same question opens in the student's own AI (ChatGPT, Claude, Gemini, more), and they can paste
//   the answer back to keep it.
// - A kept answer goes under "AI answers, not checked" on the topic page, apart from Mess's story and the student's notes.
// - The buddy never speaks the answer: its lines are personality only, and the card has no buddy beside it.

const askTopicNow = () => ui.page === 'Topics' && ui.topic && TOPICS.has(ui.topic) ? ui.topic : '';
const askName = () => ui.sample ? 'Claude' : PROVIDERS[db.ai] ? String(PROVIDERS[db.ai].n).replace(/\s*\(.*\)$/, '') : 'your AI';
const askClean = (t) => esc(aiOut(t, false));
// The starters at the top of the chat on a topic: one list, ASK_INTENTS (claude/ai-built-in.md, section 5 item 5).
// Each is a question written from what Mess knows (the topic, the story step on screen, the student's year and
// course), so the student taps instead of working out how to ask. The answer comes back the usual way: each step
// checked against Mess's points in code. q(c) must fill every slot from c and never say "my page" or "looking at".
// "Quiz me" is not an AI question: it starts the step's own cards and questions, in the story.
const askCtx = (n, bundle) => ({ n, drug: TOPICS.get(n).kind === 'd', step: bundle ? bundle.step : '', k: bundle ? bundle.k : -1, year: askYear(), exam: db.profile && db.profile.curriculum ? String(db.profile.curriculum).replace(/\s*\(.*\)$/, '').trim() : '' });
const askWhat = (c) => c.step ? 'step ' + (c.k + 1) + ' of ' + c.n + ', "' + c.step + '"' : c.n;
const askWho = (c) => 'a ' + c.year + ' student' + (c.exam ? ' revising for ' + c.exam : '');
const askQuizCan = (c) => c.k >= 0 && typeof stepItems === 'function' && (() => { try { const x = stepItems(c.n, c.k); return x.qs.length + x.cards.length > 0; } catch (e) { return false; } })();
const ASK_INTENTS = [
  { id: 'simple', label: (c) => c.step ? 'Explain this step' : 'Explain simply', q: (c) => 'Explain ' + askWhat(c) + ', step by step, in plain words for ' + askWho(c) + '. Keep each step short, and make the check question about the one trap students fall into here.' },
  { id: 'why', label: (c) => c.drug ? 'How does it work?' : 'Why does this happen?', q: (c) => c.drug ? 'How does ' + c.n + ' work? Give the mechanism in order, each step causing the next, for ' + askWho(c) + '.' : 'Why does this happen? Take ' + askWhat(c) + ' and give the mechanism in order, each step causing the next, for ' + askWho(c) + '.' },
  { id: 'wrong', label: () => 'Where do people go wrong?', q: (c) => 'What are the three most common misunderstandings students have about ' + askWhat(c) + '? One per step: the wrong idea, why it feels right, and the fix. Make the check question one that would catch the most common of them. Pitch it for ' + askWho(c) + '.' },
  { id: 'quiz', label: () => 'Quiz me', when: askQuizCan, run: (c) => { ui.askOpen = false; render(); act.sittest(c.k); const d = document.getElementById('sitems' + c.k); if (d) d.scrollIntoView({ block: 'center' }); } },
  { id: 'case', label: () => 'Give me a case', q: (c) => 'Give me a short made-up teaching case on ' + c.n + ' for ' + askWho(c) + ', told in steps: how the patient presents, what you would find, and what that points to. Build it from the points and leave anything else marked as not from the points. Use the check question to ask what I would do next, without answering it.' }
];
// [label, question, intent] for the intents that apply here.
function askStarters(n, bundle) { const c = askCtx(n, bundle); return ASK_INTENTS.filter(x => !x.when || x.when(c)).map(x => [x.label(c), x.q ? x.q(c) : '', x, c]); }
const askChips = (n) => `<div class="bchips askstart">${askStarters(n, typeof pageBundle === 'function' ? pageBundle() : null).map(([l], k) => `<button class="gobtn" data-a="askstart" data-v="${k}">${esc(l)}</button>`).join('')}</div>`;
// The top of the chat on a topic page, until something has been asked: the starters (ASK_INTENTS) (the question box below says "Ask anything about <topic>").
const askTop = () => { const n = askTopicNow(); return n && !ui.askLog.length && !ui.report ? `<div class="asktop" role="group" aria-label="Ask anything about ${esc(n)}">${askChips(n)}</div>` : ''; };

// The buddy's part. It never speaks the answer: these lines are personality only and say nothing about what the AI
// wrote (no "I checked", "I found", "correct"). wait: while the AI works. done: when the card lands. miss: the AI could
// not be reached (never a sad face: it shrugs and Mess offers the links). No line is used twice across the buddies.
const ASK_SAY = {
  lub: { wait: ['Give it a beat.', 'Staying out of this one. I just carry the question.'], done: ['Done. Your move.', 'There. I only carried it.'], miss: 'No answer this time. I am choosing not to take it to heart.' },
  zip: { wait: ['Fetching. Do not blink.', 'Gone. Back before you finish reading this.'], done: ['Told you not to blink.', 'Back. I ran.'], miss: 'Quick is not the same as reachable, it turns out.' },
  nox: { wait: ['Asking. Quietly.', 'The night shift has it.'], done: ['Finished. I was not asleep.', 'It is there. I will be in the dark if you need me.'], miss: 'Nobody is up. I would know.' },
  vee: { wait: ['Passing it on.', 'It is out there now. These things spread.'], done: ['That one made me think.', 'Passed on. Yours now.'], miss: 'It did not catch. Rare, for me.' },
  mito: { wait: ['Warming up.', 'Spot me. This one is heavy.'], done: ['Done. Barely broke a sweat.', 'One more rep? Ask a follow-up.'], miss: 'Out of energy over there. Them, not me.' },
  pip: { wait: ['Doing the rounds.', 'Rolling. Hold that thought.'], done: ['Delivered.', 'Round done. Next?'], miss: 'Road closed. I will go round another way.' },
  reg: { wait: ['Request logged.', 'It is being dealt with.'], done: ['Dealt with.', 'Filed. Yours to read.'], miss: 'Nobody answered. I have written it down.' }
};
// Takes the buddy's lines in turn, so the same one does not come twice running.
function askSay(kind) { if (typeof petOn !== 'function' || !petOn()) return ''; const set = ASK_SAY[db.pet.kind] || ASK_SAY.lub; if (kind === 'miss') return set.miss; ui.askSayN = ui.askSayN || {}; const k = ui.askSayN[kind] = ((ui.askSayN[kind] === undefined ? -1 : ui.askSayN[kind]) + 1) % set[kind].length; return set[kind][k]; }
const askPetLine = (kind, mood) => { const t = askSay(kind); return t ? { me: false, pet: mood, plain: false, text: t } : null; };

// The answer as plain text: for a follow-up, for "Make flashcards", and for the copy kept in notes.
const askFlatAnswer = (a) => a.ok ? [...a.steps.map((s, i) => (i + 1) + '. ' + s.text), ...a.beyond, a.unsure].filter(Boolean).join('\n') : a.raw;

async function askTopic(text, o = {}) {
  const n = askTopicNow(); if (!n || !text) return;
  if (ui.askBusy) { toast('Still answering the last one.'); return; }
  const bundle = o.bundle !== undefined ? o.bundle : typeof pageBundle === 'function' ? pageBundle() : null; // read before the page is redrawn
  if (!evReady()) { ui.askBusy = true; try { await Promise.race([evLoad(), new Promise((ok, no) => setTimeout(no, 8000))]); } catch (e) { } ui.askBusy = false; } // without them the answer says Mess has no points, as it would for an empty topic
  const points = askPoints(n, text, bundle), shown = o.shown || text;
  const linkMsg = (said) => ({ me: false, plain: false, links: true, text: said, q: text, n, prompt: askPromptB(n, points, aiOut(text, false), typeof PROMPT_MAX === 'number' ? PROMPT_MAX : 6000), pid: 'op' + Date.now() });
  const onDev = !!o.intent && typeof odUses === 'function' && odUses(o.intent); // a topic button, with the student's own on-device model (ondevice.js)
  const built = !onDev && !aiReady() && typeof builtinCan === 'function' && builtinCan() && !aiOffline(); // no key: Mess's own free AI (builtin.js)
  if (!onDev && built && !builtinOk()) { ui.askLog.push({ me: true, text: shown }, builtinGateMsg(text, { bundle, shown })); render(); return; }
  if (!onDev && !aiReady() && !built) { ui.askLog.push({ me: true, text: shown }, linkMsg('Mess has written your question as a prompt' + (points.length ? ", with Mess's points for this topic" : '') + '. Pick your AI:')); render(); return; }
  if (!onDev && aiOffline()) { ui.askLog.push({ me: true, text: shown }, linkMsg(OFFLINE_MSG)); render(); return; }
  const history = ui.askLog.filter(m => m.me || m.ans).map(m => ({ me: !!m.me, text: m.text }));
  ui.askLog.push({ me: true, text: shown }, { me: false, plain: false, wait: true, say: askSay('wait'), text: '...' }); ui.askBusy = true; render();
  const pend = ui.askLog[ui.askLog.length - 1];
  try {
    let raw;
    if (onDev) { raw = await odAsk(ASK_SYSTEM(askYear()), askUser(n, points, aiOut(text, false), [])); pend.by = odName(); }
    else if (built) { const q = aiOut(text, false); let user = askUser(n, points, q, history); if (user.length > BUILTIN_USER) user = askUser(n, points, q, []); aiSent(BUILTIN_NAME, ASK_SYSTEM(askYear()), [{ role: 'user', content: user }], { onSent: (r) => { pend.sent = r; } }); const r = await builtinAsk('topic', q, user); raw = r.text; pend.by = BUILTIN_NAME; }
    else raw = await callAI(ASK_SYSTEM(askYear()), [{ role: 'user', content: askUser(n, points, aiOut(text, false), history) }], { max: 1600, onSent: (r) => { pend.sent = r; } });
    const ans = parseAsk(raw, points), line = askPetLine('done', 'cheer');
    delete pend.wait; delete pend.plain; Object.assign(pend, { ans, q: text, n, ai: pend.by || (pend.sent ? pend.sent.to : askName()), points, text: askFlatAnswer(ans) });
    const at = ui.askLog.indexOf(pend); if (line && at >= 0) ui.askLog.splice(at, 0, line);
  } catch (e) {
    if (onDev) { const at = ui.askLog.indexOf(pend); ui.askLog.splice(at - 1, 2); ui.askBusy = false; toast("The model on this device couldn't answer, so Mess asked its usual AI."); return askTopic(text, Object.assign({}, o, { intent: '' })); }
    Object.assign(pend, linkMsg(e && e.builtin ? builtinMiss(e) : aiOffline() ? OFFLINE_MSG : e && e.net ? NONET_MSG(e) : aiMsg(e).replace(/([^.!?])$/, '$1.') + ' Here is your question for your own AI instead:')); delete pend.wait; delete pend.sent; delete pend.by; if (e && e.builtin) pend.ownKey = true;
    const line = askPetLine('miss', 'hello'), at = ui.askLog.indexOf(pend); if (line && at >= 0) ui.askLog.splice(at, 0, line);
  }
  ui.askBusy = false; render();
}

// One point under a step: its words, where it is from, and a way to report it.
function askPointHTML(p, n) {
  const report = 'mailto:hello@messmed.co.uk?subject=' + encodeURIComponent('Report Mess claim ' + p.id) + '&body=' + encodeURIComponent('Topic: ' + n + '\nClaim ID: ' + p.id);
  const src = p.source_url && /^https:\/\//.test(p.source_url) ? `<a href="${esc(p.source_url)}" target="_blank" rel="noopener">${esc(p.source)}</a>` : esc(p.source);
  return `<p>${esc(p.text)}</p><p class="m">${src ? 'Source: ' + src + (p.checked_on ? ' · quote taken ' + esc(p.checked_on) : '') + ' · ' : ''}${Number.isInteger(p.k) ? `<button class="tlink" data-a="askstep" data-v="${p.k}">Show it in the story</button>` : `<a class="tlink" href="${esc(report)}">Report this</a>`}</p>`;
}
const ASK_ABOUT = (ai) => `<details class="dd ddinline askabout"><summary class="tlink s">About these answers</summary><p class="s m" style="margin:6px 0 0">Answers come from ${esc(ai)}, using Mess's points where it can. A quote under a step shows where it came from; a * means it isn't from Mess, so check it yourself. For learning, not for real patients.</p></details>`;
// A step or section with no quote from Mess's points gets one small *, and the answer says once what it means (Sofia, 23 Dec 2026).
const AI_NOT = '<span class="ainot"><span aria-hidden="true">*</span><span class="twvh"> (not from Mess)</span></span>';
// The body of an answer: used in the chat (with its points to open) and in the kept copy on the topic page.
function askBody(a, n, points) {
  const byId = new Map((points || []).map(p => [p.id, p]));
  if (!a.ok) return `<p class="airaw">${askClean(a.raw)}</p>`;
  return `${a.steps.length ? `<ol class="aisteps">${a.steps.map(s => { const p = s.ids.length ? byId.get(s.ids[0]) : null; return `<li><span>${askClean(s.text)}${s.quote ? '' : AI_NOT}</span>${s.quote ? (p ? `<details class="aiq"><summary>“${askClean(s.quote)}”</summary>${askPointHTML(p, n)}</details>` : `<span class="aiq aiqflat">“${askClean(s.quote)}”${s.src ? ' · ' + esc(s.src) : ''}</span>`) : ''}</li>`; }).join('')}</ol>` : ''}${a.beyond.length ? `<h4>Also worth knowing${AI_NOT}</h4><ul class="aibeyond">${a.beyond.map(x => `<li>${askClean(x)}</li>`).join('')}</ul>` : ''}${a.beyond.length || a.steps.some(s => !s.quote) ? '<p class="s m ainotkey">* Not from Mess, so check it yourself.</p>' : ''}${a.removed ? `<p class="s ainote">Mess removed a dose it couldn't check: look it up in your course's formulary.</p>` : ''}${a.unsure ? `<p class="s ainote"><b>Not sure:</b> ${askClean(a.unsure)}</p>` : ''}`;
}
function askCard(m, i) {
  const a = m.ans, saved = !!m.saved && askSaved(m.n).some(x => x.id === m.saved);
  return `<div class="aicard" data-i="${i}"><div class="aihead"><span class="aiflag">AI answer · not checked${a.ok ? ' · ' + esc(m.ai) : ''}</span></div>${a.ok && !m.points.length ? '<p class="s m" style="margin:8px 0 0">Mess has no points for this topic yet.</p>' : ''}${askBody(a, m.n, m.points)}${a.ok && a.check ? `<div class="aicheck"><b>Check yourself</b><p>${askClean(a.check)}</p><label class="s m" for="askmine${i}">Your answer (just for you: Mess doesn't mark it)</label><textarea class="f" id="askmine${i}" rows="2" data-askmine="${i}">${esc(m.mine || '')}</textarea></div>` : ''}${m.sent ? sentFold(m.sent) : ''}<div class="row aibtns"><button class="btn sm" data-a="asksave" data-v="${i}"${saved ? ' disabled' : ''}>${saved ? 'Saved to your notes' : 'Save to my notes'}</button><button class="btn sm" data-a="askmore">Ask a follow-up</button>${saved ? `<button class="tlink s" data-a="asksee">See it on the page</button>` : ''}</div>${ASK_ABOUT(m.ai)}</div>`;
}
// No key (or the AI couldn't be reached): the question as a prompt, one tap from the student's own AI.
// 9 Dec 2026: the question is never put in the web address (it used to be, for ChatGPT, Claude and Perplexity: Help says
// "Nothing goes in the web address", and an address stays in browser history). Every AI opens on its start page with the prompt copied.
function askLinks(m, i) {
  const b = (name) => `<button class="gobtn" data-a="askopen" data-v="${esc(name)}|${i}">${esc(name)} ↗</button>`, more = OWN_AI.map(a => a[0]).filter(x => !['ChatGPT', 'Claude', 'Gemini'].includes(x));
  return `<div class="msg them asklinks"><span class="who">Mess</span>${esc(m.text)}<div class="bchips">${['ChatGPT', 'Claude', 'Gemini'].map(b).join('')}<details class="dd ddinline askmoreai"><summary class="icob gobtn" title="More" aria-label="More">${DOTS}</summary><div class="bchips">${more.map(b).join('')}<button class="icob gobtn" data-a="owncopy" data-v="${m.pid}" title="Copy only" aria-label="Copy only">${COPY}</button></div></details></div>${m.ownKey ? '<button class="gobtn" data-a="goto" data-v="Profile">Use my own key</button>' : ''}<p class="s m" style="margin:8px 0 0">Each one copies the prompt and opens that AI: paste it in and send. Nothing goes in the web address. Mess never sees the answer.</p><details class="dd ddinline"><summary class="tlink s">See or change the prompt</summary><textarea class="f ownp" id="${m.pid}" rows="6" aria-label="Your prompt">${esc(typeof guideText === 'function' ? guideText(m.prompt) : m.prompt)}</textarea></details><details class="dd ddinline askpaste"${m.pasteOpen ? ' open' : ''}><summary class="tlink s">Paste the answer to keep it</summary><textarea class="f" id="askpaste${i}" rows="4" aria-label="The answer from your AI" data-askpaste="${i}">${esc(m.paste || '')}</textarea><button class="btn sm" style="margin-top:6px" data-a="askkeep" data-v="${i}">Keep it</button><button class="tlink s" style="display:block;margin-top:8px;text-align:left" data-a="askback">Or turn the answer into notes and flashcards</button></details>${aiReady() ? '' : '<button class="tlink s" style="display:block;margin-top:8px;text-align:left" data-a="aion">Get answers inside Mess: add a key (some are free)</button>'}</div>`;
}
// A new answer (or the AI links) opens at its question, so the student reads the card from the top, not its last line.
function askScroll(l) { const last = ui.askLog[ui.askLog.length - 1]; if (!last || !(last.ans || last.links || last.gate || last.prompt || (last.go && last.go.length && !last.me))) return; /* also a prompt card or an answer with a button: the small chat on a phone would open at its last line */ const qs = l.querySelectorAll('.msg.me'), q = qs[qs.length - 1]; if (q) l.scrollTop = Math.max(0, q.offsetTop - l.offsetTop - 4); }
// One line of the chat: an answer card, the links, the buddy's own line, or an ordinary message.
function askMsg(m, i) {
  if (m.ans) return askCard(m, i);
  if (m.gate) return builtinGateHTML(m, i);
  if (m.links) return askLinks(m, i);
  if (m.pet) return typeof petOn === 'function' && petOn() ? `<div class="petsay">${petImg(db.pet.kind, m.pet, 1, 'petsayimg')}<span>${esc(m.text)}</span></div>` : '';
  if (m.wait) return `${m.say && petOn() ? petWait('ask', m.say) : ''}<div class="msg them askwait" role="status"><span class="who">${esc(typeof builtinOk === 'function' && builtinOk() ? BUILTIN_NAME : askName())}</span>Working it out, step by step…</div>`;
  return msg(m, 'Answer');
}

// ---------- kept answers: on the topic page, under their own fold, never in the story or the student's notes
const askSaved = (n) => { const l = (db.aiAnswers || {})[n]; return Array.isArray(l) ? l : []; };
function askKeep(n, item) { db.aiAnswers = db.aiAnswers && typeof db.aiAnswers === 'object' ? db.aiAnswers : {}; (db.aiAnswers[n] = askSaved(n).slice()).push(item); save(); }
function askDrop(n, id) { if (!db.aiAnswers) return; db.aiAnswers[n] = askSaved(n).filter(x => x.id !== id); if (!db.aiAnswers[n].length) delete db.aiAnswers[n]; save(); }
function askFold(n) {
  const l = askSaved(n); if (!l.length) return '';
  const un = l.filter(x => !x.checked).length;
  return `<details class="dd ddinline aifold" id="aifold"${ui.aiFold ? ' open' : ''}><summary class="tlink">${un ? 'AI answers, not checked (' + un + ')' : 'AI answers (' + l.length + ')'}</summary><p class="s m" style="margin:6px 0 0">Kept apart from Mess's story and your own notes. Saved on this device.</p>${l.map(x => `<div class="aicard aikept"><div class="aihead"><b>${esc(x.q || 'An answer you pasted')}</b>${x.checked ? '<span class="s m">AI answer · you checked it</span>' : `<span class="aiflag sm">AI answer · not checked${x.ai ? ' · ' + esc(aiShown(x.ai)) : ''}</span>`}</div>${askBody(x.ans, n, [])}${x.ans.ok && x.ans.check ? `<p class="s ainote"><b>Check yourself:</b> ${askClean(x.ans.check)}${x.mine ? '<br><b>You wrote:</b> ' + esc(x.mine) : ''}</p>` : ''}<div class="row aibtns">${x.checked ? '' : `<button class="btn sm" data-a="askchecked" data-v="${esc(x.id)}">I've checked it</button>`}<button class="btn sm" data-a="askdel" data-v="${esc(x.id)}">Delete</button></div></div>`).join('')}</details>`;
}
// The topic page's own card: the same Ask, not a second chat. It opens the buddy's chat with the question in.
const topicChatSay = (n) => claimEvidence(n) || !evReady() ? "Answers use Mess's points where they can: statements tied to quotes from open sources, not yet checked by a person." : 'Mess has no points for this topic yet, so every step of an answer will be marked "not from Mess".';
function topicChat(n) {
  return `<section class="card askcardbox" style="margin-top:16px"><h3 style="margin:0">Ask about ${esc(n)}</h3><p class="s m" id="tchatsay" style="margin:4px 0 0">${topicChatSay(n)}</p><div class="row" style="flex-wrap:nowrap;margin-top:12px"><input class="f grow" id="tchatin" aria-label="Question about this topic" placeholder="Ask anything about ${esc(n)}" autocomplete="off" data-enter="tchatsend"><button class="icob btn" data-a="tchatsend" title="Ask" aria-label="Ask">${SEND}</button></div>${askChips(n)}<p class="s m" style="margin:10px 0 0">${aiReady() ? 'Answered by ' + esc(askName()) + ', here in Mess, and labelled "AI answer · not checked".' : typeof builtinCan === 'function' && builtinCan() ? "No key needed: Mess answers a few questions a day itself, labelled \"AI answer · not checked\". Don't type patient details." : 'No AI key yet, so Mess opens your question in ChatGPT, Claude or another AI.'} For learning only, not real patient decisions.</p>${askFold(n)}</section>`;
}
Object.assign(act, {
  tchatsend: () => { if (!peek('tchatin')) { needText('tchatin', 'Type your question first'); return; } if (ui.askBusy) { needText('tchatin', 'Still answering the last one. Your question is kept in the box'); return; } const text = val('tchatin'); ui.askOpen = true; ui.report = false; render(); ask(text); },
  askstart: (v) => { const n = askTopicNow(); if (!n) return; const bundle = typeof pageBundle === 'function' ? pageBundle() : null, s = askStarters(n, bundle)[+v]; if (!s) return; if (s[2].run) return s[2].run(s[3]); ui.askOpen = true; ui.report = false; render(); askTopic(s[1], { bundle, shown: s[0], intent: s[2].id }); },
  askmore: () => { const i = $('#askin'); if (i) { i.placeholder = 'Ask a follow-up'; i.focus(); } },
  askstep: (v) => { ui.askOpen = false; render(); const d = $('#sstep' + (+v)); if (d) { d.scrollIntoView({ block: 'start' }); const h = d.querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) { } } } },
  asksave: (v) => { const m = ui.askLog[+v]; if (!m || !m.ans) return; const byId = new Map(m.points.map(p => [p.id, p])), id = 'aa' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    // kept with each step's quote and where it came from, so it reads the same later whatever Mess's points become
    const ans = m.ans.ok ? { ...m.ans, steps: m.ans.steps.map(s => ({ text: s.text, ids: [], quote: s.quote, src: s.ids.length && byId.get(s.ids[0]) ? byId.get(s.ids[0]).source : '' })) } : { ok: false, raw: m.ans.raw };
    askKeep(m.n, { id, at: new Date().toISOString(), q: m.q, ai: m.ai, ans, mine: m.mine || '', checked: false }); m.saved = id; ui.aiFold = true; render();
    undoToast('Saved to your ' + m.n + ' notes, under "AI answers, not checked".', () => { askDrop(m.n, id); m.saved = null; }); },
  asksee: () => { ui.askOpen = false; ui.aiFold = true; render(); const f = $('#aifold'); if (f) { f.open = true; f.scrollIntoView({ block: 'start' }); const s = f.querySelector('summary'); if (s) s.focus({ preventScroll: true }); } },
  askkeep: (v) => { const m = ui.askLog[+v], box = $('#askpaste' + (+v)), t = box ? box.value.trim() : ''; if (!m || !m.links) return; if (!t) { needText('askpaste' + (+v), 'Paste the answer first'); return; } const id = 'aa' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    askKeep(m.n, { id, at: new Date().toISOString(), q: m.q, ai: 'pasted by you', ans: { ok: false, raw: t.slice(0, 12000) }, mine: '', checked: false }); m.paste = ''; m.pasteOpen = false; ui.aiFold = true; render();
    undoToast('Kept in your ' + m.n + ' notes, under "AI answers, not checked".', () => { askDrop(m.n, id); }); },
  askchecked: (v) => { const n = askTopicNow(), x = askSaved(n).find(y => y.id === v); if (!x) return; x.checked = true; save(); ui.aiFold = true; render(); undoToast('Marked as checked by you.', () => { x.checked = false; }); },
  askdel: (v) => { const n = askTopicNow(), l = askSaved(n), k = l.findIndex(y => y.id === v); if (k < 0) return; const x = l[k]; askDrop(n, v); ui.aiFold = true; render(); undoToast('Deleted that AI answer.', () => { db.aiAnswers = db.aiAnswers || {}; const back = askSaved(n).slice(); back.splice(k, 0, x); db.aiAnswers[n] = back; }); },
  // Open the question in the student's AI. The prompt is copied in the same tap, so a link that opens empty costs nothing.
  askopen: (v) => { const k = String(v).lastIndexOf('|'), name = String(v).slice(0, k), m = ui.askLog[+String(v).slice(k + 1)]; if (!m || !m.links) return; const box = $('#' + m.pid), prompt = aiOut(box && box.value.trim() ? box.value : m.prompt);
    m.pasteOpen = true; openOwn(name, prompt); render(); }
});
// What the student types in a card is kept through redraws.
if (typeof document !== 'undefined') document.addEventListener('input', (e) => { const t = e.target; if (!t || !t.dataset) return; if (t.dataset.askmine !== undefined) { const m = ui.askLog[+t.dataset.askmine]; if (m) m.mine = t.value; } if (t.dataset.askpaste !== undefined) { const m = ui.askLog[+t.dataset.askpaste]; if (m) { m.paste = t.value; m.pasteOpen = true; } } });
if (typeof document !== 'undefined') document.addEventListener('toggle', (e) => { const t = e.target; if (t && t.id === 'aifold') ui.aiFold = t.open; }, true);
