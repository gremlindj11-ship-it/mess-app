// The journeys walked on a real iPhone (tests/iphone/real.spec.js, run by hand on the public copy through BrowserStack).
// Each takes a page and the site's address, starts as a brand new student, and throws a plain sentence when something is wrong.
// Rules: only what a student can tap, no student data, nothing that calls the AI (no quota, no person check), one page and one
// context each (a real iPhone allows no more). tests/iphone-journeys.test.js walks the same ones on every ordinary run.
const need = (ok, say) => { if (!ok) throw new Error(say); };
const errors = (page) => { const l = []; page.on('pageerror', e => l.push(e.message)); return l; };
// What only a real iPhone gets wrong: Safari zooms in on small text boxes, and a page a little too wide slides about.
const fits = async (page, where) => {
  const r = await page.evaluate(() => ({ zoom: window.visualViewport ? visualViewport.scale : 1, over: document.documentElement.scrollWidth - document.documentElement.clientWidth }));
  need(Math.abs(r.zoom - 1) < .02, where + ': the page zoomed in (' + r.zoom.toFixed(2) + 'x)');
  need(r.over <= 1, where + ': the page is ' + r.over + ' px too wide');
};
const goIn = async (page, base) => {
  await page.goto(base); await page.locator('[data-a=tpall]').first().click(); await page.locator(':is(.ask, .tpask):visible').first().waitFor();
};
const JOURNEYS = {
  'pet chat': async (page, base) => {
    const errs = errors(page); await goIn(page, base);
    await page.locator(':is(.ask, .tpask):visible').first().click(); const box = page.locator('#askin'); await box.waitFor(); await box.click(); await fits(page, 'Typing in the chat');
    const y = await page.evaluate(() => { const b = document.querySelector('#askin').getBoundingClientRect(), v = window.visualViewport; return { bottom: b.bottom, seen: v ? v.offsetTop + v.height : innerHeight }; });
    need(y.bottom <= y.seen + 2, 'The box you type in is hidden behind the keyboard');
    await box.fill('where are the games'); await box.press('Enter');
    const last = page.locator('#asklog .msg.them').last(), door = last.getByRole('button', { name: /^Open Golden Hour/ }); await door.waitFor();
    // Day one: Home has no Play band yet, so the answer must not send a new student there to look for it.
    need(!(await last.getByRole('button', { name: /^Go to Home/ }).count()), 'A new student is sent to Home for the games, and Home does not show them yet');
    await door.click(); await page.locator('#pharm canvas').first().waitFor(); await fits(page, 'Golden Hour'); need(!errs.length, 'Page error: ' + errs[0]);
  }
};
module.exports = { JOURNEYS };
