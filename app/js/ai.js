// Mess · ai.js · Every AI: providers, their limits, the copy-and-paste route, the ? understanding requests.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

// ---------- AI
// Patient details out of the student's own text wherever Mess puts it into what goes to an AI: the page (a placement
// case, their notes, their questions). Mess's own words (station scripts with
// made-up patients) are left as written; the typed message is done in boot.js.
const aiOut = (t, notify = true) => typeof intakeOut === 'function' ? intakeOut(String(t == null ? '' : t), notify) : String(t == null ? '' : t);
function memoryPrompt(notify = true) {
  const p = db.profile, bits = [];
  if (p.year || p.uni || p.curriculum) bits.push('Student: ' + [p.year, p.uni, p.curriculum].filter(Boolean).join(', ') + '.');
  return aiOut(bits.join('\n'), notify);
}
const PROVIDERS = {
  groq: { n: 'Groq (free key)', url: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile', keys: 'https://console.groq.com/keys' },
  gemini: { n: 'Google Gemini (free key)', url: 'https://generativelanguage.googleapis.com/v1beta/openai', model: 'gemini-3.8-flash', lite: 'gemini-3.5-flash-lite', keys: 'https://aistudio.google.com/apikey' },
  openrouter: { n: 'OpenRouter (hundreds of models, some free)', url: 'https://openrouter.ai/api/v1', model: 'openrouter/auto', keys: 'https://openrouter.ai/keys' },
  claude: { n: 'Claude', model: 'claude-haiku-5-5', keys: 'https://console.anthropic.com/' },
  openai: { n: 'ChatGPT / OpenAI', url: 'https://api.openai.com/v1', model: 'gpt-4o-mini', keys: 'https://platform.openai.com/api-keys' },
  mistral: { n: 'Mistral', url: 'https://api.mistral.ai/v1', model: 'mistral-small-latest', keys: 'https://console.mistral.ai/api-keys' },
  deepseek: { n: 'DeepSeek', url: 'https://api.deepseek.com/v1', model: 'deepseek-chat', keys: 'https://platform.deepseek.com/api_keys' },
  xai: { n: 'Grok', url: 'https://api.x.ai/v1', model: 'grok-3-mini', keys: 'https://console.x.ai/' },
  perplexity: { n: 'Perplexity', url: 'https://api.perplexity.ai', model: 'sonar', keys: 'https://www.perplexity.ai/settings/api' },
  custom: { n: 'Anything else, or one on your own computer', model: '' }
};
// Gemini (ask-ai brief job A, 7 Dec): Google's models page recommends 3.8 Flash and 3.5 Flash-Lite for new projects, and keeps the 2.5
// models for people who used them before. If a key can't use Flash, Mess uses Flash-Lite from then on; if Flash's free daily limit runs
// out, Mess uses Flash-Lite for the rest of the day and says so once. A model the student typed in You is used as typed.
const GEMINI_OLD = /^gemini-2\.5-flash$/; // the only model Mess ever filled in for Gemini: a saved copy of it is not the student's own choice
const geminiOwn = () => { const own = ((db.aiModels || {}).gemini || '').trim(); return own && !GEMINI_OLD.test(own) ? own : ''; };
function geminiModel() {
  const pv = PROVIDERS.gemini, own = geminiOwn();
  if (own) return own;
  return db.geminiLite === 'always' || db.geminiLite === localDay() ? pv.lite : pv.model;
}
const geminiNoAccess = (e) => [400, 403, 404].includes(e.status) && /not found|not supported|no access|permission|not available|limited to|unsupported model|model/i.test(e.message || '');
const geminiDayGone = (e) => e.status === 429 && (/per ?day|daily|PerDay/i.test(e.message || '') || /PerDay|Daily/i.test(e.quotaIds || '')); // the quota id can be only in error.details
function aiErr(res, msg) { const e = new Error(msg); e.status = res.status; e.retry = +(res.headers.get('retry-after') || 0); return e; }
// What actually went, recorded at the moment of sending (after redaction), so "What Mess sent" can't drift from it.
// Kept in memory only, never saved.
function aiSent(to, system, turns, o, mixed) { const rec = { to: String(to).replace(/\s*\(.*\)$/, ''), at: Date.now(), system: String(system || ''), mixed: !!mixed, turns: (turns || []).map(t => ({ role: t.role, content: String(t.content) })) }; if (o && typeof o.onSent === 'function') try { o.onSent(rec); } catch (e) { } }
function sentParts(s) { const t = '\n' + s.system, p = [s.turns.length > 1 ? 'The conversation so far' : 'Your message'];
  if (/in Mess: Case: /.test(t)) p.push('This placement case'); if (/Mess's points for this step/.test(t)) p.push("This page's points"); if (/\nThey selected this text: /.test(t)) p.push('What you selected');
  if (/\. My notes say: |\nTheir own notes on this topic /.test(t)) p.push('Your notes on this topic'); if (/in Mess: Question: /.test(t)) p.push('The question on screen');
  if (/\nStudent: /.test(t)) p.push('Your profile');
  const all = t + '\n' + s.turns.map(x => x.content).join('\n'), out = [...new Set((all.match(/\[([A-Za-z ]+) removed\]/g) || []).map(x => x.slice(1, -9)))]; return { parts: p, out };
}
function sentFold(s) { if (!s) return ''; const { parts, out } = sentParts(s), text = (s.system ? (s.mixed ? "Mess's instructions (sent at the start of your first message):\n" : "Mess's instructions:\n") + s.system + '\n\n' : '') + s.turns.map(x => (x.role === 'assistant' ? 'AI:\n' : 'Message:\n') + x.content).join('\n\n');
  return `<details class="dd ddinline sentfold" data-at="${s.at}"${(ui.sentOpen || {})[s.at] ? ' open' : ''}><summary class="tlink s">What Mess sent to ${esc(s.to)}</summary><p class="s m" style="margin:6px 0">Mess's instructions, plus: ${esc(parts.join(', '))}.${out.length ? ' Taken out first: ' + esc(out.join(', ')) + '.' : ''}</p><pre class="sentx">${esc(text)}</pre></details>`; }
async function callAI(system, turns, o = {}) {
  if (ui.sample) { const msgs = turns.map(t => ({ role: t.role, content: String(t.content) })); const lead = system + '\n' + memoryPrompt(); aiSent('Claude', lead, msgs, o, true); msgs[0] = { role: msgs[0].role, content: lead + '\n\n' + msgs[0].content }; const r = await ui.sample(msgs, { cache: false, modelTier: 'default' }); return r.text; }
  const key = getKey();
  if (db.ai === 'none' || db.ai === 'own' || (!key && db.ai !== 'custom')) throw new Error('nokey');
  const full = system + '\n' + memoryPrompt();
  let res, data;
  if (db.ai === 'claude') {
    const cModel = (db.aiModels || {}).claude || PROVIDERS.claude.model; aiSent('Claude', full, turns, o);
    try { res = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, body: JSON.stringify({ model: cModel, max_tokens: o.max || 2000, system: full, messages: turns }), ...inTime(120) }); } catch (e) { throw aiNet('Claude'); }
    data = await res.json(); if (!res.ok) throw aiErr(res, data.error?.message || 'AI error');
    return data.content.map(x => x.text || '').join('');
  }
  const prov = db.ai, pv = PROVIDERS[db.ai] || PROVIDERS.groq, base = (db.ai === 'custom' ? (db.aiUrl || '') : pv.url).replace(/\/+$/, ''), model0 = db.ai === 'gemini' ? geminiModel() : (db.aiModels || {})[db.ai] || pv.model; aiSent(db.ai === 'custom' ? (() => { try { return new URL(base).host; } catch (e) { return 'your AI'; } })() : pv.n, full, turns, o);
  const post = async (m) => {
  try { res = await fetch(base + '/chat/completions', { method: 'POST', headers: { 'content-type': 'application/json', ...(key ? { authorization: 'Bearer ' + key } : {}) }, body: JSON.stringify({ model: m, max_tokens: o.max || 2000, messages: [{ role: 'system', content: full }, ...turns] }), ...inTime(120) }); } catch (e) { throw aiNet(pv.n, " It may block browser apps. Use The AI you already use instead."); }
  data = await res.json().catch(() => ({})); if (!res.ok) { const er = data.error || (data[0] && data[0].error) || {}, e = aiErr(res, er.message || 'AI error'); try { e.quotaIds = JSON.stringify(er.details || []); } catch (x) { } throw e; }
    return data;
  };
  try { data = await post(model0); }
  catch (e) {
    if (prov !== 'gemini' || db.ai !== 'gemini' || model0 === pv.lite || geminiOwn() || e.net) throw e; // only Mess's own Gemini default falls back; a model the student typed is theirs
    if (geminiNoAccess(e)) { db.geminiLite = 'always'; save(); }
    else if (geminiDayGone(e)) { db.geminiLite = localDay(); save(); toast("Gemini's free daily limit is used up, so Mess switched to its lighter model."); }
    else throw e;
    data = await post(pv.lite);
  }
  return data.choices[0].message.content;
}
// A failed fetch (no signal, a blocked address, or a provider that blocks browser apps), as opposed to a bad reply.
const aiNet = (n, more) => Object.assign(new Error(n + " couldn't be reached from here." + (more || '')), { net: true });
// An AI on the student's own computer answers with no internet, so being offline doesn't stop it.
const aiLocal = () => db.ai === 'custom' && /^https?:\/\/(localhost|127(\.\d{1,3}){3}|\[::1\]|[^/:]+\.local)(:|\/|$)/i.test(db.aiUrl || '');
const aiOffline = () => navigator.onLine === false && !aiLocal();
const aiMsg = (e) => aiOffline() && e.message !== 'cancel' ? "You're offline, so the AI can't answer right now. Try again once you have a signal." : e.message === 'cancel' ? 'Cancelled.' : e.message === 'nokey' ? 'The AI is off. Add a key in You to use this.' : "Couldn't reach the AI: " + e.message;
const toTurns = (log) => { const t = log.map(m => ({ role: m.me ? 'user' : 'assistant', content: m.text })); while (t[0] && t[0].role === 'assistant') t.shift(); return t; };
const aiReady = () => !!ui.sample || (db.ai === 'custom' ? !!(db.aiUrl && (db.aiModels || {}).custom) : !!PROVIDERS[db.ai] && !!getKey());
// Teach me, Test me and Ask AI about it answer inside Mess when it can: the student's own AI, or Mess's free AI when there is
// no key (Sofia, 12 Dec 2026: Teach me "opens Claude with nothing" because it copied the prompt and opened Claude's start page).
const teachHere = () => aiReady() || (typeof builtinCan === 'function' && builtinCan() && navigator.onLine !== false);
const aiCan = () => !!ui.sample || db.ai !== 'none';
const aiTool = (system, turns) => aiReady() ? callAI(system, turns) : manualAI(system, turns[turns.length - 1].content);
function manualAI(system, user) { return new Promise((ok, no) => { if (ui.mp) ui.mp.no(new Error('cancel')); const prompt = system + '\n' + memoryPrompt(false) + '\n\n' + user + '\n\nReply with only what was asked for, with no extra text.'; ui.mp = { prompt, ok, no }; const pick = db.ownAI || 'Claude', list = [...OWN_AI.filter(a => a[0] === pick), ...OWN_AI.filter(a => a[0] !== pick)]; let m = $('#manual'); if (m) m.remove(); m = document.createElement('div'); m.id = 'manual'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Use your own AI'); m.innerHTML = `<div class="mbox"><h2>Use your own AI</h2><p class="m"><b>1.</b> Open your AI. Mess copies your prompt: paste it in and send it.</p><div class="mais">${list.map(([n]) => `<button class="seg" data-a="mopen" data-v="${n}">${n} ↗</button>`).join('')}<button class="seg" data-a="mcopy">Just copy it</button></div><p class="m"><b>2.</b> Paste its answer here.</p><textarea class="f" id="manualin" rows="6" aria-label="The AI's answer" placeholder="Paste the whole answer"></textarea><div class="row" style="margin-top:10px"><button class="btn pri" data-a="mdone">Add to Mess</button><button class="btn" data-a="mcancel">Cancel</button></div></div>`; document.body.appendChild(m); }); }
const aiLock = (text) => `<button class="lockbtn" data-a="aion">${esc(text || 'Needs the AI. Switch it on')} →</button>`;
// Each AI's own start page, with nothing of the student's in the address: a URL ends up in browser history, server logs
// and Referer headers, so a case or a note must never go in one. The prompt goes over by copy only.
const OWN_AI = [['Claude', 'https://claude.ai/new'], ['ChatGPT', 'https://chatgpt.com/'], ['Gemini', 'https://gemini.google.com/app'], ['Copilot', 'https://copilot.microsoft.com/'], ['Perplexity', 'https://www.perplexity.ai/'], ['Grok', 'https://grok.com/'], ['Mistral', 'https://chat.mistral.ai/chat'], ['DeepSeek', 'https://chat.deepseek.com/'], ['Meta AI', 'https://www.meta.ai/']];
// Prompts behind the Open-in buttons, kept in memory only (never in the page or a link).
const ownKeep = (p) => { ui.ownP = ui.ownP || {}; p = String(p); const have = Object.keys(ui.ownP).find(k => ui.ownP[k] === p); if (have) return have; const k = Object.keys(ui.ownP); if (k.length > 40) delete ui.ownP[k[0]]; const id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); ui.ownP[id] = p; return id; };
// The copy starts in the tap and the tab opens in the same tap (a browser only opens one then). If the copy fails, the
// tab is closed again and the prompt is shown to select and copy by hand, so the student always has it.
// link: the start of an address that carries the prompt (ChatGPT, Claude, Perplexity); the prompt is added to it as it is copied. said: what to say when it opened.
function openOwn(name, prompt, link, said) { prompt = aiOut(prompt); const own = OWN_AI.find(a => a[0] === name) || OWN_AI[0]; db.ownAI = own[0]; save(); const copied = copyText(prompt); let w = null; try { w = window.open(own[1], '_blank'); /* always the start page: the prompt is copied, never put in the address */ if (w) w.opener = null; } catch (e) { }
  copied.then(ok => { if (ok) return toast(w ? said || `Your prompt is copied. Paste it into ${own[0]}.` : `Your prompt is copied. Your browser blocked the new tab: open ${own[0]} and paste it in.`); try { if (w) w.close(); } catch (e) { } ownShow(own, prompt); }); }
function ownShow(own, prompt) { let m = $('#ownshowbox'); if (m) m.remove(); m = document.createElement('div'); m.id = 'ownshowbox'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Copy your prompt'); m.innerHTML = `<div class="mbox"><h2>Copy your prompt</h2><p class="m">Mess couldn't copy it for you. Select it all, copy it, then open ${esc(own[0])} and paste it in.</p><textarea class="f" id="ownshow" rows="8" readonly aria-label="Your prompt">${esc(prompt)}</textarea><div class="row" style="margin-top:10px"><a class="btn pri" href="${esc(own[1])}" target="_blank" rel="noopener">Open ${esc(own[0])} ↗</a><button class="icob btn" data-a="ownshut" title="Close" aria-label="Close">${CROSS}</button></div></div>`; document.body.appendChild(m); const t = $('#ownshow'); if (t) { t.focus(); t.select(); } }
// The prompt for a student with no AI set up in Mess: they copy it, or open it in their own AI. With o.page (the ?
// panel and Explain), on a story built from open sources, it carries the page bundle (the step's points and their
// sources, story.js) so their AI teaches from Mess's points. Callers that bring their own material (Fix a mistake,
// Test me, curricula) leave o.page off. Mess sends no guideline text either way: the line on guidance (Sofia, 25 Nov)
// asks the AI to name the guideline and tell the student to check it. The question comes before the bundle, and the
// bundle shrinks (notes, then the last points, then credits) so the whole prompt fits what an "Open in" link carries.
const PROMPT_MAX = 6000;
// What goes with the question when there is no page bundle. An AI cannot see the student's screen, so the prompt never
// says "what I'm looking at" (Sofia, 9 Dec 2026): it pastes the real thing (the topic and section, the question, the
// case), and says nothing at all when there is only a place (Home, the list of topics, Practice).
const ctxLine = () => { const c = context(true); return !c || c === ui.page || /^my (list of topics|plan for today)$|^Practice, /.test(c) ? '' : '\n\nContext from my study site, Mess: ' + c; };
const buildPrompt = (q, o = {}) => {
  const p = db.profile, who = [(p.year || 'A').toLowerCase() === 'a' ? 'a' : 'a ' + p.year.toLowerCase(), 'UK medical student', p.uni ? 'at ' + p.uni : '', p.curriculum && p.curriculum !== 'Something else' ? 'revising for ' + p.curriculum : ''].filter(Boolean).join(' ');
  let b = o.page ? (o.b !== undefined ? o.b : typeof pageBundle === 'function' ? pageBundle() : null) : null;
  const make = (b) => b ? `I'm ${who}.\nTeach from the points below; where UK guidance matters, name the guideline and tell me to check it. If you add anything that is not in these points, say so. Keep it to my year, and say when you're unsure.\n\nMy question: ${aiOut(q, false)}\n\nExplain it step by step, then end with one question to check I've understood.\n\nThis is from Mess (a free study site): ${bundleText(b, false)}`
    : `I'm ${who}.\nWhere UK guidance matters, name the guideline and tell me to check it, and say when you're unsure.\n\nMy question: ${aiOut(q, false)}${ctxLine()}\n\nExplain it clearly, step by step, then end with one question to check I've understood.`;
  let t = make(b);
  if (b && t.length > PROMPT_MAX) { b = { ...b, notes: [] }; t = make(b); }
  while (b && t.length > PROMPT_MAX && b.points.length > 1) { b = { ...b, points: b.points.slice(0, -1), cut: true }; t = make(b); }
  while (b && t.length > PROMPT_MAX && b.credits.length > 1) { b = { ...b, credits: b.credits.slice(0, -1), moreCredits: true }; t = make(b); }
  if (b && t.length > PROMPT_MAX) t = make(null); // still too long (a very long question): no bundle
  return t;
};
// Cut without splitting a character in two (a lone half breaks a link).
function charCut(s, n) { let t = String(s).slice(0, n); if (/[\ud800-\udbff]$/.test(t)) t = t.slice(0, -1); return t; }
const ownGo = (p) => { const id = ownKeep(p); return [...OWN_AI.filter(a => a[0] === db.ownAI), ...OWN_AI.filter(a => a[0] !== db.ownAI)].slice(0, 3).map(([n]) => ({ a: 'ownopen', v: n + '|' + id, label: 'Copy and open ' + n })); };
const ownLinks = (p) => `<div class="row" style="margin-top:10px">${ownGo(p).map(g => `<button class="btn" data-a="ownopen" data-v="${esc(g.v)}">${esc(g.label)} ↗</button>`).join('')}</div>`;
function aiNow() {
  if (ui.sample) return aiChoices();
  const isKey = !!PROVIDERS[db.ai], [t, d] = db.ai === 'own' ? ['The AI you already use', 'Mess writes the prompt, you paste the answer back.'] : isKey ? ['Connected with a key', PROVIDERS[db.ai].n + (aiReady() ? ', settings saved. Test it before using.' : '. Add your key to finish.')] : typeof builtinRow === 'function' && !aiReady() && !(db.builtin && db.builtin.ok === false) ? ['No AI of your own', "You don't need one: Mess's free AI, below, is on."] : ['No AI for now', 'Cases, scores, calculators and links all still work.'];
  const open = ui.aiFrom || ui.aiOpen || (isKey && !aiReady());
  return `<div class="ainow"><div><b>${t}</b><span class="s m">${esc(d)}</span>${aiProfHTML()}</div><button class="btn sm" data-a="aiopen" aria-expanded="${!!open}">${open ? 'Done' : 'Change'}</button></div>${open ? `<div style="margin-top:12px">${aiChoices()}</div>` : ''}${typeof builtinRow === 'function' ? builtinRow() : ''}${db.ai !== 'none' && !isKey ? `<div class="row" style="gap:8px;margin-top:10px;align-items:center"><label class="s m" for="ownai">Teaching opens in</label><select id="ownai" class="f" style="width:auto;min-height:36px;padding:0 34px 0 10px" data-ownai>${OWN_AI.map(([x]) => `<option ${(db.ownAI || 'Claude') === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>` : ''}`;
}
function aiChoices() {
  if (ui.sample) return '<div class="card"><b style="font-weight:600">Connected to your Claude account.</b><p class="s m" style="margin:4px 0 0">The AI in Mess is on, no key needed, because you opened it inside Claude.</p></div>';
  const isKey = !!PROVIDERS[db.ai], c = (k, on, t, d) => `<button class="choice ${on ? 'on' : ''}" data-a="aichoice" data-v="${k}" aria-pressed="${on}"><b style="display:block;font-size:18px;font-weight:600">${t}</b><span class="s">${d}</span></button>`, pv = PROVIDERS[db.ai], mdl = (db.aiModels || {})[db.ai] || '';
  return c('own', db.ai === 'own', 'The AI you already use', 'ChatGPT, Claude, Gemini, Copilot and more, on any plan. No key. Mess writes the prompt, and you paste the answer back.') + c('key', isKey, 'Connect with a key', 'Can work right inside Mess after you test it. Some keys are free.') + (isKey ? `<div style="margin:-2px 0 12px"><label class="l" for="aiprov">Which AI</label><select class="f" id="aiprov" data-aiprov>${Object.entries(PROVIDERS).map(([k, x]) => `<option value="${k}" ${db.ai === k ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}</select>${db.ai === 'custom' ? `<p class="s m" style="margin:8px 0 6px">For any service with an OpenAI-style address. For an AI on your own computer like Ollama, try http://localhost:11434/v1.</p><label class="l" for="aiurl">Address</label><input class="f" id="aiurl" value="${esc(db.aiUrl || '')}" placeholder="https://..."><label class="l" for="aimodel" style="margin-top:8px">Model</label><input class="f" id="aimodel" value="${esc(mdl)}" placeholder="Model name">` : `<p class="s m" style="margin:8px 0 6px">Get your key at <a href="${pv.keys}" target="_blank" rel="noopener">${esc(new URL(pv.keys).hostname)}</a>, then paste it here. It stays in this browser and only goes to that AI company.</p>${db.ai === 'gemini' || db.ai === 'groq' ? `<p class="s m agenote" style="margin:0 0 6px">${db.ai === 'gemini' ? 'Gemini' : 'Groq'} keys are for people aged 18 or over (${db.ai === 'gemini' ? 'Google' : 'Groq'}'s rule). Under 18? Use The AI you already use instead: no key needed.</p>` : ''}`}<div class="row" style="flex-wrap:nowrap;margin-top:6px"><input class="f grow" id="keyin" type="password" autocomplete="off" aria-label="AI key" placeholder="${getKey() ? 'Key saved. Paste to replace' : db.ai === 'custom' ? 'Key, if it needs one' : 'Paste your key'}"><button class="btn pri" data-a="savekey">Save</button><button class="btn" data-a="aitest">Test</button></div>${db.ai !== 'custom' ? `<details style="margin-top:8px"><summary class="s">Use a different model</summary><input class="f" id="aimodel" style="margin-top:6px" value="${esc(mdl)}" placeholder="${esc(pv.model)}" aria-label="Model name"></details>` : ''}<p class="s" id="keynote" style="color:var(--mark);margin:7px 0 0"></p></div>` : '') + c('none', db.ai === 'none', 'No AI for now', 'Cases, scores, calculators and links all still work.');
}

const INTENTS = ['test', 'cards', 'task', 'day', 'score', 'note', 'exam', 'stats'];
function ctxTopic() { if (ui.page === 'Topics' && ui.topic) return ui.topic; if (ui.page === 'Placement' && ui.curId) { const c = db.cases.find(x => x.id === ui.curId); if (c) return caseTags(c)[0] || ''; } if (ui.page === 'Practice' && ui.mode === 'Questions' && ui.q.stage === 'session') { const q = pool()[ui.q.i]; if (q) return qTags(q)[0] || ''; } return ''; }
function parseIntent(text) { const t = text.trim(), l = t.toLowerCase(), tp = () => topicsIn(t)[0] || ctxTopic(); let m; if (/\b(lecture|slides|powerpoint|pdf)\b/.test(l) && /\b(add|summari[sz]e|upload|drop|import|sort|turn)\b/.test(l)) return { do: 'lecture' }; if (/\banki\b/.test(l) && !/^what|\bwhat is\b/.test(l)) return { do: 'anki' }; if ((m = t.match(/flash ?cards?\s*[:\-]\s*(.+?)\s*(?:\||=>|->)\s*(.+)$/i))) return { do: 'card1', f: m[1], b: m[2], topic: tp() }; if (/\b(review|do|go through)\b.*flash ?cards?/.test(l)) return { do: 'review', topic: topicsIn(t)[0] || '' }; if (/\b(make|create|add|write|give|turn|generate|new|save)\b.*(flash ?cards?|\bcards?\b)|^flash ?cards?\b/.test(l)) return { do: 'cards', topic: tp(), text: t, fromLast: /\b(that|this|it)\b/.test(l) }; if (/^(please |can you |could you )?(test|quiz) me\b|\b(give|write|make)\b.*\b(me )?(some |a few |\d+ |a )?(questions?|sbas?|quiz)\b/.test(l)) return { do: 'test', topic: tp(), text: t }; if ((m = t.match(/^(?:add (?:a )?task|task|to-?do|remind me to)[:\s]+(.+)$/i))) return { do: 'task', text: m[1] }; const hasTime = /\b\d{1,2}(:\d{2})?\s*(am|pm)\b|\b\d{1,2}:\d{2}\b/.test(l); if (hasTime && (/^(add|put|stick|book|schedule)\b/.test(l) || /\b\d+(\.\d+)?\s*(h|hr|hrs|hours?|mins?|minutes)\b/.test(l)) && !/\b(exam|finals|akt|cca|psa)\b/.test(l)) return { do: 'day', text: t.replace(/^(add|put|stick|book|schedule)\s+(an?\s+)?/i, '').replace(/\b(to|in|on|into)?\s*(my\s+)?(calendar|day|diary|timetable|schedule)\b/gi, ' ').trim(), tomorrow: /\btomorrow\b/.test(l) }; if (/^(add|put|stick)\b.*\b(calendar|my day|diary|timetable|schedule)\b/.test(l) || /^calendar\s*:/.test(l)) return { do: 'day', text: t.replace(/^(add|put|stick)\s+|\b(to|in|on|into)?\s*(my\s+)?(calendar|day|diary|timetable|schedule)\b[:\s]*|^calendar\s*:/gi, ' ').trim(), tomorrow: /\btomorrow\b/.test(l) }; if ((m = t.match(/^my\s+.*?\b(?:exams?|finals|akt|cca|psa|mock)\b.*?\b(?:is|are)\s+(.+)$/i))) return { do: 'exam', text: t }; if (/\b(i )?(got|scored)\b.*\d|^(score|log)\b.*\d/.test(l) && parseScores(t).found.length) return { do: 'score', text: t }; if (/how am i doing|\bmy stats\b|\bmy weak|\bweakest\b|what should i (do|revise|work on)/.test(l)) return { do: 'stats' }; if ((m = t.match(/^(?:add|save|put|write)\b.*?\bnotes?\b\s*[:\-]\s*(.+)$/i)) || (m = t.match(/^note\s*[:\-]\s*(.+)$/i))) return { do: 'note', topic: topicsIn(t.split(/[:\-]/)[0])[0] || ctxTopic(), text: m[1] }; if (/^(add|save|put|keep)\b.*\b(that|this|it)\b.*\bnotes?\b/.test(l)) return { do: 'note', topic: topicsIn(t)[0] || ctxTopic(), fromLast: true }; if ((m = t.match(/^(?:add|new|create)(?: a)?(?: new)? (?:topic|condition|drug)[:\s]+(.+)$/i))) return { do: 'newtopic', text: m[1] }; if (/^(open|go to|take me to|show me)\b/.test(l) && topicsIn(t)[0]) return { do: 'open', topic: topicsIn(t)[0] }; return null; }
const lastAnswer = () => { const a = ui.askLog.filter(m => !m.me && m.text && m.text !== '...' && m.plain !== false).pop(); return a ? a.text : ''; };
async function aiCards(t, extra) { const raw = await aiTool('Write 5 flashcards for a UK final-year medical student (where UK guidance matters, name the guideline and tell the student to check it). Return only JSON: [{"f":"question","b":"short answer"}].', [{ role: 'user', content: 'Topic: ' + t + '' + (extra ? '\n' + extra : '') }]), l = JSON.parse(raw.slice(raw.indexOf('['), raw.lastIndexOf(']') + 1)); return l.filter(c => c.f && c.b && addCard(String(c.f), String(c.b), 'AI', t) && markAI()).length; }
async function aiQs(t, k) { const raw = await aiTool('Write ' + k + ' original single-best-answer questions for a UK final-year medical student. Return only JSON: [{"stem":"","opts":["","","","",""],"a":0,"why":"under 40 words"}] where a is the index of the correct option. In "why", where UK guidance matters, name the guideline and tell the student to check it.', [{ role: 'user', content: 'Topic: ' + t + '' }]), l = JSON.parse(raw.slice(raw.indexOf('['), raw.lastIndexOf(']') + 1)); db.myQs = db.myQs || []; let got = 0; l.forEach(o => { if (o.stem && Array.isArray(o.opts) && o.opts[o.a] && !allQs().some(x => x.stem === o.stem)) { db.myQs.push({ id: 'q' + Date.now() + db.myQs.length, kind: 'SBA', ai: true, topic: areaOf(t), stem: String(o.stem), opts: o.opts.slice(0, 5).map(String), a: o.a, why: String(o.why || ''), tp: t }); got++; } }); save(); return got; }

const undoable = () => { ui.undo = JSON.stringify(db); return { a: 'askundo', label: 'Undo' }; };
function answerChips(q, a) { const here = ctxTopic(), t = topicsIn(q)[0] || here || topicsIn(a)[0]; if (!t) return []; const v = t; return [...(t !== (ui.page === 'Topics' ? ui.topic : '') ? [{ to: 'Topic/' + t, label: 'Open ' + t }] : []), { a: 'askdo', v: 'note|' + v, label: 'Save to my notes' }, { a: 'askdo', v: 'cards|' + v, label: 'Make flashcards' }, { a: 'askdo', v: 'test|' + v, label: 'Test me' }]; }
async function runIntent(it, text) { const t = it.topic || '', ask1 = (x) => ({ text: x }); switch (it.do) {
  case 'anki': { return { text: "It's in Flashcards: send your cards to Anki, or download a file for it.", go: [{ a: 'topicanki', label: 'Go to Anki' }] }; }
  case 'review': { return { text: (t ? cardsFor(t).length + ' on ' + t : (db.cards || []).length + ' cards') + ' in your deck.', go: [{ a: 'topiccards', v: t, label: 'Review now' }] }; }
  case 'card1': { const u = undoable(), ok = addCard(it.f, it.b, t || 'Your card', t); return { text: ok ? 'Added' + (t ? ' to ' + t : '') + '.' : 'Already in your flashcards.', go: [...(ok ? [u] : []), { a: 'topiccards', v: t, label: 'Review' }] }; }
  case 'cards': { if (!t) return ask1('Which topic? Say something like "make flashcards on asthma".'); if (!aiCan()) return { text: 'Add your own on the ' + t + ' page, or ask your AI and paste them in.', go: [{ to: 'Topic/' + t, label: 'Open ' + t }] }; const u = undoable(), k = await aiCards(t, it.fromLast || it.useLast ? lastAnswer() : ''); return { text: k ? 'Added ' + k + ' to ' + t + ', written by AI. Edit any of them from the topic page.' : 'Those were already in your deck.', go: [...(k ? [u] : []), { a: 'topiccards', v: t, label: 'Review them' }, { to: 'Topic/' + t, label: 'Open ' + t }] }; }
  case 'test': { if (!t) return { text: 'Which topic? Or pick from your questions.', go: [{ to: 'Practice/Questions', label: 'Questions' }] }; let have = qsFor(t).length; if (have < 3 && aiCan()) have += await aiQs(t, 3); if (!have) return { text: 'Nothing on ' + t + ' yet. Add your own, or take it to your AI.', go: [{ to: 'Topic/' + t, label: 'Open ' + t }, ...ownGo(buildPrompt('Test me on ' + t + ' with UK finals style single best answer questions, one at a time.'))] }; ui.topic = t; setTimeout(() => act.topicqs('0'), 0); toast('Your ' + t + ' questions. It all counts in How it’s going. Make a flashcard from any of them.'); return { text: 'Started ' + have + ' on ' + t + ' in Practise.' }; }
  case 'task': { const u = undoable(); db.tasks.push({ t: it.text, done: false }); save(); return { text: 'On your list: ' + it.text + '.', go: [u, { to: 'Today', label: 'Today' }] }; }
  case 'day': { const said = it.text || text, on = await dayRead(text), own = on && await dayRead(said), raw = (own && !own.due ? own.rest : said).replace(/\btomorrow\b/i, ' ').trim(), p = parseDay(raw), tom = it.tomorrow || /\btomorrow\b/i.test(text); if (!p) return ask1('What time? Try "add to my calendar 3pm teaching 2 hours".'); const u = undoable(); let date = todayKey(); if (tom) { const d = new Date(); d.setDate(d.getDate() + 1); date = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0'); } const far = !tom && on && on.date !== date ? on.says || lhDaySays(on.date, new Date()) : ''; if (far) date = on.date; db.day.push({ ...p, date }); save(); return { text: 'In your day' + (tom ? ' for tomorrow' : far ? ' for ' + far : '') + ': ' + hhmm(p.start) + ' ' + (p.label || raw) + '.', go: [u, { to: 'Today', label: 'Today' }] }; }
  case 'exam': { const u = undoable(); db.examDate = it.text.replace(/^my \s*/i, ''); save(); return { text: 'Saved: ' + db.examDate + '.', go: [u, { to: 'Today', label: 'Today' }] }; }
  case 'score': { const { found } = parseScores(it.text || text); if (!found.length) return ask1('Say it like "cardio 62" and I\'ll log it.'); const u = undoable(); found.forEach(f => putScore(f.area, Math.min(100, f.v))); save(); return { text: 'Logged ' + found.map(f => f.area + ' ' + Math.min(100, f.v) + '%').join(', ') + '.', go: [u, { to: 'Gaps', label: 'How it’s going' }] }; }
  case 'stats': { const low = lowest(), done = db.history.length, right = db.history.filter(x => x.ok).length; if (!low && !done) return { text: 'No stats yet. Do some questions or log a score.', go: [{ to: 'Practice/Questions', label: 'Questions' }, { to: 'Gaps', label: 'How it’s going' }] }; return { text: (done ? right + ' of ' + done + ' right so far. ' : '') + (low ? 'Lowest: ' + low[0] + ' at ' + low[1] + '%.' : ''), go: [{ to: 'Gaps', label: 'How it’s going' }, ...(low ? [{ a: 'qgo2', v: low[0], label: 'Do ' + low[0] + ' questions' }] : [])] }; }
  case 'note': { if (!t) return ask1('Which topic? Open it first, or say "add to my asthma notes: ...".'); const body = it.fromLast ? lastAnswer() : it.text; if (!body) return ask1('Nothing to save yet.'); 
    const f = await whoLoad().then(() => flagIn(body, []), () => null); if (f && !it.fromLast) return ask1('That looks like it could name a patient (' + f.it + '), so it isn’t saved. Say it again without the name.');
    const u = undoable(); yoAddNote(t, { t: body.trim(), ...(it.fromLast ? { from: 'Written by AI, not checked' } : {}) }); return { text: 'Added to your notes on ' + t + '.', go: [u, { to: 'Topic/' + t, label: 'Open ' + t }] }; }
  case 'newtopic': { setTimeout(() => { ui.page === 'Topics' ? act.tnew(it.text) : (go('Topics'), act.tnew(it.text)); }, 0); return { text: 'Opened a new topic for ' + it.text + '.' }; }
  case 'lecture': { setTimeout(() => act.lecopen(), 0); return { text: 'Drop the file in the box that just opened.' }; }
  case 'open': { setTimeout(() => act.topicopen(t), 0); return { text: 'Opening ' + t + '.' }; }
  } return { text: "Couldn't do that one." }; }
async function intentReply(text, it) { ui.askLog.push({ me: true, text }, { me: false, text: '...' }); render(); const m = ui.askLog[ui.askLog.length - 1]; try { Object.assign(m, await runIntent(it, text)); } catch (e) { if (aiOffline() || (e && e.net)) { m.text = aiOffline() ? OFFLINE_MSG : NONET_MSG(e); m.prompt = buildPrompt(text, { page: true }); m.pid = 'op' + Date.now(); } else m.text = aiMsg(e); } if (ui.askOpen) render(); else render(); }
// A list of topics as plain links, the first few showing (a cloud of 14 pills was the messiest thing on a topic page).
const tLinks = (ns) => { const a = (n) => `<button class="tl" data-a="topicopen" data-v="${esc(n)}">${esc(n)}</button>`, few = ns.length > 5 ? 4 : 5; return `<div class="tls">${ns.slice(0, few).map(a).join('')}</div>${ns.length > few ? `<details class="tlm"><summary class="tlink s">${ns.length - few} more ▾</summary><div class="tls">${ns.slice(few).map(a).join('')}</div></details>` : ''}`; };
const tChip = (n) => `<button class="tag" data-a="topicopen" data-v="${esc(n)}">${esc(n)}</button>`;
Object.assign(act, {
  aion: () => { ui.aiFrom = ui.page; go('Profile'); setTimeout(() => { const n = $('#aisec'); if (n) n.scrollIntoView({ block: 'start' }); const k = $('#keyin'); if (k) k.focus({ preventScroll: true }); }, 30); },
  aiback: () => { const p = ui.aiFrom; ui.aiFrom = null; go(p); }
});
Object.assign(act, {
  aichoice: (v) => { db.ai = v === 'key' ? (PROVIDERS[db.ai] ? db.ai : db.aiLast || 'groq') : v; if (PROVIDERS[db.ai]) db.aiLast = db.ai; save(); render(); },
  savekey: () => { const k = val('keyin'), mi = $('#aimodel'), ui2 = $('#aiurl'); try { if (k) localStorage.setItem(SECRET + '.' + db.ai, k); } catch (e) {} db.aiModels = db.aiModels || {}; if (mi) { if (mi.value.trim()) db.aiModels[db.ai] = mi.value.trim(); else delete db.aiModels[db.ai]; } if (ui2) db.aiUrl = ui2.value.trim(); save(); const n = $('#keynote'); if (n) n.textContent = 'Saved.'; },
  aitest: async () => { act.savekey(); const n = $('#keynote'); if (!aiReady()) { if (n) n.textContent = db.ai === 'custom' ? 'Add the address and model first.' : 'Add your key first.'; return; } if (n) n.textContent = 'Testing...'; try { const r = await callAI('Reply with the single word OK.', [{ role: 'user', content: 'Test' }]); const e = $('#keynote'); if (e) e.textContent = r ? 'It works.' : 'It answered with nothing. Try another model.'; } catch (err) { const e = $('#keynote'); if (e) e.textContent = aiMsg(err); } },
  mopen: (v) => { openOwn(v, ui.mp ? ui.mp.prompt : ''); db.ownAI = v; save(); },
  mcopy: () => { if (ui.mp) copyText(ui.mp.prompt).then(ok => toast(ok ? 'Copied. Paste it into your AI.' : "Couldn't copy that here.")); },
  mdone: () => { const t = $('#manualin').value.trim(); if (!t) { toast('Paste the answer first.'); return; } const m = ui.mp; ui.mp = null; $('#manual').remove(); if (m) m.ok(t); },
  mcancel: () => { const m = ui.mp; ui.mp = null; const b = $('#manual'); if (b) b.remove(); if (m) m.no(new Error('cancel')); }
});
Object.assign(act, {
  ownsend: (v) => { const [n, id] = v.split('|'), box = $('#' + id); openOwn(n, box ? box.value : ''); },
  ownshut: () => { const m = $('#ownshowbox'); if (m) m.remove(); },
  ownopen: (v) => { const k = String(v || '').lastIndexOf('|'), n = String(v).slice(0, k), id = String(v).slice(k + 1), p = (ui.ownP || {})[id]; if (p == null) return toast('That prompt is gone. Ask again to get a new one.'); openOwn(n, p); },
  owncopy: (id) => { const box = $('#' + id); if (box) copyText(aiOut(box.value)).then(ok => toast(ok ? 'Copied.' : 'Select the text and copy it yourself.')); }
});
Object.assign(act, {
  aiopen: () => { if (ui.aiFrom) { ui.aiFrom = null; ui.aiOpen = false; } else ui.aiOpen = !ui.aiOpen; render(); }
});
// ---------- What each AI can do. Mess adapts to it, and tells the student.
// Free limits change often; these are rough and say so.
const AI_PROF = {
  sample: { n: 'your Claude account', free: 'Uses your Claude plan', batch: 30000, gap: 0, vision: true, audio: false, day: 'Your Claude plan’s usage limits', privacy: 'Goes through your Claude account.', good: ['Long, careful answers', 'Whole lectures in few steps'], limits: ['Only works while Mess is open inside Claude', 'Big lectures use more of your Claude allowance'], fixes: ['On the website or the app, use a free Groq or Gemini key instead'] },
  groq: { n: 'Groq', free: 'Free', batch: 9000, gap: 2500, vision: false, audio: true, day: 'About 30 a minute and 1,000 a day on the free plan', privacy: 'Groq says it doesn’t train on what you send.', good: ['Very fast', 'Free'], limits: ['Free per-minute limits can slow a big lecture down', 'Doesn’t read slide pictures in Mess yet'], fixes: ['Mess slows down and waits for you automatically', 'For huge lectures, add a Gemini key as well and switch'] },
  gemini: { n: 'Gemini', free: 'Free', batch: 40000, gap: 6000, vision: true, audio: false, day: 'About 5 to 15 a minute on the free plan, and a daily cap', privacy: 'Google may use free-plan data to improve its products outside the UK and EU. Check their terms.', good: ['Huge memory, so whole lectures in few steps', 'Free'], limits: ['Slow pace on the free plan, so big lectures take a few minutes'], fixes: ['Leave it running: Mess paces itself to the limit'] },
  openrouter: { n: 'OpenRouter', free: 'Free models, or pay per use', batch: 12000, gap: 3500, vision: false, audio: false, day: 'Free models: about 20 a minute and 50 a day', privacy: 'Depends on the model you pick.', good: ['Lots of models to choose from'], limits: ['50 free requests a day goes quickly: a big lecture uses 10 or more'], fixes: ['Use Groq or Gemini for lectures, or add credit to OpenRouter'] },
  claude: { n: 'Claude (key)', free: 'Paid', batch: 30000, gap: 0, vision: true, audio: false, day: 'Depends on your API plan', privacy: 'Anthropic doesn’t train on API data by default.', good: ['Careful, accurate notes', 'Long lectures in few steps'], limits: ['Costs money per use'], fixes: [] },
  openai: { n: 'ChatGPT (key)', free: 'Paid', batch: 30000, gap: 0, vision: true, audio: true, day: 'Depends on your API plan', privacy: 'OpenAI doesn’t train on API data by default.', good: ['Reliable'], limits: ['Costs money per use'], fixes: [] },
  mistral: { n: 'Mistral', free: 'Free tier', batch: 12000, gap: 2500, vision: false, audio: false, day: 'Generous free tier', privacy: 'The free tier asks you to let Mistral train on your data.', good: ['Free', 'European'], limits: ['Free tier needs you to opt into training'], fixes: ['Avoid putting anything personal in'] },
  deepseek: { n: 'DeepSeek', free: 'Very cheap', batch: 20000, gap: 0, vision: false, audio: false, day: 'Depends on your plan', privacy: 'Servers in China. Check their terms.', good: ['Cheap', 'Good reasoning'], limits: ['Can’t read pictures'], fixes: [] },
  xai: { n: 'Grok', free: 'Paid', batch: 30000, gap: 0, vision: true, audio: false, day: 'Depends on your plan', privacy: 'Check xAI’s terms.', good: ['Long memory'], limits: ['Costs money per use'], fixes: [] },
  perplexity: { n: 'Perplexity', free: 'Paid', batch: 15000, gap: 1000, vision: false, audio: false, day: 'Depends on your plan', privacy: 'Check Perplexity’s terms.', good: ['Searches the web for up-to-date answers'], limits: ['Less reliable at the structured output lectures need'], fixes: ['Use Groq, Gemini or Claude for lectures'] },
  custom: { n: 'your own AI', free: 'Free if it runs on your computer', batch: 6000, gap: 0, vision: false, audio: false, day: 'No limits, just your computer’s speed', privacy: 'Nothing leaves your computer if it runs locally.', good: ['Completely private', 'No limits'], limits: ['Small models write weaker notes', 'Slower on most laptops'], fixes: ['Use a bigger model if your computer can take it'] },
  own: { n: 'the AI you already use', free: 'Works on any plan', batch: 0, gap: 0, vision: false, audio: false, day: 'Your AI’s own limits', privacy: 'You copy and paste, so you see exactly what’s sent.', good: ['No key, no setup', 'Any AI, including free ChatGPT, Claude and Gemini'], limits: ['You paste each step yourself', 'Lectures are done in one shorter pass, not slide by slide'], fixes: ['Add a free Groq or Gemini key in You and Mess does it all for you'] },
  none: { n: 'no AI', free: 'Free', batch: 0, gap: 0, vision: false, audio: false, day: '', privacy: 'Nothing is sent anywhere.', good: ['Notes, questions, cases, stats and links all work'], limits: ['No teaching, lecture sorting, diagrams or going deeper'], fixes: ['Use the AI you already use, or add a free key'] }
};
const aiKey = () => ui.sample ? 'sample' : PROVIDERS[db.ai] ? db.ai : db.ai === 'own' ? 'own' : 'none';
const aiProf = () => AI_PROF[aiKey()] || AI_PROF.none;
function aiProfHTML() {
  const p = aiProf(), row = (ok, t) => `<li class="${ok ? 'y' : 'n'}"><i aria-hidden="true">${ok ? '✓' : '–'}</i>${esc(t)}</li>`, k = aiKey();
  const lec = k === 'none' ? 'Can’t sort lectures' : k === 'own' ? 'Lectures in one shorter pass' : 'Whole lectures, slide by slide';
  return `<details class="dd ddinline aiprof"><summary class="tlink s">What works with ${esc(p.n)}</summary><ul class="aiok">${row(k !== 'none', 'Teaching, questions and going deeper')}${row(k !== 'none', lec)}${row(k !== 'none' && k !== 'own', 'Done for you inside Mess, no copying and pasting')}${row(!!lecWhisper() && !['sample', 'none', 'own'].includes(k), lecWhisper() || ['sample', 'none', 'own'].includes(k) ? 'Lecture recordings' : 'Lecture recordings (add a free Groq key too)')}${row(k !== 'none', 'Lecture captions and transcripts')}</ul>${p.day ? `<p class="s"><b>Limits:</b> ${esc(p.day)}.</p>` : ''}${p.limits.length ? `<p class="s"><b>Watch out for:</b> ${esc(p.limits.join('. '))}.</p>` : ''}${p.fixes.length ? `<p class="s"><b>To get round it:</b> ${esc(p.fixes.join('. '))}.</p>` : ''}<p class="s m">${esc(p.privacy)}${p.day && k !== 'sample' && k !== 'own' ? ' Free limits change, so check their site.' : ''}</p></details>`;
}
