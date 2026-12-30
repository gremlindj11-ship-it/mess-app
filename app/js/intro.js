// Mess · intro.js · First open: the one-screen intro, and the way in to the rest of it (opening.js).
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, diagrams.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).

// ---------- the first screen
// What Mess is in one line and one way in (Sofia, 29 Dec 2026, picked this line and this opening on a card). The being-built line sits above it.
function intro() {
  return `<main class="introone"><div class="d" style="font-size:20px;letter-spacing:0">Mess</div><h1>All your med school stuff.<br><span class="hl">One place.</span></h1><p class="introlede">Add one thing and it turns up everywhere you’ll need it. Free, no account, and your work stays on this device.</p><div class="introgo"><button class="btn pri big" data-a="startsetup">Come in</button><button class="tlink" data-a="skipintro">Go straight in</button></div><p class="s m introfoot">For studying, not for looking after patients. Check anything clinical against current guidance.</p></main>`;
}
// ---------- the bus, the door and the notice board: js/opening.js, fetched while the first screen is read, so nobody else downloads it
let OP_LOAD = null;
function opLoad() {
  if (OP_LOAD) return OP_LOAD; const l = document.createElement('link'), css = new Promise((ok, no) => { l.onload = ok; l.onerror = no; }); l.rel = 'stylesheet'; l.href = 'js/opening.css'; document.head.append(l);
  const extra = (src, on) => loadScript(src, on).catch(() => {}); // the bus and the room are the fun of it: without them the plain buttons and the board still work
  return OP_LOAD = Promise.all([css, loadScript('js/opening.js', () => typeof opBegin === 'function'), extra('js/messintro.js', () => typeof MC_ROOM === 'function'), window.MESS_NO_BUSPICK ? 0 : extra('js/buspick.js', () => typeof busPick === 'function')]).catch((e) => { OP_LOAD = null; l.remove(); throw e; });
}
const setup = () => typeof opDraw === 'function' ? opDraw() : intro();
addEventListener('load', () => { if (!db.setupDone) opLoad().catch(() => {}); });
Object.assign(act, {
  startsetup: () => opLoad().then(() => opBegin(), () => { toast('That could not load. Check your connection, or go straight in.'); }),
  skipintro: () => { const first = !db.setupDone || ui.page === 'setup'; db.setupDone = true; save(); go('Today'); scrollTo(0, 0); if (first && petOn()) { if (typeof petWake === 'function') petWake(); toast(`Lost? Tap ${petName()} any time.`); } },
  seeintro: () => { ui.page = 'intro'; render(); scrollTo(0, 0); }
});
