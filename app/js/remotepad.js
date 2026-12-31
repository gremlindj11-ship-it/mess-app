// Mess · remotepad.js · The phone's half of the remote (remote.html, opened by the QR code on the laptop: js/remote.js). It draws the buttons the laptop
// asks for and says which one was pressed. It knows nothing about the cards. A press is sent again until the laptop answers with new buttons, and it
// carries the number of the buttons it was for, so the laptop drops one that comes late. Everything that arrives is checked and shown as plain text.
(function () {
  var $ = function (i) { return document.getElementById(i); }, code = location.hash.slice(1), ws = null, pad = null, tries = 0, busy = null, rest = 0, dead = false, lock = null;
  var KEYS = /^(flip|[1-4]|undo|more|shut|start)$/, say = function (t) { if ($('rps').textContent !== t) $('rps').textContent = t; };
  function off(t) { $('rp').classList.add('off'); say(t); stop(); }
  function stop() { if (busy) clearInterval(busy.i); busy = null; }
  function btn(b) { var e = document.createElement('button'); e.type = 'button'; e.dataset.k = b[0]; e.textContent = b[1]; return e; }
  var good = function (b) { return Array.isArray(b) && KEYS.test(b[0]) && typeof b[1] === 'string' && b[1].length < 40; };
  function draw(m) {
    if (typeof m.at !== 'number') return; var fresh = !pad || pad.at !== m.at || $('rp').classList.contains('off'); pad = m; stop(); if (!fresh) return; $('rp').classList.remove('off'); say(typeof m.say === 'string' ? m.say.slice(0, 80) : '');
    ['--surface', '--text', '--tint2', '--acc', '--onacc'].forEach(function (k, i) { var c = Array.isArray(m.look) && m.look[i]; if (typeof c === 'string' && /^(#[0-9a-f]{3,8}|(rgb|hsl)a?\([\d.,%\s/]+\))$/i.test(c)) document.documentElement.style.setProperty(k, c); });
    var l = (good(m.main) ? [m.main] : (Array.isArray(m.pad) ? m.pad : []).filter(good).slice(0, 6)), box = $('rpb'); box.className = l.length < 2 ? 'one' : ''; box.textContent = ''; l.forEach(function (b) { box.appendChild(btn(b)); }); $('rpu').hidden = !m.undo; $('rpu').dataset.k = 'undo'; rest = performance.now() + 260; // a double tap doesn't spill onto the next buttons
  }
  function press(k, el) {
    if (!pad || busy || performance.now() < rest || !ws || ws.readyState !== 1) return; var at = pad.at, n = 0; el.classList.add('hit'); setTimeout(function () { el.classList.remove('hit'); }, 140); if (navigator.vibrate) try { navigator.vibrate(12); } catch (e) { }
    var go = function () { if (++n > 5) { stop(); say('That one didn’t get through. Try again.'); return; } ws && ws.readyState === 1 && ws.send(JSON.stringify({ t: 'k', k: k, at: at })); }; busy = { i: setInterval(go, 700) }; go(); wake();
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('button[data-k]'); if (b) press(b.dataset.k, b); });
  function wake() { if (lock || !navigator.wakeLock) return; lock = 1; navigator.wakeLock.request('screen').then(function (l) { lock = l; l.addEventListener('release', function () { lock = null; }); }, function () { lock = null; }); }
  function open() {
    if (dead || ws && ws.readyState < 2) return; var w; try { w = ws = new WebSocket(location.origin.replace(/^http/, 'ws') + '/api/remote?as=phone&c=' + code); } catch (e) { return off('This browser can’t link up. Try Chrome or Safari.'); }
    w.onmessage = function (e) { if (w !== ws || e.data === 'o') return; var m = null; try { m = JSON.parse(e.data); } catch (x) { } if (!m || typeof m !== 'object') return; tries = 0; if (m.t === 'pad') draw(m); else if (m.t === 'in') say('Linked.'); else if (m.t === 'wait' || m.t === 'out') { pad = null; off('Waiting for your laptop. Keep the cards open there.'); } };
    w.onclose = function (e) { if (w !== ws) return; ws = null; if (e.code === 4000) { dead = true; return off('Let go after half an hour. Scan the code again to carry on.'); } if (e.code === 4001) { dead = true; return off('Another phone took over.'); } off(++tries > 8 ? 'Can’t reach your laptop. Scan the code again.' : 'Lost the laptop. Reconnecting by itself…'); if (tries <= 8) setTimeout(open, Math.min(15000, 400 * Math.pow(2, tries))); };
  }
  setInterval(function () { if (ws && ws.readyState === 1 && document.visibilityState === 'visible') ws.send('p'); }, 45000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { tries = 0; open(); wake(); } }); addEventListener('hashchange', function () { location.reload(); });
  if (!/^[\w-]{22}$/.test(code)) off('Open your flashcards on a laptop, press the phone symbol, and scan the code it shows.'); else open();
})();
