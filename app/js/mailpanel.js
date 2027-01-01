// Mess · mailpanel.js · "Message us": a form that sends, wherever the site has an email link.
// Loaded by the website (index.html, help.html) and the app. Pressing any <a href="mailto:..."> opens a small panel with a
// box for the message, an optional reply address and Send. Send posts to /api/contact (worker/index.js), which emails it.
// What is sent: the message, the reply address if given, and for Report on a statement the topic and claim ID. Nothing else.
// If it can't send (offline, or the form is down), the message is kept and the panel offers the old way: copy the message
// and the address, or open the device's email app. With this script missing the link is still a plain mailto.
// A link whose message starts "Topic: ...\nClaim ID: ..." is a report: those two are shown and sent as they are. Any other
// message the link carries (the ? panel's problem report) starts the box off, for the student to read and change.
(() => {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CSS = `.mailov{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(14,27,51,.32)}
.mailbox{width:min(460px,100%);max-height:calc(100dvh - 32px);overflow:auto;background:var(--surface,#fff);color:var(--text,#0E1B33);border-radius:22px;padding:0 22px 22px;box-shadow:0 18px 50px rgba(14,27,51,.18),0 2px 6px rgba(14,27,51,.06);font:inherit;text-align:left}
.mailbox h2{margin:0 -22px 16px;padding:17px 22px 15px;font-size:19px;line-height:1.25;background-color:color-mix(in srgb,var(--acc,#12264F) 9%,var(--surface,#fff));background-image:radial-gradient(color-mix(in srgb,var(--acc,#12264F) 22%,transparent) 1.1px,transparent 1.3px);background-size:8px 8px}.mailbox h2:focus{outline:none}.mailbox p{margin:0 0 12px;font-size:15px;line-height:1.5}
.mailbox label{display:block;margin:0 0 4px;font-size:14px;font-weight:600}.mailbox label span{font-weight:400;color:var(--muted,#4C586E)}
.mailin{display:block;width:100%;box-sizing:border-box;margin:0 0 12px;padding:10px 12px;border:1px solid var(--line,#DCE3EE);border-radius:12px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:16px}
textarea.mailin{min-height:120px;resize:vertical}
.mailaddr,.mailmsg{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--line,#DCE3EE);border-radius:12px;background:var(--bg,#F7F9FC);font:500 15px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;overflow-wrap:anywhere;user-select:all;-webkit-user-select:all}
.mailmsg{font-size:14px;white-space:pre-wrap;font-weight:400;max-height:140px;overflow:auto}
.mailwith{margin:0 0 12px;padding:8px 12px;border-left:3px solid var(--line,#DCE3EE);font-size:14px;color:var(--muted,#4C586E)}
.mailrow{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.mailbtn{font:inherit;font-size:15px;font-weight:600;min-height:44px;padding:0 16px;border-radius:12px;border:0;background:color-mix(in srgb,var(--acc,#12264F) 9%,var(--surface,#fff));color:var(--acc,#12264F);cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}
.mailbtn.pri{background:var(--acc,#12264F);color:var(--on,#fff)}.mailbtn[aria-disabled="true"]{opacity:.6;cursor:default}
.mailbox p.mailnote{font-size:14px;color:var(--muted,#4C586E)}
.mailbox p.mailsaid{margin:0 0 12px;font-size:15px;font-weight:600}.mailbox p.mailsaid:empty{margin:0}
@media (max-width:759px){.mailov{align-items:flex-end;padding:0}.mailbox{width:100%;max-height:86vh;max-height:86dvh;border-radius:22px 22px 0 0;padding-bottom:calc(22px + env(safe-area-inset-bottom))}}
.mailtrap{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}`;
  const WHERE = '/api/contact', MAXLEN = 4000, EMAIL_OK = /^[^\s@<>"(),;:]+@[^\s@<>"(),;:]+\.[^\s@<>"(),;:]+$/; // the same test as worker/index.js
  let from = null, st = null; // st: what the open panel is showing
  const $ = (id) => document.getElementById(id);
  // Close and Escape: not while it's sending, and with something typed the first press only warns.
  function wantShut() {
    if (!st) return; if (st.busy) { say('Still sending. One moment.'); return; } keep();
    const typed = st.view === 'form' ? (st.message || st.email) : st.view === 'self';
    if (typed && !st.warned) { say("Your message hasn't been sent. Press Close again to close anyway.", true); st.warned = true; return; }
    shut();
  }
  const shut = () => { const o = $('mailov'); if (o) o.remove(); st = null; if (from && from.isConnected) try { from.focus({ preventScroll: true }); } catch (e) { } from = null; };
  const say = (t, warn) => { const s = $('mailsaid'); if (s) s.textContent = t; if (st && !warn) st.warned = false; }; // any other message, or more typing, and Close warns again
  async function copy(text, what, btn) {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
      try { const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); ok = document.execCommand('copy'); t.remove(); } catch (e2) { }
      if (btn && btn.isConnected) try { btn.focus({ preventScroll: true }); } catch (e3) { } // the hidden box took focus; put it back in the panel
    }
    say(ok ? what + ' copied. Paste it into your email.' : "Couldn't copy by itself. Press and hold the " + what.toLowerCase() + ' above, then choose Copy.');
  }
  const withLine = () => st.topic || st.claim ? `<p class="mailwith">Sent with it: ${st.topic ? 'the topic (' + esc(st.topic) + ')' : ''}${st.topic && st.claim ? ' and ' : ''}${st.claim ? 'the claim ID (' + esc(st.claim) + ')' : ''}.</p>` : '';
  // The message as one piece of text, for the copy-it-yourself way.
  const whole = () => [st.message, st.topic ? 'Topic: ' + st.topic : '', st.claim ? 'Claim ID: ' + st.claim : ''].filter(Boolean).join('\n');
  function draw(view, focusId) {
    const box = document.querySelector('#mailov .mailbox'); if (!box) return; st.view = view; st.warned = false;
    const head = `<h2 id="mailhd" tabindex="-1">${view === 'sent' ? 'Sent' : 'Message us'}</h2>`;
    if (view === 'sent') box.innerHTML = `${head}<p>Thank you. Your message is on its way${st.email ? ', and we can reply to ' + esc(st.email) : ''}.</p><p class="mailsaid" id="mailsaid" role="status"></p><div class="mailrow" style="margin:0"><button class="mailbtn pri" type="button" data-mail="shut">Close</button></div>`;
    else if (view === 'self') {
      const href = 'mailto:' + encodeURIComponent(st.addr).replace(/%40/g, '@') + '?subject=' + encodeURIComponent(st.subject || 'Mess') + '&body=' + encodeURIComponent(whole());
      box.innerHTML = `${head}<p class="mailsaid" id="mailsaid" role="status"></p><p>Your message is kept. You can try again, or send it yourself from your own email:</p><span class="mailmsg" id="mailmsg">${esc(whole())}</span><span class="mailaddr" id="mailaddr">${esc(st.addr)}</span><div class="mailrow"><button class="mailbtn pri" type="button" data-mail="again">Try again</button><button class="mailbtn" type="button" data-mail="msg">Copy message</button><button class="mailbtn" type="button" data-mail="addr">Copy address</button><a class="mailbtn" href="${esc(href)}" data-mail="open">Open my email app</a></div><div class="mailrow" style="margin:0"><button class="mailbtn" type="button" data-mail="shut">Close</button></div>`;
    } else box.innerHTML = `${head}<label for="mailtext">Your message</label><textarea class="mailin" id="mailtext" maxlength="${MAXLEN}" placeholder="What's wrong, or what you'd change, and where">${esc(st.message)}</textarea>${withLine()}<label for="mailfrom">Your email <span>(optional, only if you want a reply)</span></label><input class="mailin" id="mailfrom" type="email" autocomplete="email" inputmode="email" maxlength="200" value="${esc(st.email)}" placeholder="you@example.com"><div class="mailtrap" aria-hidden="true"><label for="mailweb">Leave this empty</label><input id="mailweb" name="mess-leave-empty" type="text" tabindex="-1" autocomplete="off"></div><p class="mailnote">This sends your message to us by email. Don't include patient details.</p><p class="mailsaid" id="mailsaid" role="status"></p><div class="mailrow" style="margin:0"><button class="mailbtn pri" type="button" data-mail="send">Send</button><button class="mailbtn" type="button" data-mail="shut">Close</button></div>`;
    const f = $(focusId || 'mailhd'); if (f) try { f.focus({ preventScroll: true }); } catch (e) { }
    if (view === 'self') { const mine = st; setTimeout(() => { if (st === mine && st.view === 'self') say(st.why); }, 60); } // filled in after it's on the page, so a screen reader announces it
  }
  const keep = () => { const t = $('mailtext'), e = $('mailfrom'); if (t) st.message = t.value.trim(); if (e) st.email = e.value.trim(); };
  async function send(btn) {
    if (st.busy) return; keep(); const mine = st, again = st.view !== 'form' || st.tries > 0;
    if (!st.message) { say('Type your message first.'); const t = $('mailtext'); if (t) t.focus(); return; }
    const badEmail = () => { say("That email address doesn't look right. Fix it, or leave it empty."); const e = $('mailfrom'); if (e) { e.setAttribute('aria-invalid', 'true'); e.setAttribute('aria-describedby', 'mailsaid'); e.focus(); } };
    if (st.email && !EMAIL_OK.test(st.email)) { badEmail(); return; }
    const trap = $('mailweb'), body = { message: st.message, ...(st.email ? { email: st.email } : {}), ...(st.topic ? { topic: st.topic } : {}), ...(st.claim ? { claim: st.claim } : {}), ...(trap && trap.value ? { website: trap.value } : {}) };
    st.busy = true; st.tries = (st.tries || 0) + 1; if (btn) { btn.setAttribute('aria-disabled', 'true'); btn.textContent = 'Sending…'; } say('');
    let ok = false, why = '', fixEmail = false;
    // Give up after 15 seconds: a stalled connection must end on the send-it-yourself screen, not hold the form shut.
    const stop = typeof AbortController === 'function' ? new AbortController() : null, timer = setTimeout(() => { if (stop) stop.abort(); }, window.MESS_MAIL_WAIT || 15000); // the test shortens the wait
    try {
      const r = await fetch(WHERE, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), cache: 'no-store', ...(stop ? { signal: stop.signal } : {}) });
      let j = null; try { j = await r.json(); } catch (e) { }
      ok = r.ok && !!j && j.ok === true; fixEmail = !ok && !!j && j.why === 'email';
      if (!ok) why = r.status === 429 ? "That's a lot of messages from here in one hour, so this one wasn't sent." : j && j.why === 'long' ? "That message is too long to send from here, so it wasn't sent." : "The form couldn't send your message just now.";
    } catch (e) { why = e && e.name === 'AbortError' ? "The form took too long to answer, so your message may not have been sent." : navigator.onLine === false ? "You're offline, so your message wasn't sent." : "The form couldn't be reached, so your message wasn't sent."; }
    clearTimeout(timer);
    if (st !== mine) return; // closed, or closed and opened again, while this was on its way
    st.busy = false; if (ok && typeof petDid === 'function') petDid('fix'); // inside Mess only (pets.js)
    if (ok) draw('sent'); else if (fixEmail) { draw('form'); badEmail(); } else { st.why = again ? why + ' Tried ' + st.tries + ' times.' : why; draw('self', 'mailhd'); }
  }
  function open(a) {
    let addr = '', subject = '', body = '';
    try { const raw = a.getAttribute('href').replace(/^mailto:/i, ''), q = raw.indexOf('?'); addr = decodeURIComponent(q < 0 ? raw : raw.slice(0, q)); const ps = new URLSearchParams(q < 0 ? '' : raw.slice(q + 1)); subject = ps.get('subject') || ''; body = ps.get('body') || ''; } catch (e) { return false; }
    if (!addr) return false;
    if (!$('mailcss')) { const s = document.createElement('style'); s.id = 'mailcss'; s.textContent = CSS; document.head.appendChild(s); }
    const rep = /^Topic: ([^\n]*)\nClaim ID: ([^\n]*)\s*$/.exec(body);
    shut(); from = a; st = { addr, subject, topic: rep ? rep[1].trim().slice(0, 120) : '', claim: rep ? rep[2].trim().slice(0, 80) : '', message: rep ? '' : body.slice(0, MAXLEN), email: '', view: 'form', busy: false, why: '', tries: 0, warned: false };
    const o = document.createElement('div'); o.id = 'mailov'; o.className = 'mailov'; o.setAttribute('data-mailpanel', '');
    o.innerHTML = '<div class="mailbox" role="dialog" aria-modal="true" aria-labelledby="mailhd"></div>';
    o.addEventListener('click', (e) => {
      if (e.target === o) { if (st.view === 'sent') shut(); return; } // a slip outside the form shouldn't lose what's typed
      const b = e.target.closest('[data-mail]'); if (!b) return; const k = b.dataset.mail;
      if (k === 'send') send(b); else if (k === 'again') { draw('form'); send($('mailov').querySelector('[data-mail="send"]')); }
      else if (k === 'addr') copy(st.addr, 'Address', b); else if (k === 'msg') copy(whole(), 'Message', b); else if (k === 'shut') wantShut();
      else if (k === 'open') say('Asked your device to open its email app. If nothing opened, it has none set up: copy the message and the address instead.');
    });
    o.addEventListener('input', () => { if (st) st.warned = false; });
    document.body.appendChild(o); draw('form', st.message ? 'mailhd' : 'mailtext');
    return true;
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="mailto:" i]'); if (!a || a.closest('[data-mailpanel]')) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    if (open(a)) e.preventDefault();
  });
  window.addEventListener('keydown', (e) => { // on the window, so it hears Escape before any sheet under it, whichever loaded first
    const o = $('mailov'); if (!o) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); wantShut(); return; }
    if (e.key === 'Tab') { const f = [...o.querySelectorAll('textarea, input:not([tabindex="-1"]), button, a[href]')], first = f[0], last = f[f.length - 1], inside = f.includes(document.activeElement);
      if (!inside || (e.shiftKey && document.activeElement === first)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  }, true);
})();
