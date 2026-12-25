// Mess · help-page.js · help.html only (Help rewrite, 6 Dec 2026, orders job 4).
// - Install: the steps for the device you're on come first; the other devices fold under "Other devices". With no script, all show.
// - Folded sections: a link to one (#cards, or from the app's ? and the front page's foot) opens it and scrolls to it.
(function () {
  const ua = navigator.userAgent || '', touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  const dev = /iPhone|iPad|iPod/.test(ua) || touchMac ? 'ios' : /Android/.test(ua) ? 'android' : 'computer';
  const box = document.querySelector('#install .devs'), mine = box && box.querySelector(`.dev[data-dev="${dev}"]`);
  if (box && mine) {
    const others = [...box.querySelectorAll('.dev')].filter(x => x !== mine), fold = document.createElement('details');
    fold.className = 'otherdev'; fold.innerHTML = '<summary>Other devices</summary>'; others.forEach(x => fold.appendChild(x));
    const now = document.createElement('p'); now.className = 'devnow'; now.textContent = 'For the device you’re on'; box.prepend(now); box.appendChild(fold);
  }
  const open = () => {
    const id = decodeURIComponent((location.hash || '').slice(1)); if (!id) return;
    const el = document.getElementById(id); if (!el) return;
    let d = el.closest('details'); while (d) { d.open = true; d = d.parentElement && d.parentElement.closest('details'); }
    requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  };
  addEventListener('hashchange', open); open();
  // A link on this page to a folded section of this page opens it even when the address already has that hash
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return; if (a.getAttribute('href') === location.hash) { e.preventDefault(); open(); } });
})();
