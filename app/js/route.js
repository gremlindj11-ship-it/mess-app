// Mess · route.js · Each screen gets its own web address (e.g. /app/topic-copd), so the back button works,
// links can be shared, and visit counts (Cloudflare Web Analytics) show which pages and topics are used.
// Loaded in this order by index.html: store.js, safety.js, intake.js, links.js, ai.js, flow.js, tools.js, intro.js, today.js, practice.js, stats.js, topics.js, story.js, curricula.js, route.js, placement.js, profile.js, import.js, packs.js, apps.js, boot.js.
// All files share one global scope (plain scripts, no build step).
//
// Privacy: only Mess's own page, topic and curriculum names ever appear in an address. A student's own
// topics show as "topic-yours" and cases as "placement", so nothing a student writes reaches the address bar.
// Addresses stay at the same folder level as index.html, so every relative file path keeps working.

const slug = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ROUTE_PAGES = { Today: 'today', Practice: 'practice', Gaps: 'stats', Topics: 'topics', Placement: 'placement', Profile: 'profile', Note: 'note', Look: 'look-ups', Points: 'key-points', Games: 'games' };
const PRAC_MODES = ['OSCE', 'Questions', 'Exam', 'Flashcards', 'On call', 'Bedside', 'Pharmacy']; // every way to practise has an address: add a new one here
const routeOn = () => !window.claude && /^https?:$/.test(location.protocol) && history.pushState;
const routeDir = () => location.pathname.replace(/[^/]*$/, '');
function routeNow() {
  if (ui.page === 'intro' || ui.page === 'setup') return 'welcome';
  if (ui.page === 'Topics') {
    if (ui.topic && TOPICS.has(ui.topic)) { const t = TOPICS.get(ui.topic); return t.mine ? 'topic-yours' : 'topic-' + slug(t.name); }
    if (ui.ptopic && PRACTICE.has(ui.ptopic)) return 'inpractice-' + slug(ui.ptopic);
    if (ui.tsym) return 'symptom-' + slug(ui.tsym);
    if (ui.citem) return 'map-' + slug(ui.citem.split('\u0001')[1]);
    return 'topics';
  }
  if (ui.page === 'Practice') return ui.prHome && isPhone() ? 'practice' : 'practice-' + slug(ui.mode || 'OSCE');
  return ROUTE_PAGES[ui.page] || 'today';
}
// Read an address back into Mess's state. Unknown addresses just open Today.
function routeRead(seg) {
  const s = slug(seg); if (!s || s === 'index-html' || !(db.setupDone || ui.guest)) return false;
  ui.tsym = null;
  const page = Object.keys(ROUTE_PAGES).find(k => ROUTE_PAGES[k] === s) || { home: 'Today', me: 'Profile', you: 'Profile', study: 'Topics', learn: 'Topics', practise: 'Practice', links: 'Today', more: 'Today', toolbox: 'Today' }[s]; // the tabs' names, now and before
  if (page) { if (page === 'Today' && /^(links|more|toolbox)$/.test(s)) setTimeout(() => act.toolbox(s === 'links' ? 'links' : 'home'), 0); ui.page = page; ui.prHome = true; ui.ways = false; ui.topic = null; ui.ptopic = null; ui.citem = null; ui.shfAt = null; return true; }
  if (s.startsWith('practice-')) { const w = s.slice(9), m = PRAC_MODES.find(x => slug(x) === (w === 'golden-hour' || w === 'prescribing' ? 'pharmacy' : w) && (x !== 'Bedside' || bsOn())); /* no cases up: its address opens Practise, not another way */ ui.page = 'Practice'; ui.prHome = !m; ui.ways = false; if (m) wayUse(m); return true; }
  if (s.startsWith('topic-')) { const t = [...TOPICS.values()].find(x => !x.mine && slug(x.name) === s.slice(6)); ui.page = 'Topics'; ui.topic = t ? t.name : null; ui.ptopic = null; ui.citem = null; return true; }
  if (s.startsWith('symptom-')) { ui.page = 'Topics'; ui.topic = null; ui.ptopic = null; ui.citem = null; ui.tsym = s.slice(8); return true; }
  if (s.startsWith('subject-')) { ui.page = 'Topics'; ui.topic = null; ui.ptopic = null; ui.citem = null; ui.tq = ''; ui.tview = 'c'; ui.shfAt = ui.lpArea = s.slice(8); return true; } // one subject on Learn (shelf.js)
  if (s.startsWith('inpractice-')) { const p = [...PRACTICE.values()].find(x => slug(x.name) === s.slice(11)); ui.page = 'Topics'; ui.topic = null; ui.citem = null; ui.ptopic = p ? p.name : null; return true; }
  if (s.startsWith('map-') && typeof curNow === 'function') { const cur = curNow(); ui.page = 'Topics'; ui.topic = null; ui.ptopic = null; if (cur) { const it = curItems(cur).find(x => slug(x.label) === s.slice(4)); ui.citem = it ? it.area + '\u0001' + it.label : null; } return true; }
  return false;
}
// Back closes what is open on top (a sheet, the buddy's chat on a phone) and stays on the page. While something is open there is one extra
// step in the history, at the same address; Back uses that step up, closing it any other way takes the step away, and a page opened from it
// takes its place. It closes as Escape does, so what refuses Escape (words pasted into an import, an exam out of time) stays open on Back too.
const SHEET = {
  on: () => !!(history.state && history.state.sheet), going: false, t: 0, y: 0,
  top: () => [...document.querySelectorAll('[aria-modal="true"]')].filter(e => !e.closest('[hidden],[inert]') && e.getClientRects().length).pop() || (ui.askOpen && isPhone() && document.getElementById('app')) || null,
  check: () => {
    if (SHEET.going || document.querySelector('.ecgv')) return; // that one keeps its own step
    clearTimeout(SHEET.t); if (SHEET.top()) { if (!SHEET.on()) try { history.pushState({ mess: 1, sheet: 1 }, ''); } catch (e) { } return; }
    if (SHEET.on()) SHEET.t = setTimeout(() => { if (SHEET.on() && !SHEET.top()) { SHEET.going = true; SHEET.y = scrollY; history.back(); setTimeout(() => { SHEET.going = false; }, 500); } }, 60); // one sheet may be about to open another
  },
  back: (e) => {
    if (SHEET.going) { SHEET.going = false; e.stopImmediatePropagation(); const y = SHEET.y, put = () => { if (Math.abs(scrollY - y) > 1) scrollTo({ top: y, behavior: 'instant' }); }; put(); requestAnimationFrame(put); SHEET.check(); return; } // the browser puts back where the page was when the sheet opened, and it may have moved since
    const m = !SHEET.on() && !document.querySelector('.ecgv') && SHEET.top(); if (!m) return;
    e.stopImmediatePropagation(); (m.contains(document.activeElement) ? document.activeElement : m).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    if (SHEET.top() === m && m.id !== 'app' && !m.closest('#lecbox,.exsheet')) { const x = m.querySelector('[aria-label^="Close"]'); if (x) x.click(); }
    setTimeout(SHEET.check, 0);
  }
};
let ROUTE_LAST = null;
// The browser tab says which page this is. A student's own topic stays "Your topic", like its address.
const TITLES = { Practice: 'Practise', Gaps: 'How it’s going', Topics: 'Learn', Placement: 'Placement', Profile: 'You', Games: 'Games', Note: 'Quick note', Look: 'To look up', Points: 'Key points' };
function titleNow() {
  const t = ui.page === 'Topics' && ui.topic && TOPICS.get(ui.topic), n = t ? (t.mine ? 'Your topic' : t.name) : ui.page === 'Topics' && ui.ptopic && PRACTICE.has(ui.ptopic) ? ui.ptopic : TITLES[ui.page];
  return n ? n + ' · Mess' : 'Mess';
}
// Share a story: a phone's own share sheet, or the link copied on a computer. Only Mess's own stories, and only the page's address goes:
// nothing of the student's. The website draws the preview (worker/preview.js).
const shareUrl = () => 'https://messmed.co.uk/app/' + routeNow();
const shareBtn = () => `<button class="ib rdignore sharebtn" data-a="share" aria-label="Share this story" title="Share"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M8 7.5 12 3.5l4 4M5 12v7h14v-7"/></svg></button>`;
Object.assign(act, {
  share: async () => {
    const url = shareUrl(), title = pageAt(); if (!title) return;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } // they closed it; anything else falls back to the link
    toast(await copyText(url) ? 'Link copied. Paste it to a friend.' : 'Couldn’t copy. The link is ' + url);
  }
});
function routeSync() { const says = titleNow(); if (document.title !== says) document.title = says; if (!routeOn() || ui.run) return; /* cards on their own keep the address they were opened from (cardrun.js) */ const want = routeDir() + routeNow(); if (location.pathname === want || ROUTE_LAST === want) return; ROUTE_LAST = want; try { history[SHEET.on() ? 'replaceState' : 'pushState']({ mess: 1 }, '', want); } catch (e) { } }
if (routeOn()) {
  // A private Review link (review.js): what follows the # never leaves this browser, and it comes off the address before anything else sees it.
  { const m = /^#review(?:=([\w-]{16,80})|(-desk))$/.exec(location.hash); if (m) { if (m[1]) try { localStorage.setItem('mess-review', m[1]); } catch (e) { } window.MESS_REVIEW = m[1] ? 'link' : 'desk'; try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) { } } ui.rvAt = location.pathname; }
  const seg = location.pathname.split('/').pop();
  // A shared link (like /app/topic-copd) opens that screen even on a first visit, instead of the welcome page.
  // Nothing is saved as "set up": opening Mess itself later still shows the welcome and setup.
  if (seg && seg !== 'index.html' && !/\.[a-z0-9]+$/i.test(seg)) { if (!db.setupDone && /^(topic|map|inpractice|symptom)-/.test(slug(seg))) ui.guest = true; if (!routeRead(seg)) ui.guest = false; }
  addEventListener('popstate', SHEET.back, true); new MutationObserver(SHEET.check).observe(document.body, { childList: true, subtree: true });
  addEventListener('popstate', () => { ROUTE_LAST = location.pathname; routeRead(location.pathname.split('/').pop()); ui.from = null; ui.todayEdit = false; if (ui.page !== 'Placement') ui.prFor = null; ui.askOpen = false; ui.tbx = null; render(); });
}
