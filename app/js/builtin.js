// Mess · builtin.js · Mess's built-in AI for students with no key of their own (Sofia, 9 Dec 2026; server: worker/ask.js).
// - Used only by Ask (the topic answer card and the chat), and only when no key is connected: a student's own key always wins.
// - Before the first answer the student ticks "I'm 18 or over" once (kept on this device, db.builtin). "Not now" leaves
//   the question as a prompt for their own AI, as before; it can be turned on later in Me › AI.
// - A person, not a script: Cloudflare Turnstile makes a token the first time each day; the server then hands back a pass.
// - A few answers a day each. When they run out, or the server can't answer, the question is offered as a prompt for the
//   student's own AI, with "Use my own key". No guilt, no countdown.
// - What leaves the device: the question, and on a topic Mess's points for it. Never a name, never the notes. A random
//   device id (localStorage, not in a backup) so the daily count works.
// Test hooks: route /api/ask and the Turnstile script; MESS_TURNSTILE_WAIT (ms).
const BUILTIN_SITE = '0x4AAAAAAGnpez0zfcl8NCrq'; // Turnstile's public site key; the secret half is a Worker secret, never here
const BUILTIN_Q = 1500, BUILTIN_USER = 14000, BUILTIN_NAME = "Mess's free AI";
// Sofia, 23 Dec 2026: Mess doesn't name the company behind its free AI on answers or in the app. Help's privacy section does,
// because students have a right to know where a question goes. Answers saved before then carry the name, so it is dropped here.
const aiShown = (s) => String(s || '').replace(/^(Mess's free AI) \(.*\)$/, '$1');
const builtinCan = () => !aiReady() && /^https?:$/.test(location.protocol) && !(typeof SAMPLE !== 'undefined' && SAMPLE) && !(db.builtin && db.builtin.ok === false);
const builtinOk = () => builtinCan() && !!(db.builtin && db.builtin.ok === true);
const builtinLs = (k, v) => { try { if (v === undefined) return localStorage.getItem(k) || ''; localStorage.setItem(k, v); } catch (e) { } return v || ''; };
function builtinDevice() { let d = builtinLs('mess-ask-device'); if (!/^[A-Za-z0-9_-]{16,64}$/.test(d)) { const a = new Uint8Array(18); crypto.getRandomValues(a); d = [...a].map(x => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'[x & 63]).join(''); builtinLs('mess-ask-device', d); } return d; }
let builtinTs = null;
const builtinErr = (why) => { const e = new Error('builtin'); e.builtin = why; return e; };
// One Turnstile token. The widget shows itself only if Cloudflare wants the student to tick a box.
function builtinToken() {
  builtinTs = builtinTs || new Promise((res, rej) => { if (window.turnstile) return res(); const s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true; const fail = () => { clearTimeout(t0); builtinTs = null; s.remove(); rej(builtinErr('human')); }, t0 = setTimeout(fail, Number(window.MESS_TURNSTILE_WAIT) || 45000); /* a script that never arrives must not leave the chat waiting for ever */ s.onload = () => { clearTimeout(t0); res(); }; s.onerror = fail; document.head.appendChild(s); });
  return builtinTs.then(() => new Promise((res, rej) => {
    if (!window.turnstile) return rej(builtinErr('human'));
    const host = document.createElement('div'); host.id = 'tsbox'; host.setAttribute('aria-label', 'A quick check that you are a person'); host.innerHTML = '<p class="tscap">Tick the box to show you are a person. Then Mess answers.</p><div class="tsw"></div>'; document.body.appendChild(host); const slot = host.querySelector('.tsw'); let id = null, t = 0;
    const end = (fn, v) => { clearTimeout(t); try { if (id !== null) window.turnstile.remove(id); } catch (e) { } host.remove(); fn(v); };
    t = setTimeout(() => end(rej, builtinErr('human')), Number(window.MESS_TURNSTILE_WAIT) || 45000);
    /* Cloudflare wants a tap: bring the box to the middle of the screen, above the chat, say what it is, and give the student two minutes (Sofia, 15 Dec 2026: it sat unseen and timed out) */ const need = () => { host.classList.add('need'); host.setAttribute('role', 'dialog'); clearTimeout(t); t = setTimeout(() => end(rej, builtinErr('human')), Number(window.MESS_TURNSTILE_WAIT) || 120000); };
    try { id = window.turnstile.render(slot, { sitekey: BUILTIN_SITE, appearance: 'interaction-only', 'before-interactive-callback': need, callback: (tok) => end(res, tok), 'error-callback': () => { end(rej, builtinErr('human')); return true; } }); } catch (e) { end(rej, builtinErr('human')); }
  }));
}
// kind: 'topic' (answers in Mess's step JSON) or 'chat' (a short plain answer). Returns { text, by }.
async function builtinAsk(kind, q, user) {
  // Everything that leaves is cleaned the same way as for the student's own AI (boot.js): the question AND the rest of
  // the message, which on a follow-up holds earlier turns of the chat. An identifier typed three questions ago must not go.
  const clean = (t) => { t = aiOut(String(t), false); return typeof guideText === 'function' ? guideText(t) : t; };
  q = clean(q).trim(); user = clean(user); if (!user.includes(q)) user += '\n\nQuestion: ' + q;
  if (q.length > BUILTIN_Q || user.length > BUILTIN_USER) throw builtinErr('long');
  const post = (extra) => fetch('/api/ask', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ kind, q, user, year: askYear(), device: builtinDevice() }, extra)), ...inTime(60) });
  let res = null, j = null; const read = async () => { try { j = await res.json(); } catch (e) { j = {}; } if (j && j.pass) builtinLs('mess-ask-pass', j.pass); };
  try {
    const pass = builtinLs('mess-ask-pass'); if (pass) { res = await post({ pass }); await read(); }
    if (!res || (res.status === 403 && j.why === 'human')) { const token = await builtinToken(); res = await post({ token }); await read(); }
  } catch (e) { if (e && e.builtin) throw e; throw builtinErr('fail'); }
  if (res.ok && j && j.ok && typeof j.text === 'string' && j.text.trim()) return { text: j.text };
  throw builtinErr((j && j.why) || 'fail');
}
// What the chat says when Mess's own AI has no answer. Always followed by the question as a prompt for the student's own AI.
const builtinMiss = (e) => (e.builtin === 'you' ? "That's today's free answers. There are more tomorrow." : e.builtin === 'site' ? "Mess's free answers are used up for today, for everyone. There are more tomorrow." : e.builtin === 'long' ? "That's too long for Mess's own AI." : e.builtin === 'human' ? "Mess couldn't check that you're a person, so it can't answer this itself just now." : "Mess's own AI didn't answer just now.") + ' Your question is ready for your own AI:';
// The one-time question before the first built-in answer.
const BUILTIN_GATE = "Mess can answer this itself: free, no key, a few answers a day. Your question goes to an outside AI service, which may be in the US, to write the answer. It isn't used to train AI and isn't linked to you. Don't type patient details.";
const builtinGateMsg = (q, topic) => ({ me: false, plain: false, gate: true, text: BUILTIN_GATE, q, topic: topic || null });
// After yes or no the question goes back to where it came from: a topic ask (a starter, a typed question, with the story
// step it was about) is a topic ask again, not a new search of the glossary.
const builtinResume = (m) => { if (m.then && act[m.then]) { ui.askOpen = false; render(); return act[m.then](); } /* asked from a button outside the chat (Why was I wrong?): go back and do that */ return builtinResumeAsk(m); };
const builtinResumeAsk = (m) => m.topic && typeof askTopic === 'function' && askTopicNow() ? askTopic(m.q, m.topic) : ask(m.q);
function builtinGateHTML(m, i) {
  return `<div class="msg them bgate"><span class="who">Mess</span>${esc(m.text)} <a class="tlink s" href="../help.html#leaves" target="_blank" rel="noopener">What is sent, and who to</a><label class="s b18"><input type="checkbox" id="b18_${i}"> I'm 18 or over</label><div class="row" style="gap:8px;margin-top:8px"><button class="btn sm pri" data-a="builtinyes" data-v="${i}">Answer it</button><button class="btn sm" data-a="builtinno" data-v="${i}">Not now</button></div></div>`;
}
// The student typed their answer to the 18+ question instead of ticking. "I am 18", "yes I'm over 18", "21": yes.
// An age under 18 gets a plain line and no AI. Anything else is a new question, handled as usual.
function builtinTyped(text, i) {
  const l = String(text).toLowerCase().trim(); if (l.length > 40) return false;
  const n = (l.match(/\b(\d{1,3})\b/) || [])[1], says = /^(yes|yep|yeah|ya|i am|i'?m|im|am|over|adult|\d)/.test(l);
  if (n !== undefined && +n < 18 && says) { ui.askLog.push({ me: true, text }, { me: false, text: "Mess's own AI is for people aged 18 or over, so it stays off. Everything else in Mess works the same." }); render(); return true; }
  if ((n !== undefined && +n >= 18 && +n < 120 && says) || /^(yes|yep|yeah)?[ ,]*(i am|i'?m|im)? ?(an adult|over ?18|18 ?\+|18 or over|eighteen)/.test(l)) { act.builtinyes(i, true); return true; }
  return false;
}
// A question asked away from a topic: a short plain answer, labelled.
async function builtinChat(text) {
  if (ui.askBusy) { toast('Still answering the last one.'); return; }
  const q = aiOut(text, false);
  if (!builtinOk()) { ui.askLog.push({ me: true, text }, builtinGateMsg(text)); render(); return; }
  ui.askLog.push({ me: true, text }, { me: false, text: '...' }); ui.askBusy = true; render(); const pend = ui.askLog[ui.askLog.length - 1];
  try { const r = await builtinAsk('chat', q, 'Question: ' + q); pend.text = r.text.trim(); pend.built = BUILTIN_NAME; }
  catch (e) { pend.text = builtinMiss(e); pend.prompt = buildPrompt(text, { page: true }); pend.pid = 'op' + Date.now(); pend.go = [{ to: 'Profile/ai', label: 'Use my own key' }]; }
  ui.askBusy = false; render();
}
// Me › AI: one row to turn it off or on.
function builtinRow() {
  if (aiReady() || (typeof SAMPLE !== 'undefined' && SAMPLE)) return ''; const off = !!(db.builtin && db.builtin.ok === false);
  return `<div class="ainow builtinrow" style="margin-top:10px"><div><b>${BUILTIN_NAME}</b><span class="s m">${off ? 'Off. Ask writes your question as a prompt for your own AI.' : 'On for Ask: a few answers a day, no key. Questions go to an outside AI service, which may be in the US. Not used for training, not linked to you.'}</span></div><button class="btn sm" data-a="builtinset" aria-pressed="${!off}">${off ? 'Turn on' : 'Turn off'}</button></div>`;
}
Object.assign(act, {
  builtinyes: (v, typed) => { const i = +v, m = ui.askLog[i], box = document.getElementById('b18_' + i); if (!m || !m.gate) return; if (typed !== true && (!box || !box.checked)) { toast("Tick the box first: Mess's own AI is for people aged 18 or over."); if (box) box.focus(); return; } db.builtin = { ok: true, at: new Date().toISOString() }; save(); ui.askLog.splice(Math.max(0, i - 1), i > 0 && ui.askLog[i - 1].me ? 2 : 1); builtinResume(m); },
  builtinno: (v) => { const i = +v, m = ui.askLog[i]; if (!m || !m.gate) return; db.builtin = { ok: false }; save(); ui.askLog.splice(Math.max(0, i - 1), i > 0 && ui.askLog[i - 1].me ? 2 : 1); builtinResume(m); },
  builtinset: () => { const off = !!(db.builtin && db.builtin.ok === false); if (off) delete db.builtin; else db.builtin = { ok: false }; save(); render(); toast(off ? "On. The first time you ask, Mess checks you're 18 or over." : "Off. Ask writes your question as a prompt for your own AI."); }
});
