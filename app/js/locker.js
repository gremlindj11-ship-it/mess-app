// Mess · locker.js · The optional locker: your work follows you to another device (Sofia, 19 Dec 2026; server: worker/locker.js).
// - Off for everyone until the server says it is open: Me asks /api/locker/status once, and shows nothing if it isn't.
// - Your work is locked on this device before it leaves (AES-GCM, a random key). The server never gets the key, so nobody
//   at Mess can read it. A passkey (face, finger or PIN) opens the locker and, where the phone allows it (WebAuthn "prf"),
//   unwraps the key too. The locker code does both, for a device that can't, and for a lost phone.
// - Cases stay on this device unless the student ticks them in. AI keys, imported Anki decks and the sample never go.
// - Two devices changed at once: Mess asks which to keep, and the other copy stays on this device for 7 days.
// Kept here: localStorage 'mess-locker' { acc, v, sum, cases } and the key in IndexedDB. Neither is in a backup.
const LK = { open: null, step: '', busy: false, say: '', keys: [], code: '', both: null, saved: 0, raw: null, wait: 0, hook: false };
const LK_LS = 'mess-locker', LK_CASE = ['cases', 'folders', 'logFolder', 'logGoals'], LK_HOLD = [...LK_CASE, 'reports', 'lastBackup', 'backupLater', 'installLater', 'builtin', 'odOn', 'odOk'], LK_MAX = 1_450_000;
// Things Mess notes by itself when it is opened. They travel, but on their own they don't count as new work, or two devices would seem to disagree every day.
const LK_SMALL = ['visitDays', 'lastDay', 'dayUsed', 'firstWork', 'resume', 'opens', 'dayView', 'homeLater', 'topicView', 'learnView', 'introSeen', 'yoUse', 'adapt', 'extrasSeen', 'toured', 'tips', 'rdKKVoice'];
const lkCan = () => /^https?:$/.test(location.protocol) && !SAMPLE && !inClaude() && !!window.PublicKeyCredential && !!(window.crypto && crypto.subtle) && typeof CompressionStream !== 'undefined';
const lkGet = () => { try { const o = JSON.parse(localStorage.getItem(LK_LS) || 'null'); return o && typeof o.acc === 'string' ? o : null; } catch (e) { return null; } };
const lkSet = (o) => { try { if (o) localStorage.setItem(LK_LS, JSON.stringify(o)); else localStorage.removeItem(LK_LS); } catch (e) { } };
const lk64 = (b) => { const u = new Uint8Array(b); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const lkUn = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const lkRand = (n) => crypto.getRandomValues(new Uint8Array(n)), lkTxt = (s) => new TextEncoder().encode(s);
const lkErr = (why) => Object.assign(new Error('locker'), { lk: why });
async function lkPost(op, body = {}) {
  let r, j; const c = new AbortController(), t = setTimeout(() => c.abort(), Number(window.MESS_LOCKER_WAIT) || 20000);
  try { r = await fetch('/api/locker/' + op, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: c.signal }); j = await r.json(); } catch (e) { throw lkErr(r && r.status === 404 ? 'off' : 'net'); } finally { clearTimeout(t); }
  if (!j || !j.ok) throw lkErr((j && j.why) || 'fail'); return j;
}
// ---- locking and unlocking
const lkKdb = async (mode, fn) => { const d = await idb(); try { return await new Promise((ok, no) => { const q = fn(d.transaction('kv', mode).objectStore('kv')); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }); } finally { d.close(); } };
const lkKeyGet = () => lkKdb('readonly', s => s.get('locker')), lkKeyPut = (k) => lkKdb('readwrite', s => s.put(k, 'locker')), lkKeyDrop = () => lkKdb('readwrite', s => s.delete('locker'));
const lkAes = (raw) => crypto.subtle.importKey('raw', raw, 'AES-GCM', true, ['encrypt', 'decrypt']);
async function lkFrom(secret, what, bits) { const k = await crypto.subtle.importKey('raw', secret, 'HKDF', false, ['deriveBits']); return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: lkTxt('mess-locker-v1'), info: lkTxt(what) }, k, bits)); }
async function lkShut(key, bytes, about) { const iv = lkRand(12), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: lkTxt(about) }, key, bytes)), out = new Uint8Array(12 + c.length); out.set(iv); out.set(c, 12); return lk64(out); }
async function lkOpenIt(key, s, about) { const u = lkUn(s); return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.subarray(0, 12), additionalData: lkTxt(about) }, key, u.subarray(12))); }
const lkWrap = async (secret, K) => lkShut(await lkAes(await lkFrom(secret, 'wrap', 256)), await crypto.subtle.exportKey('raw', K), 'key');
const lkUnwrap = async (secret, w) => lkAes(await lkOpenIt(await lkAes(await lkFrom(secret, 'wrap', 256)), w, 'key'));
const lkPipe = async (bytes, via) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(via)).arrayBuffer());
// The locker code: 25 letters and numbers with none that look alike (125 random bits), in fives.
const LK_ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const lkNewCode = () => [...lkRand(25)].map(x => LK_ABC[x & 31]).join('').match(/.{5}/g).join('-');
const lkReadCode = (s) => { const t = String(s).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/0/g, 'O').replace(/1/g, 'I'); return t.length === 25 && [...t].every(c => LK_ABC.includes(c)) ? t : ''; };
async function lkCodeParts(code) { const s = lkTxt(lkReadCode(code)); return { s, id: lk64(await lkFrom(s, 'code-id', 256)), proof: lk64(await lkFrom(s, 'code-proof', 256)) }; }
// ---- what goes in, and putting it back
// BEFORE THIS OPENS (LOCKER is "off", and nobody has one): drawings live in this browser's own store (notedraw.js) and are not in here yet, so another
// device would get a note without its picture. They have to travel like the backup file's `sketches`, and lkTake has to put them in before the notes. tests/locker.test.js stops it opening until then.
const lkPack = () => { const o = {}, me = lkGet(), hold = me && me.cases ? LK_HOLD.slice(LK_CASE.length) : LK_HOLD; Object.keys(db).sort().forEach(k => { if (!hold.includes(k)) o[k] = k === 'cards' && Array.isArray(db.cards) ? db.cards.filter(c => !(c && (c.ak || c.from && hold.includes('cases')))) : db[k]; }); /* imported Anki cards stay on their device too: their words and pictures are far too big (ankicards.js) */ /* a card made from a ward note stays wherever its note does (looks.js) */ return JSON.stringify(o); };
const lkSum = async (t) => { const o = JSON.parse(t); LK_SMALL.forEach(k => { delete o[k]; }); return lk64(await crypto.subtle.digest('SHA-256', lkTxt(JSON.stringify(o)))).slice(0, 22); };
async function lkBlob(K, text, acc) { const b = await lkShut(K, await lkPipe(lkTxt(text), new CompressionStream('gzip')), 'work|' + acc); if (b.length * .75 > LK_MAX) throw lkErr('full'); return b; }
async function lkUnblob(K, s, acc) { const o = JSON.parse(new TextDecoder().decode(await lkPipe(await lkOpenIt(K, s, 'work|' + acc), new DecompressionStream('gzip')))); if (!o || typeof o !== 'object' || Array.isArray(o)) throw lkErr('fail'); return o; }
function lkTake(o) {
  try { localStorage.setItem(KEY + '.before', JSON.stringify({ d: new Date().toISOString(), db })); } catch (e) { }
  const mine = {}; LK_HOLD.forEach(k => { if (k in db && !(LK_CASE.includes(k) && k in o)) mine[k] = db[k]; });
  // The first time cases arrive on a device that kept its own apart, both sets are kept.
  const me = lkGet(), join = 'cases' in o && !(me && me.cases), had = join ? db.cases || [] : [], hadF = join ? db.folders || [] : [];
  const kept = (db.cards || []).filter(c => c && (c.from || c.ak)); db = Object.assign(cleanBackup(o), mine); { const ids = new Set((db.cards || []).map(c => c.id)), more = kept.filter(c => !ids.has(c.id) && (c.ak || !('cases' in o) || join)); if (more.length) db.cards = [...(db.cards || []), ...more]; } if (join) { const ids = new Set(db.cases.map(c => c.id)); had.forEach(c => { if (c && !ids.has(c.id)) db.cases.push(c); }); db.folders = [...new Set([...db.folders, ...hadF])]; }
  ui.oc = null; syncMyTopics(db.myTopics); save(); theme(); return had.length > 0; // true: this device added something, so the locker needs it too
}
// ---- passkeys
const LK_SALT = () => lkTxt('mess locker key 1'), lkPrf = (c) => { const r = c.getClientExtensionResults(); return r && r.prf && r.prf.results && r.prf.results.first ? new Uint8Array(r.prf.results.first) : null; };
const lkName = () => { const u = navigator.userAgent; return /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) ? 'iPad' : /Android/.test(u) ? 'Android phone' : /Mac/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows computer' : 'This device'; };
const lkCall = () => 'Mess locker, ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); // what the phone shows when it offers it
async function lkMakeKey(acc, chal, not = []) {
  const c = await navigator.credentials.create({ publicKey: { rp: { id: location.hostname, name: 'Mess' }, user: { id: lkUn(acc), name: lkCall(), displayName: lkCall() }, challenge: lkUn(chal), pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], timeout: 120000, attestation: 'none', excludeCredentials: not.map(id => ({ type: 'public-key', id: lkUn(id) })), authenticatorSelection: { residentKey: 'required', requireResidentKey: true, userVerification: 'required' }, extensions: { prf: { eval: { first: LK_SALT() } } } } });
  if (!c) throw lkErr('stopped'); const r = c.response, pub = r.getPublicKey && r.getPublicKey(); if (!pub) throw lkErr('key');
  return { key: { id: lk64(c.rawId), client: lk64(r.clientDataJSON), auth: lk64(r.getAuthenticatorData()), pub: lk64(pub), alg: r.getPublicKeyAlgorithm() }, prf: lkPrf(c) };
}
async function lkUseKey(chal) {
  const c = await navigator.credentials.get({ publicKey: { rpId: location.hostname, challenge: lkUn(chal), timeout: 120000, userVerification: 'required', extensions: { prf: { eval: { first: LK_SALT() } } } } });
  if (!c || !c.response.userHandle) throw lkErr('stopped'); const r = c.response;
  return { acc: lk64(r.userHandle), key: { id: lk64(c.rawId), client: lk64(r.clientDataJSON), auth: lk64(r.authenticatorData), sig: lk64(r.signature) }, prf: lkPrf(c) };
}
// Where the browser can (signalUnknownCredential), tell the phone a passkey no longer opens anything, so it stops offering it.
const lkForget = (id) => { try { if (PublicKeyCredential.signalUnknownCredential) PublicKeyCredential.signalUnknownCredential({ rpId: location.hostname, credentialId: id }).catch(() => { }); } catch (e) { } };
// ---- keeping two devices in step
let lkLine = Promise.resolve(); const lkQueue = (fn) => (lkLine = lkLine.then(fn, fn)); // one at a time
const lkSync = (o) => lkQueue(() => lkSyncNow(o));
async function lkSyncNow({ quiet = true } = {}) {
  const me = lkGet(); if (!me || LK.both || SAMPLE) return;
  try {
    const K = await lkKeyGet(); if (!K) throw lkErr('code'); const st = await lkPost('status'); if (!st.in || st.acc !== me.acc) throw lkErr('shut'); LK.keys = st.keys; LK.saved = st.saved;
    const text = lkPack(), sum = await lkSum(text), changed = sum !== me.sum, hollow = !db.setupDone || !!db.tips && dayOne(); // hollow: this device lost its save and started fresh, which must never go over a full locker
    if (st.v !== me.v || (changed && hollow)) {
      const got = await lkPost('load'), theirs = await lkUnblob(K, got.blob, me.acc);
      if (changed) { LK.both = { theirs, v: got.v, saved: got.saved }; LK.step = 'both'; lkPaint(); return; }
      if (lkPack() !== text) return void lkSoon(1000); /* typed while it was loading: look again */ await lkTook(theirs, { ...me, v: got.v }); if (!lkBusyPage()) render(); LK.say = ''; return;
    }
    if (changed) { const r = await lkPost('save', { base: me.v, blob: await lkBlob(K, text, me.acc) }); lkSet({ ...lkGet(), v: r.v, sum }); LK.saved = r.saved; }
    LK.say = '';
  } catch (e) {
    const w = e.lk || 'fail'; LK.say = w === 'behind' ? '' : lkSays(w); if (w === 'behind') return void lkSoon(500);
  }
  if (!quiet) lkRow();
}
const lkBusyPage = () => { const a = document.activeElement; return !!(a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)); };
function lkSoon(ms) { clearTimeout(LK.wait); LK.wait = setTimeout(() => lkSync(), ms); }
function lkWatch() {
  if (LK.hook || !lkGet()) return; LK.hook = true; let raw = localStorage.getItem(KEY);
  setInterval(() => { if (!lkGet() || document.hidden) return; const now = localStorage.getItem(KEY); if (now !== raw) { raw = now; lkSoon(4000); } }, 15000);
  document.addEventListener('visibilitychange', () => { if (lkGet()) lkSync(); }); lkSoon(1500);
}
const lkSays = (w) => ({ net: 'No connection just now. Your work is safe on this device, and Mess tries again later.', off: 'Lockers are closed just now. Your work is safe on this device.', shut: 'Your locker is locked on this device. Open it again to keep in step.', code: 'This device needs your locker code once.', full: 'Your work is too big for the locker. It is still safe on this device. Download a backup to be sure.', human: 'Mess couldn’t check that you’re a person. Try again.', you: 'Too many new lockers from here today. Try again tomorrow.', site: 'No more new lockers today. Try again tomorrow.', key: 'That passkey didn’t open a locker. Try your locker code.', badcode: 'That code didn’t open a locker. Check each group of five.', stopped: 'Stopped. Nothing was changed.', many: 'That’s the most passkeys a locker can have. Remove one first.' }[w] || 'That didn’t work. Nothing was lost. Try again.');
const lkWhy = (e) => e && (e.name === 'NotAllowedError' || e.name === 'AbortError') ? 'stopped' : e && e.name === 'InvalidStateError' ? 'has' : (e && (e.lk || e.builtin)) || 'fail';
// ---- the row in You, and the sheet
const lkWhen = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 2 ? 'just now' : m < 60 ? m + ' minutes ago' : m < 1440 ? Math.round(m / 60) + ' hours ago' : new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); };
function lockerRow() {
  if (!lkCan()) return ''; const me = lkGet(); if (LK.open === null) { LK.open = false; lkPost('status').then(s => { LK.open = true; LK.keys = s.keys || []; LK.saved = s.saved || 0; if (me && !s.in) LK.say = lkSays('shut'); lkRow(); }).catch(() => { }); }
  return `<div id="lkrow">${lkRowHTML()}</div>`;
}
function lkRowHTML() {
  const me = lkGet(); if (!LK.open && !me) return '';
  return `<div style="margin-bottom:18px"><h2>Your locker</h2>${me ? `<p class="s m" role="status">${LK.say ? esc(LK.say) : LK.saved ? 'In step. Last saved ' + esc(lkWhen(LK.saved)) + '.' : 'Checking…'}</p><div class="row"><button class="btn" data-a="lkopen" data-v="${LK.say === lkSays('shut') || LK.say === lkSays('code') ? 'in' : 'mine'}">${LK.say === lkSays('shut') || LK.say === lkSays('code') ? 'Open my locker' : 'Look after it'}</button></div>` : `<p class="s m">Want your work on your other devices too? Everything works without one.</p><div class="row"><button class="btn pri" data-a="lkopen" data-v="new">Get a locker</button><button class="btn" data-a="lkopen" data-v="in">I have one</button></div>`}</div>`;
}
function lkRow() { const el = document.getElementById('lkrow'); if (el) el.innerHTML = lkRowHTML(); }
function lkSheet() {
  const b = (a, l, v = '', c = 'btn') => `<button class="${c}" data-a="${a}" data-v="${esc(v)}" ${LK.busy ? 'disabled' : ''}>${l}</button>`, say = `<p class="lksay" role="status">${LK.busy ? 'One moment…' : esc(LK.note || '')}</p>`, foot = (h) => `${say}<div class="row stepfoot">${h}</div>`;
  if (LK.step === 'new') return ['Get a locker', `<p>Your notes, cards, scores and progress follow you to any device. You open it with your face, finger or screen PIN. No password, no email, no name.</p><ul class="lklist"><li>It’s locked before it leaves this device. Mess can’t read it.</li><li>Your cases stay on this device unless you choose to add them.</li><li>AI keys and imported Anki decks stay here too.</li></ul><p class="s m"><a class="tlink" href="../help.html#locker" target="_blank" rel="noopener">What’s kept, and where</a></p>${foot(b('lkmake', 'Make my locker', '', 'btn pri') + b('lkshut', 'Not now'))}`];
  if (LK.step === 'code') return ['Save your locker code', `<p>If you lose this device, this code is the only other way in. Nobody can send you a new one.</p><p class="lkcode" id="lkcode">${esc(LK.code)}</p><div class="row">${b('lkcopy', 'Copy')}${b('lkfile', 'Save as a file')}</div><label class="lktick"><input type="checkbox" id="lkkept" data-lkkept> I’ve saved it somewhere that isn’t this device</label>${foot(`<button class="btn pri" data-a="lkkept" ${LK.kept ? '' : 'disabled'}>Done</button>`)}`];
  if (LK.step === 'in') return ['Open my locker', `<p>Use the passkey you made on your other device. Your phone or computer may offer it by itself.</p>${lkGet() ? '' : '<p class="s m">What’s in the locker replaces what’s on this device. You can undo that for 7 days.</p>'}<div class="row">${b('lkpass', 'Use my passkey', '', 'btn pri')}</div><h3>Or type your locker code</h3><div class="row"><input class="f grow" id="lkin" aria-label="Locker code" placeholder="ABCDE-FGHJK-…" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" data-enter="lkcodein">${b('lkcodein', 'Open')}</div>${foot(b('lkshut', 'Not now'))}`];
  if (LK.step === 'need') return ['One more step', `<p>Your passkey worked. This device can’t unlock the work with it, so type your locker code once.</p><div class="row"><input class="f grow" id="lkin" aria-label="Locker code" placeholder="ABCDE-FGHJK-…" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" data-enter="lkcodein">${b('lkcodein', 'Open', '', 'btn pri')}</div>${foot(b('lkshut', 'Not now'))}`];
  if (LK.step === 'both' && LK.both) return ['Which one do you want?', `<p>This device and your locker both have new work since they last matched. Pick one. The other is kept on this device for 7 days, under Backup in You.</p><div class="lkpick">${b('lkkeep', `<b>What’s on this device</b><small>${lkCount(db)}</small>`, 'here', 'choice')}${b('lkkeep', `<b>What’s in the locker</b><small>${lkCount(LK.both.theirs)}. Saved ${esc(lkWhen(LK.both.saved))}</small>`, 'there', 'choice')}</div>${say}`];
  const me = lkGet() || {};
  return ['Your locker', `<label class="lktick"><input type="checkbox" data-lkcases ${me.cases ? 'checked' : ''}> Put my cases in too</label><p class="s m">Locked like the rest. Never write anything that identifies a patient.</p><h3>Passkeys that open it</h3><ul class="lkkeys">${LK.keys.map(k => `<li><span>${esc(k.name || 'Passkey')}<small class="m"> added ${esc(new Date(k.made).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }))}</small></span>${b('lkdrop', LK.ask === k.id ? 'Remove it?' : 'Remove', k.id, 'btn sm')}</li>`).join('') || '<li class="m">None. Your code still opens it.</li>'}</ul><div class="row">${b('lkadd', 'Add this device')}${b('lkrecode', LK.ask === 'recode' ? 'Yes, replace my code' : 'New locker code')}</div><h3>Leave</h3><div class="row">${b('lkout', 'Lock it on this device')}${b('lkerase', LK.ask === 'erase' ? 'Yes, empty it for good' : 'Delete my locker')}</div><p class="s m">Either way, your work stays on this device.</p>${foot(b('lkshut', 'Done', '', 'btn pri'))}`];
}
const lkCount = (d) => { const n = (x) => Array.isArray(x) ? x.length : 0, p = (k, w) => k + ' ' + w + (k === 1 ? '' : 's'); return [p(n(d.history), 'question') + ' answered', p(n(d.cards), 'card'), p(Object.keys(d.storyRead || {}).length, 'story').replace('storys', 'stories') + ' read'].join(', '); };
function lkPaint() {
  let m = document.getElementById('lkbox'); if (!LK.step) { if (m) { m.remove(); const f = document.querySelector('#lkrow button'); if (f) f.focus({ preventScroll: true }); } return; }
  const fresh = !m || m.dataset.step !== LK.step; if (!m) { m = document.createElement('div'); m.id = 'lkbox'; m.className = 'overlay'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'lkhd'); document.body.appendChild(m); }
  const [h, body] = lkSheet(), typed = $('#lkin') && !fresh ? $('#lkin').value : ''; m.dataset.step = LK.step; m.innerHTML = `<div class="mbox ibox lkbox"><div class="ihead"><h2 id="lkhd" tabindex="-1">${h}</h2></div>${body}</div>`;
  if (typed && $('#lkin')) $('#lkin').value = typed; if (fresh) { const t = m.querySelector('#lkhd'); t.focus({ preventScroll: true }); }
}
async function lkDo(fn) { if (LK.busy) return; LK.busy = true; LK.note = ''; lkPaint(); try { await fn(); } catch (e) { const w = lkWhy(e); LK.note = w === 'has' ? 'This device already has a passkey for your locker.' : lkSays(w); } LK.busy = false; lkPaint(); lkRow(); }
async function lkTook(o, me) { const more = lkTake(o); lkSet({ ...me, cases: 'cases' in o, sum: '' }); const sum = await lkSum(lkPack()); lkSet({ ...lkGet(), sum: more ? '' : sum }); if (more) lkSoon(1500); }
async function lkSettle(acc, K, wrapPrf, keyId) { // the locker is open and the key is here: bring the work in
  const got = await lkPost('load'), theirs = await lkUnblob(K, got.blob, acc), had = lkGet(); await lkKeyPut(K); LK.say = '';
  if (wrapPrf) await lkPost('wrap', { id: keyId, wrap: await lkWrap(wrapPrf, K) }).catch(() => { });
  if (had && had.acc === acc) { LK.step = ''; lkSoon(0); lkWatch(); return; } // the same locker, opened again: the usual check decides
  await lkTook(theirs, { acc, v: got.v }); LK.step = ''; LK.saved = got.saved; const s = await lkPost('status').catch(() => null); if (s && s.keys) LK.keys = s.keys; render(); toast('Your work is here.'); lkWatch();
}
Object.assign(act, {
  lkopen: (v) => { LK.step = v; LK.note = ''; LK.ask = ''; LK.prf = null; lkPaint(); },
  lkshut: () => { if (LK.busy || LK.step === 'code' || LK.step === 'both') return; LK.step = ''; lkPaint(); },
  lkmake: () => lkDo(async () => {
    const t = await builtinToken(), n = await lkPost('new', { token: t, device: builtinDevice() }), k = await lkMakeKey(n.acc, n.challenge), K = await lkAes(lkRand(32)), code = lkNewCode(), c = await lkCodeParts(code), text = lkPack();
    const r = await lkPost('make', { ticket: n.ticket, key: k.key, wrap: k.prf ? await lkWrap(k.prf, K) : '', name: lkName(), code: { id: c.id, proof: c.proof, wrap: await lkWrap(c.s, K) }, blob: await lkBlob(K, text, n.acc) });
    await lkKeyPut(K); lkSet({ acc: r.acc, v: r.v, sum: await lkSum(text), cases: false }); LK.saved = Date.now(); LK.say = ''; LK.keys = [{ id: k.key.id, name: lkName(), made: Date.now(), opens: !!k.prf }]; LK.code = code; LK.kept = false; LK.step = 'code'; lkWatch();
  }),
  lkcopy: () => { navigator.clipboard.writeText(LK.code).then(() => toast('Copied. Paste it somewhere safe.')).catch(() => toast('Copy didn’t work. Write it down or save the file.')); },
  lkfile: () => saveFile('mess-locker-code.txt', 'Your Mess locker code\n\n' + LK.code + '\n\nIt opens your locker if you lose your passkey: Mess, Me, Your locker, I have one.\nAnyone with this code can open your locker, so keep it somewhere private.\n'),
  lkkept: () => { if (!LK.kept) return; LK.code = ''; LK.step = ''; lkPaint(); lkRow(); toast('Your locker is ready.'); },
  lkpass: () => lkDo(async () => {
    const a = await lkPost('ask'), p = await lkUseKey(a.challenge); let r, K = null; try { r = await lkPost('open', { ticket: a.ticket, acc: p.acc, key: p.key }); } catch (e) { if (e.lk === 'key') lkForget(p.key.id); throw e; }
    if (p.prf && r.wrap) try { K = await lkUnwrap(p.prf, r.wrap); } catch (e) { } if (!K && lkGet() && lkGet().acc === r.acc) K = await lkKeyGet();
    if (!K) { LK.prf = p.prf ? { prf: p.prf, id: p.key.id } : null; LK.step = 'need'; return; } await lkSettle(r.acc, K, !r.wrap && p.prf, p.key.id);
  }),
  lkcodein: () => { const v = val('lkin'); lkDo(async () => { if (!lkReadCode(v)) throw lkErr('badcode'); const c = await lkCodeParts(v); let r; try { r = await lkPost('code', { id: c.id, proof: c.proof }); } catch (e) { throw e.lk === 'code' ? lkErr('badcode') : e; } await lkSettle(r.acc, await lkUnwrap(c.s, r.wrap), LK.prf && LK.prf.prf, LK.prf && LK.prf.id); }); },
  lkkeep: (v) => lkDo(() => lkQueue(async () => {
    const o = LK.both, me = lkGet(); if (!o || !me) return; if (v === 'there') await lkTook(o.theirs, { ...me, v: o.v });
    else { const K = await lkKeyGet(), text = lkPack(), r = await lkPost('save', { base: o.v, blob: await lkBlob(K, text, me.acc) }); try { localStorage.setItem(KEY + '.before', JSON.stringify({ d: new Date().toISOString(), db: { ...db, ...o.theirs } })); } catch (e) { } lkSet({ ...me, v: r.v, sum: await lkSum(text) }); LK.saved = r.saved; }
    LK.both = null; LK.step = ''; render();
  })),
  lkadd: () => lkDo(async () => { const K = await lkKeyGet(), a = await lkPost('addask'), k = await lkMakeKey(lkGet().acc, a.challenge, a.ids), r = await lkPost('add', { ticket: a.ticket, key: k.key, wrap: k.prf ? await lkWrap(k.prf, K) : '', name: lkName() }); LK.keys = r.keys; LK.note = 'Added.'; }),
  lkdrop: (id) => { if (LK.ask !== id) { LK.ask = id; lkPaint(); return; } LK.ask = ''; lkDo(async () => { LK.keys = (await lkPost('drop', { id })).keys; lkForget(id); LK.note = 'Removed. Other devices are locked too, until they open it again.'; }); },
  lkrecode: () => { if (LK.ask !== 'recode') { LK.ask = 'recode'; LK.note = 'Your old code will stop working.'; lkPaint(); return; } LK.ask = ''; lkDo(async () => { const K = await lkKeyGet(), code = lkNewCode(), c = await lkCodeParts(code); await lkPost('recode', { code: { id: c.id, proof: c.proof, wrap: await lkWrap(c.s, K) } }); LK.code = code; LK.kept = false; LK.step = 'code'; }); },
  lkout: () => lkDo(async () => { await lkSync(); await lkPost('out'); await lkKeyDrop(); lkSet(null); LK.keys = []; LK.say = ''; LK.step = ''; toast('Locked. Your work is still on this device.'); }),
  lkerase: () => { if (LK.ask !== 'erase') { LK.ask = 'erase'; LK.note = 'This empties the locker for every device. It can’t be undone.'; lkPaint(); return; } LK.ask = ''; lkDo(async () => { await lkPost('erase'); LK.keys.forEach(k => lkForget(k.id)); await lkKeyDrop(); lkSet(null); LK.keys = []; LK.say = ''; LK.step = ''; toast('Your locker is gone. Your work is still on this device. You can delete the passkey in your phone’s settings.'); }); }
});
document.addEventListener('change', (e) => { const d = e.target && e.target.dataset; if (!d) return; if ('lkkept' in d) { LK.kept = e.target.checked; const b = document.querySelector('#lkbox [data-a="lkkept"]'); if (b) b.disabled = !LK.kept; } if ('lkcases' in d) { const me = lkGet(); if (me) { lkSet({ ...me, cases: e.target.checked, sum: '' }); lkSync({ quiet: false }); } } });
document.addEventListener('keydown', (e) => { const m = document.getElementById('lkbox'); if (!m) return; if (e.key === 'Escape') { e.stopPropagation(); act.lkshut(); } else if (e.key === 'Tab') { const f = [...m.querySelectorAll('button:not([disabled]),input,a[href]')]; if (!f.length) return; const i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } }, true);
if (lkGet() && lkCan()) lkWatch(); // this file comes in after the page has loaded (boot.js)
if (ui.page === 'Profile') render();
