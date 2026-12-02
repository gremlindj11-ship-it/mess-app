// Mess · mailpanel.js · Email links that work with no mail app. Loaded by the website (index.html, help.html) and the app.
// A bare mailto link does nothing on a device with no email app set up. So pressing one opens a small panel instead: the
// address in full, "Copy address" first, "Open my email app" second. If the link carries a subject or a message (Report
// on a statement does), the panel shows that too, with its own Copy. With this script missing the link still works as a
// plain mailto. Any <a href="mailto:..."> on the page gets this; nothing else needs to change.
(() => {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CSS = `.mailov{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(14,27,51,.45)}
.mailbox{width:min(440px,100%);max-height:calc(100dvh - 32px);overflow:auto;background:var(--surface,#fff);color:var(--text,#0E1B33);border:1px solid var(--line,#DCE3EE);border-radius:8px;padding:20px;font:inherit;text-align:left}
.mailbox h2{margin:0 0 4px;font-size:20px;line-height:1.3}.mailbox h2:focus{outline:none}.mailbox p{margin:0 0 12px;font-size:14.5px;line-height:1.5}
.mailaddr,.mailmsg{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--line,#DCE3EE);border-radius:6px;background:var(--bg,#F7F9FC);font:500 16px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;overflow-wrap:anywhere;user-select:all;-webkit-user-select:all}
.mailmsg{font-size:13.5px;white-space:pre-wrap;font-weight:400}
.mailrow{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.mailbtn{font:inherit;font-size:15px;font-weight:600;min-height:44px;padding:0 16px;border-radius:8px;border:1px solid var(--line,#DCE3EE);background:var(--surface,#fff);color:var(--text,#0E1B33);cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}
.mailbtn.pri{background:var(--acc,#12264F);border-color:var(--acc,#12264F);color:var(--on,#fff)}
.mailbox p.mailsaid{margin:0 0 12px;font-size:14px;color:var(--muted,#4C586E)}.mailbox p.mailsaid:empty{margin:0}`;
  let from = null;
  const shut = () => { const o = document.getElementById('mailov'); if (o) o.remove(); if (from && from.isConnected) try { from.focus({ preventScroll: true }); } catch (e) { } from = null; };
  async function copy(text, what, btn) {
    const said = document.getElementById('mailsaid'); let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
      try { const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); ok = document.execCommand('copy'); t.remove(); } catch (e2) { }
      if (btn && btn.isConnected) try { btn.focus({ preventScroll: true }); } catch (e3) { } // the hidden box took focus; put it back in the panel
    }
    if (said) said.textContent = ok ? what + ' copied. Paste it into your email.' : "Couldn't copy by itself. Press and hold the " + what.toLowerCase() + ' above, then choose Copy.';
  }
  function open(a) {
    let addr = '', subject = '', body = '';
    try { const raw = a.getAttribute('href').replace(/^mailto:/i, ''), q = raw.indexOf('?'); addr = decodeURIComponent(q < 0 ? raw : raw.slice(0, q)); const ps = new URLSearchParams(q < 0 ? '' : raw.slice(q + 1)); subject = ps.get('subject') || ''; body = ps.get('body') || ''; } catch (e) { return false; }
    if (!addr) return false;
    if (!document.getElementById('mailcss')) { const s = document.createElement('style'); s.id = 'mailcss'; s.textContent = CSS; document.head.appendChild(s); }
    const msg = [subject ? 'Subject: ' + subject : '', body].filter(Boolean).join('\n\n');
    shut(); from = a;
    const o = document.createElement('div'); o.id = 'mailov'; o.className = 'mailov'; o.setAttribute('data-mailpanel', '');
    o.innerHTML = `<div class="mailbox" role="dialog" aria-modal="true" aria-labelledby="mailhd"><h2 id="mailhd" tabindex="-1">Email Mess</h2><p>Copy the address into your own email, or open your email app if this device has one.</p><span class="mailaddr" id="mailaddr">${esc(addr)}</span><div class="mailrow"><button class="mailbtn pri" type="button" data-mail="addr">Copy address</button><a class="mailbtn" href="${esc(a.getAttribute('href'))}" data-mail="open">Open my email app</a></div>${body ? `<p>What to put in it:</p><span class="mailmsg" id="mailmsg">${esc(msg)}</span><div class="mailrow"><button class="mailbtn" type="button" data-mail="msg">Copy message</button></div>` : subject ? `<p>Subject line: <b>${esc(subject)}</b></p>` : ''}<p class="mailsaid" id="mailsaid" role="status"></p><div class="mailrow" style="margin:0"><button class="mailbtn" type="button" data-mail="shut">Close</button></div></div>`;
    o.addEventListener('click', (e) => {
      if (e.target === o) { shut(); return; }
      const b = e.target.closest('[data-mail]'); if (!b) return; const k = b.dataset.mail;
      if (k === 'addr') copy(addr, 'Address', b); else if (k === 'msg') copy(msg, 'Message', b); else if (k === 'shut') shut();
      else if (k === 'open') { const said = document.getElementById('mailsaid'); if (said) said.textContent = 'Asked your device to open its email app. If nothing opened, it has none set up: copy the address instead.'; }
    });
    document.body.appendChild(o); o.querySelector('#mailhd').focus({ preventScroll: true });
    return true;
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="mailto:" i]'); if (!a || a.closest('[data-mailpanel]')) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    if (open(a)) e.preventDefault();
  });
  document.addEventListener('keydown', (e) => {
    const o = document.getElementById('mailov'); if (!o) return;
    if (e.key === 'Escape') { e.stopPropagation(); shut(); return; }
    if (e.key === 'Tab') { const f = [...o.querySelectorAll('button, a[href]')], first = f[0], last = f[f.length - 1], inside = f.includes(document.activeElement);
      if (!inside || (e.shiftKey && document.activeElement === first)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  }, true);
})();
