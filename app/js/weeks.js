// Mess · weeks.js · A copy of the student's work kept by itself once a week, and a warning before the browser's space runs out.
// The last three weekly copies sit in IndexedDB ('mess' / 'kv' / 'weeks'), on this device only, apart from the main save, so a
// damaged save or a mistake can be undone by someone who never pressed Download a backup (code-health 20, 21 Dec 2026).
// Going back uses the same path as restoring a file: checked by cleanBackup, and Undo the restore puts back what was there.
// "Delete everything on this device" empties the whole store, these included. Sample data is never copied.
const WEEK = 7 * 864e5, WEEKS_KEPT = 3, FULL_AT = 3.5e6; // Safari stops a site at about 5 million characters
let WEEKS = [];
const hasWork = (d) => ['history', 'cards', 'cases', 'myQs', 'scores', 'tasks', 'missed'].some(k => Array.isArray(d[k]) && d[k].length) || (!!d.myNotes && Object.keys(d.myNotes).length > 0) || (!!d.ownNotes && Object.keys(d.ownNotes).length > 0);
async function weeksPut(list) { const d = await idb(); return new Promise((ok, no) => { const t = d.transaction('kv', 'readwrite'); t.objectStore('kv').put(list, 'weeks'); t.oncomplete = () => { d.close(); ok(); }; t.onerror = t.onabort = () => { d.close(); no(t.error); }; }); }
async function weeksGet() { const d = await idb(); return new Promise((ok, no) => { const q = d.transaction('kv').objectStore('kv').get('weeks'); q.onsuccess = () => { d.close(); ok((Array.isArray(q.result) ? q.result : []).filter(w => w && typeof w.at === 'number' && typeof w.db === 'string')); }; q.onerror = () => { d.close(); no(q.error); }; }); }
async function weeksKeep(now) {
  if (SAMPLE) return; const at = now || Date.now();
  try { WEEKS = await weeksGet(); const last = WEEKS[WEEKS.length - 1]; if (hasWork(db) && (!last || at - last.at >= WEEK || at < last.at)) { WEEKS = [...WEEKS, { at, db: JSON.stringify(db) }].slice(-WEEKS_KEPT); await weeksPut(WEEKS); } } catch (e) { /* private windows and full disks: Mess works as before, with no weekly copy */ }
  const rows = document.getElementById('weekrows'); if (rows) rows.innerHTML = weeksRow(); // Me may be open and in use: fill in its list, never redraw the page
}
const weekSays = (w) => { let n = 0, c = 0; try { const o = JSON.parse(w.db); n = (o.history || []).length; c = (o.cards || []).length; } catch (e) { } return n + (n === 1 ? ' question' : ' questions') + ' and ' + c + (c === 1 ? ' card' : ' cards'); };
// In Me, under Backup, More.
const weeksRow = () => SAMPLE ? '' : WEEKS.map((w, i) => ({ w, i })).reverse().map(({ w, i }) => `<button role="menuitem" data-a="weekback" data-v="${i}"><b>Go back to ${new Date(w.at).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</b><small>${weekSays(w)}</small></button>`).join('');
const spaceRow = () => { let n = 0; try { n = JSON.stringify(db).length; } catch (e) { } return n < FULL_AT ? '' : `<div class="card" role="status" style="margin:0 0 14px"><b style="font-weight:600">Mess is running out of room on this device.</b><p class="s m" style="margin:4px 0 0">It has used about ${Math.min(99, Math.round(n / 5e4))}% of what the browser allows. Download a backup now, then delete old cases or imported lectures you no longer need.</p></div>`; };
Object.assign(act, {
  weekback: (v) => { const w = WEEKS[+v]; if (!w) return; let o; try { o = JSON.parse(w.db); } catch (e) { ui.note = 'That copy could not be read. Nothing was changed.'; render(); return; }
    try { localStorage.setItem(KEY + '.before', JSON.stringify({ d: new Date().toISOString(), db })); } catch (e) { ui.note = 'There is no room to keep what you have now, so nothing was changed. Download a backup first.'; render(); return; }
    db = cleanBackup(o); ui.oc = null; syncMyTopics(db.myTopics); save(); theme(); ui.note = 'Back to ' + new Date(w.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }) + '. If that was wrong, press Undo the restore.'; render(); }
});
setTimeout(weeksKeep, 2500); // after the first screen, never before it
