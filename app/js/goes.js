// Mess · goes.js · "Goes with it" at the end of a story (29 Dec 2026; Sofia picked "Reasons plus mixed questions"). Each topic that goes with this one says
// why, in a line from one of the two stories, word for word; what the student has on it is marked and comes first; one button mixes questions on both.
// GOES holds no clinical words: story, other topic, and a fingerprint of the line. The line itself is always read out of the story as it is now, so a
// story that is rewritten stops giving its old reason, and tests/goes-with.test.js then fails with the lines to pick from (30 Dec 2026: 11 had gone unseen). The lines were picked by one AI reading every line that
// names both topics (picks: build-app/topic-links/reasons.json in the project files); they are checked story lines, the picking is not a check.
// Topics with no line stay in the last fold with the "not checked yet" mark. Loaded just after Mess opens (boot.js); topicPage falls back to the plain list.
const GOES = `Acute coronary syndrome|Angina|1i1tlp0
Acute coronary syndrome|Diabetes type 2|7vwx56
Acute coronary syndrome|Pericarditis|19z8jqx
Acute kidney injury|Chronic kidney disease|1jqbcoi
Acute kidney injury|Sepsis|1cws28h
Addison's disease|HIV|kue797
Addison's disease|Stroke|1x362nw
Anaphylaxis|Asthma|1pxt5zq
Angina|Stroke|1n6ct4v
Aortic dissection|Pulmonary embolism|1mmnpup
Aortic stenosis|Atrial fibrillation|5q1snj
Aortic stenosis|Chronic kidney disease|b89gkq
Aortic stenosis|Heart failure|ss85ni
Aortic stenosis|Infective endocarditis|5q1snj
Aortic stenosis|Stroke|5q1snj
Atrial fibrillation|Chronic kidney disease|nfk0di
Atrial fibrillation|Diabetes type 2|nfk0di
Atrial fibrillation|Heart failure|1olosox
Atrial fibrillation|Mitral regurgitation|nfk0di
Atrial flutter|Atrial fibrillation|cammxy
Atrial flutter|COPD|1iyz9gq
Atrial flutter|Heart failure|vwaak6
Atrial flutter|Hypertension|1iyz9gq
Atrial flutter|Stroke|vwaak6
COPD|Asthma|mnnidt
Cataracts|Retinal detachment|8gqsdw
Chlamydia|Pelvic inflammatory disease|su2dh3
Cholecystitis|Sepsis|19uv8lx
Chronic kidney disease|Benign prostatic hyperplasia|6r1a2g
Chronic kidney disease|Diabetes type 2|13f0w1a
Chronic kidney disease|Kidney stones|6r1a2g
Cushing's syndrome|Diabetes type 2|lzp8xm
Cushing's syndrome|Kidney stones|lzp8xm
Cushing's syndrome|Stroke|lzp8xm
Deep vein thrombosis|Cellulitis|1944c62
Deep vein thrombosis|Heart failure|1kdrfxq
Depression|Bipolar disorder|1lxtp0k
Diverticulitis|Sepsis|12271we
Eating disorders|Anxiety|144khk9
Eating disorders|Depression|144khk9
Endometriosis|Anxiety|ndqvx4
Endometriosis|Pelvic inflammatory disease|gvaj0k
Epilepsy|Bipolar disorder|1igf1p1
Febrile seizure|Epilepsy|1nw7am2
Gestational diabetes|Diabetes type 2|1ngsg9o
Giant cell arteritis|Stroke|1trh9qc
Gonorrhoea|Pelvic inflammatory disease|bkqkby
Gout|Hypertension|19e2ef0
Gout|Kidney stones|2ovnn4
Heart failure|Chronic kidney disease|bj3cdr
Heart failure|Mitral regurgitation|19eyubs
Hyperlipidaemia|Diabetes type 2|t9u1t6
Hyperlipidaemia|Hypothyroidism|15i00ra
Hyperlipidaemia|Peripheral arterial disease|16cmwsf
Hypertension|Aortic dissection|1sbua4g
Hypertension|Atrial fibrillation|1wnf5lz
Hypertension|Heart failure|yvq7ee
Infective endocarditis|Heart failure|q12lsk
Inflammatory bowel disease|Anxiety|sn5yld
Inflammatory bowel disease|Depression|sn5yld
Iron deficiency anaemia|Haemorrhoids|1grhce3
Iron deficiency anaemia|Heart failure|l2n16b
Iron deficiency anaemia|Inflammatory bowel disease|1grhce3
Iron deficiency anaemia|Peptic ulcer|1grhce3
Kidney stones|Abdominal aortic aneurysm|13w2ow6
Multiple sclerosis|Stroke|gq21y0
Parkinson's disease|Anxiety|w3znt5
Parkinson's disease|Depression|w3znt5
Parkinson's disease|Stroke|1tm21u4
Pericarditis|Aortic dissection|1r9t45k
Pericarditis|Pulmonary embolism|1r9t45k
Peripheral arterial disease|Deep vein thrombosis|c9djsq
Peripheral arterial disease|Diabetes type 2|15rmtz6
Peripheral arterial disease|Stroke|kky948
Polycystic ovary syndrome|Anxiety|1m22aal
Polycystic ovary syndrome|Depression|1m22aal
Polycystic ovary syndrome|Diabetes type 2|5dqeq1
Polycystic ovary syndrome|Hypertension|5dqeq1
Pulmonary embolism|Deep vein thrombosis|1bvsq7r
Respiratory failure|Asthma|ums7r1
Respiratory failure|COPD|ums7r1
Rheumatoid arthritis|Gout|iivwpr
Rheumatoid arthritis|Stroke|1lwsd3f
Sarcoidosis|Kidney stones|1eaoojx
Schizophrenia|Depression|b8b68k
Septic arthritis|Diabetes type 2|l50l1r
Septic arthritis|Gonorrhoea|l50l1r
Septic arthritis|Gout|si3vk2
Septic arthritis|Rheumatoid arthritis|l50l1r
Sickle cell disease|Stroke|1sx90jd
Stroke|Atrial fibrillation|1w90d87
Stroke|Diabetes type 2|1ehyxmb
Stroke|Hyperlipidaemia|1y5iuvq
Stroke|Hypertension|1w90d87
Urinary tract infection|Sepsis|hx8kh8
Vertigo|Stroke|9f70rh`.split('\n').map(x => x.split('|'));
const goHash = (s) => { let x = 0x811c9dc5; for (let i = 0; i < s.length; i++) x = Math.imul(x ^ s.charCodeAt(i), 0x01000193) >>> 0; return x.toString(36); };
const GO_PTS = new WeakMap(); // a story's lines by fingerprint: [line, in a "more" fold]
function goLine(story, key) {
  const s = STORIES[story]; if (!s || !Array.isArray(s.steps)) return null; let m = GO_PTS.get(s);
  if (!m) { m = new Map(); s.steps.forEach(st => [st.pts, st.more].forEach((l, k) => (Array.isArray(l) ? l : []).forEach(p => { const t = ptT(p); if (t && p.uk !== 'open' && !m.has(goHash(t))) m.set(goHash(t), [t, k]); }))); GO_PTS.set(s, m); }
  return m.get(key) || null;
}
const goSay = (t) => noSrc(t).replace(/\s*\(more in the full wording\)/i, '').trim().replace(/([^.!?])$/, '$1.');
// What the student has on a topic, in a few words. Only names what is there.
const goMine = (n) => { if (typeof yoOf !== 'function') return ''; let y; try { y = yoOf(n, casesFor(n), (db.cards || []).filter(c => cardTopics(c).includes(n))); } catch (e) { return ''; } const pt = y.cases.filter(c => !yoKind(c)).length, lg = y.cases.length - pt, miss = y.miss.length + y.past.length; return [pt && plural(pt, 'patient', 'patients'), lg && plural(lg, 'log', 'logs'), y.lecs.length && plural(y.lecs.length, 'lecture', 'lectures'), miss && miss + ' missed', y.cards.length && plural(y.cards.length, 'card', 'cards')].filter(Boolean).slice(0, 2).join(', '); };
const goRows = (n) => GOES.filter(([s, o]) => (s === n || o === n) && topicReady(s) && topicReady(o)).map(([s, o, key]) => { const b = s === n ? o : s, l = goLine(s, key); return l && TOPICS.has(b) ? { b, from: s, t: goSay(l[0]), more: l[1], mine: goMine(b) } : null; }).filter(Boolean).sort((a, b) => !!b.mine - !!a.mine || a.more - b.more || (b.from === n) - (a.from === n));
// Up to 10 of Mess's own questions, half from each, shuffled so the topic isn't given away. Ones not answered yet come first; each still counts for its own topic.
function goMix(a, b, want = 10) {
  const sh = (l) => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const of = (n) => { const l = sh(qsFor(n).filter(q => q.tp === n)); return l.filter(q => !(q.item && itemLast(n, q.item.id))).concat(l.filter(q => q.item && itemLast(n, q.item.id))); };
  const A = of(a), B = of(b); if (!A.length || !B.length) return []; const k = Math.min(A.length, Math.max(want - B.length, Math.ceil(want / 2)));
  return sh([...A.slice(0, k), ...B.slice(0, want - k)]);
}
const GO_FEW = 3;
function goesBox(t, rel) {
  const n = t.name; if (t.kind !== 'c' || t.mine || !topicReady(n)) return ''; const rows = goRows(n); if (!rows.length) return '';
  const top = rows.find(r => goMix(n, r.b).length), k = top ? goMix(n, top.b).length : 0, rest = rel.filter(x => !rows.some(r => r.b === x));
  const row = (r) => `<li><button class="slink gwn" data-a="topicopen" data-v="${esc(r.b)}">${esc(r.b)}</button>${r.mine ? ` <span class="gwyou">Yours: ${esc(r.mine)}</span>` : ''}<p>${esc(r.t)} <span class="s m">${r.from === n ? 'From this story' : 'From the ' + esc(r.from) + ' story'}</span></p>${r === top ? `<button class="btn" data-a="gomix" data-v="${esc(r.b)}">Mix ${k} questions on both</button>` : ''}</li>`;
  return `<div class="gw"><h3>Goes with it</h3><ul>${rows.slice(0, GO_FEW).map(row).join('')}</ul>${rows.length > GO_FEW ? `<details class="tlm gwm"><summary class="tlink s">${rows.length - GO_FEW} more ▾</summary><ul>${rows.slice(GO_FEW).map(row).join('')}</ul></details>` : ''}${rest.length ? `<details class="tlm gwm"><summary class="tlink s">${rest.length} more, no reason yet ▾</summary><p style="margin:8px 0 4px">${NOT_CHECKED}</p><div class="tls">${rest.map(x => `<button class="tl" data-a="topicopen" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div></details>` : ''}</div>`;
}
act.gomix = (v) => { const l = goMix(ui.topic, v); if (l.length) missedStart(l); };
