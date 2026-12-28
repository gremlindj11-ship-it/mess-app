// Mess · qdata.js · What a question gives you to read besides words: a small results table and an ECG picture.
// In app/assets/items.js a question may carry
//   data:  [{ test, value, unit, normal, flag }]   flag is '', 'low', 'high', 'very low' or 'very high'; normal may be ''
//   image: { file: 'ecg/<number>.png', words, credit }   the picture sits in app/assets/ecg/
// The file's name must be a number: a name like "complete-heart-block.png" would give the answer away. image.words does too,
// so it shows, and becomes the picture's description, only once the question is answered. If either is malformed the whole question is left out (itemsOf in
// steps.js), because its words alone would not be fair.
// Drawn by Practice, a story's own questions, On call and Exam. The full-size picture is ecgview.js, loaded on the first tap.
const QX_FLAGS = { '': '', low: '▼ Low', high: '▲ High', 'very low': '▼ Very low', 'very high': '▲ Very high' };
// Each gives null when there is nothing, false when it can't be used.
function qxData(d) {
  if (d === undefined || d === null) return null; if (!Array.isArray(d) || !d.length || d.length > 12) return false;
  const rows = d.map(r => r && itStr(r.test, 80) && itStr(r.value, 60) && ['unit', 'normal', 'flag'].every(k => r[k] === undefined || typeof r[k] === 'string') && (r.flag || '') in QX_FLAGS ? { test: itStr(r.test, 80), value: itStr(r.value, 60), unit: itStr(r.unit, 30), normal: itStr(r.normal, 60), flag: r.flag || '' } : null);
  return rows.every(Boolean) && qxStyle() ? rows : false;
}
function qxImage(m) {
  if (m === undefined || m === null) return null;
  return typeof m === 'object' && /^ecg\/\d{1,8}\.png$/.test(m.file || '') && itStr(m.words) && itStr(m.credit, 200) && qxStyle() ? { file: m.file, words: itStr(m.words), credit: itStr(m.credit, 200) } : false;
}
// Its styles load once, the first time any question here needs them.
const qxStyle = () => { if (!document.getElementById('qxcss')) { const l = document.createElement('link'); l.id = 'qxcss'; l.rel = 'stylesheet'; l.href = 'js/qdata.css'; document.head.append(l); } return true; };
const qxHas = (x) => !!(x && (x.data || x.image));
const qxValue = (r) => r.value + (r.unit ? ' ' + r.unit : '');
const qxSay = (r) => r.test + ', ' + qxValue(r) + (r.flag ? ', ' + r.flag : '') + (r.normal ? '. Normal ' + r.normal : '') + '.';
const qxCredit = (t) => esc(t).replace('CC BY 4.0', '<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>');
// The table and the picture, in that order. ans: the question has been answered.
function qxHTML(x, ans) {
  if (!qxHas(x)) return ''; const range = x.data && x.data.some(r => r.normal);
  const table = x.data ? `<table class="qxt"><caption class="qxsr">Results</caption><thead><tr><th scope="col">Test</th><th scope="col">Result</th>${range ? '<th scope="col">Normal</th>' : ''}</tr></thead><tbody>${x.data.map(r => `<tr${r.flag ? ' class="off"' : ''} data-rdl="" data-rdsay="${esc(qxSay(r))}"><th scope="row">${esc(r.test)}</th><td><span class="qxv">${esc(r.value)}${r.unit ? ` <small>${esc(r.unit)}</small>` : ''}</span>${r.flag ? ` <b class="qxf">${QX_FLAGS[r.flag]}</b>` : ''}</td>${range ? `<td class="qxn">${esc(r.normal) || '<span class="qxsr">No range given</span>'}</td>` : ''}</tr>`).join('')}</tbody></table>` : '';
  const m = x.image, pic = m ? `<figure class="qxe"><button data-a="ecgopen" data-v="${esc(m.file)}" data-credit="${esc(m.credit)}" aria-label="Open the ECG full size" title="Open full size" data-rdl="" data-rdsay="There is a 12-lead ECG to look at."><img src="assets/${esc(m.file)}" width="2112" height="880" alt="${ans ? esc(m.words) : '12-lead ECG'}"><span class="qxbig" aria-hidden="true">${QX_BIG}</span></button><figcaption><small class="m">${qxCredit(m.credit)}</small></figcaption></figure>` : '';
  return table + pic;
}
// What the ECG shows goes in with the answer, under the options, so answering never moves the question.
const qxWords = (x) => x && x.image ? `<p class="qxw"><b>On this ECG:</b> ${esc(x.image.words)}</p>` : '';
const QX_BIG = SV('<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>');
// A picture that can't load says so and can be tried again, instead of leaving a question nobody can answer.
function qxLost(im) { const b = im.closest('button'); if (!b) return; b.dataset.a = 'ecgagain'; b.setAttribute('aria-label', 'Try loading the ECG again'); b.title = ''; b.classList.add('lost'); b.innerHTML = '<span>The ECG didn’t load. Tap to try again.</span>'; }
// The question in words alone, for a flashcard or the AI: neither can carry the picture, so its description stands in (both come after answering).
const qxText = (Q) => !qxHas(Q.more) ? String(Q.stem || '') : [Q.more.stem, Q.more.data ? 'Results: ' + Q.more.data.map(r => r.test + ' ' + qxValue(r) + (r.normal ? ` (normal ${r.normal})` : r.flag ? ` (${r.flag})` : '')).join('; ') + '.' : '', Q.more.image ? 'ECG: ' + Q.more.image.words : '', Q.more.task].filter(Boolean).join(' ');
// What a Practice question carries when it has either (buildup.js and itemQs in steps.js).
const qxMore = (x) => qxHas(x) ? { more: { stem: x.stem, task: x.task, data: x.data, image: x.image } } : {};
document.addEventListener('error', (e) => { if (e.target.closest && e.target.closest('.qxe img')) qxLost(e.target); }, true); // the page's own rules allow no onerror in the HTML
Object.assign(act, {
  ecgopen: (v) => { const b = document.querySelector(`[data-a="ecgopen"][data-v="${v}"]`); if (!b) return; const im = b.querySelector('img'), at = { file: v, alt: im ? im.alt : '12-lead ECG', credit: b.dataset.credit, from: b }; loadScript('js/ecgview.js', () => typeof ecgView === 'function').then(() => ecgView(at)).catch(() => toast('That needs a signal the first time. Turn your phone sideways for a bigger picture.')); },
  ecgagain: () => render()
});
// The example blood gas shown beside an ABG question (moved from practice.js, which is at its size limit).
const abgReport = () => { const g = [['BLOOD GAS', [['pH', '7.26', 'L', '', '7.35–7.45'], ['pCO2', '8.9', 'H', 'kPa', '4.7–6.0'], ['pO2', '7.8', 'L', 'kPa', '11–13'], ['HCO3-', '29', 'H', 'mmol/L', '22–26'], ['BE', '+3.1', 'H', 'mmol/L', '-2–+2'], ['sO2', '88', 'L', '%', '94–98']]], ['ELECTROLYTES', [['Na+', '139', '', 'mmol/L', '135–145'], ['K+', '4.6', '', 'mmol/L', '3.5–5.3']]], ['METABOLITES', [['Lac', '1.4', '', 'mmol/L', '0.5–2.0']]]]; return `<section class="c2 card mono s" aria-label="Blood gas report" style="border-radius:4px"><b>BLOOD GAS REPORT · ARTERIAL</b><div class="m" style="border-bottom:1px dashed var(--muted);padding:6px 0">67 M · Temp 37.0 °C · FiO2 0.28</div>${g.map(([n, r]) => `<div class="m" style="margin-top:10px;font-size:12px">${n}</div>${r.map(x => `<div style="display:grid;grid-template-columns:1fr 50px 16px 54px 70px;gap:2px"><span>${x[0]}</span><span style="text-align:right">${x[1]}</span><b style="text-align:center;color:var(--onwarm)">${x[2]}</b><span class="m" style="font-size:12px">${x[3]}</span><span class="m" style="font-size:12px;text-align:right">${x[4]}</span></div>`).join('')}`).join('')}</section>`; };
