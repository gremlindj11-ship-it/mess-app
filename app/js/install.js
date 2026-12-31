// install.js: installing Mess (teardown: Claude project doc open-and-install.md, Sofia's decisions 30 Nov).
// - "Install" in the side rail, and in the Toolbox on a phone, whenever this browser can install and Mess isn't installed.
// - From the second day Mess is opened, one quiet card on Today; "Not now" hides it for 30 days.
// - Chrome, Edge and Android get the browser's own install; iPhone and iPad get the steps (Safari has no install button for sites).
// - Nothing pops up by itself, and nothing about installing leaves the device.

// What installing looks like here: 'prompt' (the browser offered it), 'ios' (show the steps), or '' (installed, inside Claude, or this browser hasn't offered it).
function installWay() {
  if (inClaude() || installedApp()) return '';
  if (ui.installEvt) return 'prompt';
  return isIOS() ? 'ios' : '';
}
// Chrome, Firefox and Edge on an iPhone, and apps' built-in browsers (Instagram, Gmail…), add to the Home Screen differently or not at all: send them to Safari first.
const iosNotSafari = () => /CriOS|FxiOS|EdgiOS|OPiOS|FBAN|FBAV|Instagram|GSA\/|Line\/|Snapchat|LinkedInApp/.test(navigator.userAgent);
const INSTALL_WHY = 'Opens like an app, with its own icon, and works offline.';
// The local date (not UTC), so "a day" means the student's day.
const localDay = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

// Days Mess has been opened on, so the Today card waits for a second day. Someone who set Mess up before this counts as returning.
// Saved only once Mess is set up, so a first look leaves nothing behind. An old "Later" on the iPhone Home Screen nudge carries over.
(function countDay() {
  if (SAMPLE) return; const d = localDay(); if (db.lastDay === d) return;
  if (typeof db.visitDays !== 'number') db.visitDays = db.setupDone ? 1 : 0;
  db.visitDays++; db.lastDay = d;
  if (db.homeLater && !db.installLater) db.installLater = db.homeLater;
  if (db.setupDone) save();
})();

function installCard() {
  if (SAMPLE || ui.todayEdit || !db.setupDone) return ''; const w = installWay(); if (!w) return '';
  if ((db.visitDays || 0) < 2 || daysSince(db.installLater) < 30) return '';
  if (phHome()) return phNudge(w === 'ios' ? '<b>Install Mess.</b> It keeps your work safe.' : '<b>Install Mess.</b> It opens like an app.', 'install', 'Install', 'installlater');
  const why = w === 'ios' ? `Opens like an app, works offline, and your ${iosDevice()} keeps your work (Safari can clear it after a week away).` : INSTALL_WHY;
  return `<div class="nudge" role="note"><span><b>Install Mess.</b> ${why}</span><button class="btn sm" data-a="install">Install</button><button class="tlink s" data-a="installlater">Not now</button></div>`;
}

// The menu item (rail on a computer, More on a phone).
const installRail = () => installWay() ? `<button class="railtool railinst" data-a="install" title="${esc(INSTALL_WHY)}">${pIcon('download')}<span>Install</span></button>` : '';
const installMore = () => installWay() ? `<button role="menuitem" data-a="install">${pIcon('download')}<span>Install Mess</span></button>` : '';

// Profile's Install section: what can be done here, honestly.
function profileInstall() {
  if (inClaude()) return '';
  const w = installWay(), box = (t) => `<div style="margin-bottom:18px"><h2>Install</h2>${t}</div>`;
  if (installedApp()) return box('<p class="s m">Mess is installed on this device.</p>');
  if (w === 'prompt') return box(`<p class="s m">${INSTALL_WHY}</p><button class="btn pri" data-a="install">Install Mess</button>`);
  if (w === 'ios') return box(`<p class="s m">${INSTALL_WHY} Safari can clear saved work if you don't open Mess for a week; added to your Home Screen, your ${iosDevice()} keeps it.</p><button class="btn pri" data-a="install">Show me how</button>`);
  return box('<p class="s m">If your browser can install apps, you\'ll find it in its menu (often Install app, Add to Home Screen or Add to Dock). Some browsers can\'t.</p>');
}

// iPhone and iPad: the steps, in a small sheet. Safari's compact layout (iOS 26) hides Share behind ⋯ next to the address bar.
function instPaint() {
  let m = document.getElementById('instbox');
  if (!ui.instOpen) { if (m) m.remove(); return; }
  if (!m) { m = document.createElement('div'); m.id = 'instbox'; m.className = 'overlay'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'insth'); document.body.appendChild(m); m.addEventListener('click', (e) => { if (e.target === m) act.instshut(); }); }
  const dev = iosDevice(), pad = dev === 'iPad';
  const share = pad ? 'In Safari, tap <b>Share</b> in the toolbar at the top (on iPadOS 26 it may be under <b>⋯</b> next to the address bar).' : 'In Safari, tap <b>Share</b>. On newer iPhones it\'s under <b>⋯</b> next to the address bar; on older ones it\'s at the bottom of the screen.';
  const steps = [...(iosNotSafari() ? ['Open Mess in <b>Safari</b> first: copy this page\'s address and paste it into Safari. Other browsers and in-app browsers may not add it properly.'] : []), share, 'Tap <b>Add to Home Screen</b>. You may need to scroll down to find it.', 'Leave <b>Open as Web App</b> on if you see it, then tap <b>Add</b>.'];
  m.innerHTML = `<div class="mbox instbox"><div class="ihead"><h2 id="insth">Add Mess to your Home Screen</h2></div><p class="s m" style="margin:0 0 12px">It opens like an app and works offline. ${iosNotSafari() ? 'Your work here stays in this browser: before you switch, use Download a backup (Me), then Restore a backup in the new app.' : 'Your work should come with it; if it doesn\'t, use Download a backup in Safari (Me), then Restore a backup in the new app.'}</p><ol class="inststeps">${steps.map(t => `<li>${t}</li>`).join('')}</ol><p class="s m" style="margin:10px 0 14px">Then open Mess from its new icon.</p><button class="btn pri" data-a="instshut">Done</button></div>`;
  // Focus goes to the title (read out first, and in view on a short screen); Tab goes to Done.
  const h = m.querySelector('#insth'), box = m.querySelector('.instbox'); if (box) box.scrollTop = 0; if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}

Object.assign(act, {
  install: async () => {
    const w = installWay();
    // The browser's own dialog. Its event works once, so it's cleared first; saying no counts as Not now.
    if (w === 'prompt') { const e = ui.installEvt; ui.installEvt = null; let r = null; try { e.prompt(); r = await e.userChoice; } catch (err) { } if (r && r.outcome === 'accepted') toast('Installing Mess'); else db.installLater = localDay(); save(); render(); return; }
    if (w === 'ios') { ui.instFrom = document.activeElement; ui.instOpen = true; instPaint(); }
  },
  instshut: () => { ui.instOpen = false; instPaint(); const f = ui.instFrom; ui.instFrom = null; const to = f && f.isConnected && f.dataset && f.dataset.a === 'install' ? f : [...document.querySelectorAll('[data-a="install"], [data-a="bmore"]')].find(x => x.offsetParent !== null) || document.querySelector('#app h1'); if (to) { if (to.tagName === 'H1') to.tabIndex = -1; to.focus(); } },
  installlater: () => { db.installLater = localDay(); save(); render(); }
});
document.addEventListener('keydown', (e) => { if (!ui.instOpen) return; if (e.key === 'Escape') { e.stopPropagation(); act.instshut(); } else if (e.key === 'Tab') { e.preventDefault(); const b = document.querySelector('#instbox [data-a="instshut"]'); if (b) b.focus(); } }, true); // Done is the sheet's only control
// Installed while open (Chrome, Edge, Android): the menu item and card go.
addEventListener('appinstalled', () => { ui.installEvt = null; render(); });
