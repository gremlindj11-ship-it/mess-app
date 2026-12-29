// offline.js: what works without a signal, in one list for the app (Profile) and help.html, so the two never drift.
// help.html loads this file too and fills #offline-list, so keep it plain: no app helpers.
const OFFLINE_WORKS = [
  'Topics, stories, notes and diagrams in Mess',
  'Questions and cards, with your answers and scores',
  'Everything you have made: notes, cards, questions, cases and your plan',
  'Home, How it’s going, Placement, and downloading a backup'
];
const OFFLINE_NEEDS = [
  'Answers from an online AI: in the ?, Teach me, the OSCE patient, the consultant and explanations (an AI running on your own computer still works)',
  'Links to other sites',
  'Connecting your apps (calendar, email, files)',
  'Downloading packs',
  'The first time you bring in a PDF, PowerPoint, Word or Anki file (after that it works offline)'
];
function offlineListHTML(notYet) {
  const li = (a) => a.map(t => '<li>' + t + '</li>').join('');
  return '<div class="offlist"><div><h3>' + (notYet ? 'Once saved, works offline' : 'Works offline') + '</h3><ul>' + li(OFFLINE_WORKS) + '</ul></div><div><h3>Needs a signal</h3><ul>' + li(OFFLINE_NEEDS) + '</ul></div></div>';
}
(function fillHelp() { if (typeof document === 'undefined') return; const go = () => { const el = document.getElementById('offline-list'); if (el) el.innerHTML = offlineListHTML(); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); })();
