// Mess · pets.js · The study buddy: seven pixel pets (Soft, 32×32), their emotes, the corner buddy that replaces the ?, and tucking away.
// Design: claude/pets-teardown.md section 8 and claude/pets-brief.md (Sofia, 6 Dec). Lines are personality only, never what an organ or
// drug does (that would be a clinical statement). No sad states: the moods are idle, hello, ask, cheer and sleep, and nothing else.

const PET_ORDER = ['lub', 'zip', 'nox', 'vee', 'mito', 'pip', 'reg']; // 7 Dec 17:42, pets teardown 8.21: Sofia's three to pick are Lub, Zip and Nox; Vee, Mito and Rollo are found later and show only as grey ? shapes in You
const PET_FIRST = 3; // the three to pick from. The other four are found (below) and show as grey ? shapes in You until then.
// Found pets (teardown 8.17): each turns up after a thing is finished, never for days in a row, time spent or a score, and is never
// lost. How is never said anywhere. Vee: a story read to its last step. Mito: fifty card reviews. Rollo (pip): a question set finished.
// Reg: a problem reported or a fix suggested (mailpanel.js), Sofia, 31 Dec 2026; someone she invited to Review has Reg from the start (review.js).
const PET_FIND = {
  vee: () => !!(db.pet && db.pet.did && db.pet.did.story) || Object.entries(db.storyAt && typeof db.storyAt === 'object' ? db.storyAt : {}).some(([n, k]) => { const s = typeof storyGet === 'function' && storyGet(n), len = s && typeof storySteps === 'function' ? storySteps(s).length : 0; return len > 0 && Number.isInteger(k) && k >= len - 1; }),
  mito: () => (Array.isArray(db.cards) ? db.cards : []).reduce((a, c) => a + akReps(c), 0) >= 50,
  pip: () => !!(db.pet && db.pet.did && db.pet.did.set),
  reg: () => !!(db.pet && db.pet.did && db.pet.did.fix)
};
// A buddy once had is never lost (Vee could be picked until 7 Dec, so a student who has Vee keeps Vee).
const petFound = () => { const p = (typeof db === 'object' && db && db.pet) || {}; return PET_ORDER.slice(PET_FIRST).filter(k => (Array.isArray(p.found) && p.found.includes(k)) || (k === 'vee' && p.kind === 'vee')); };
// Something was finished (practice.js calls this when a question set ends). Only noted once a buddy has been picked.
function petDid(what) { if (!db.pet || typeof db.pet !== 'object' || (db.pet.did && db.pet.did[what])) return; db.pet = Object.assign({}, db.pet, { did: Object.assign({}, db.pet.did, { [what]: true }) }); save(); }
// Called as Home and Me are drawn (never on a story or mid-question): anyone earned joins the list, with one line.
function petFindCheck() {
  if (!petOn()) return; const cap = petGradCheck(), have = petFound(), got = PET_ORDER.slice(PET_FIRST).filter(k => !have.includes(k) && PET_FIND[k] && (() => { try { return PET_FIND[k](); } catch (e) { return false; } })());
  if (got.length) { db.pet = Object.assign({}, db.pet, { found: [...have, ...got] }); save(); }
  const fits = petFitCheck(), k = db.pet.kind;
  const said = [got.length ? got.map(k => PETS[k].name).join(' and ') + (got.length > 1 ? ' have' : ' has') + ' turned up. In You, if you fancy a change.' : '', fits.length ? petName() + ' has ' + (fits.length > 1 ? 'two new outfits: ' : 'a new outfit: ') + fits.map(h => petArt.own(k)[+h[3] - 1]).join(' and ') + '. On the You page.' : '', cap].filter(Boolean).join(' '); // found together: one note, so neither wipes the other
  if (said) setTimeout(() => toast(said), 0);
}
const petMine = () => [...PET_ORDER.slice(0, PET_FIRST), ...petFound()];
const PET_MOODS = ['idle', 'hello', 'ask', 'cheer', 'sleep'];
// Personality only (pets brief round 5): never what an organ or cell does, which would be a clinical statement.
const PETS = {
  lub: { name: 'Lub', what: 'a heart', blurb: 'Sweet. Cheers you on, always.' },
  pip: { name: 'Rollo', what: 'a red blood cell', blurb: 'Daredevil. Zero brakes.' },
  nox: { name: 'Nox', what: 'a sleepy night owl', blurb: 'Moody. Up all night. Judges you, kindly.' },
  vee: { name: 'Vee', what: 'a friendly virus', blurb: 'Cheeky. Good vibes only.' },
  mito: { name: 'Mito', what: 'a mitochondrion', blurb: 'Hype. Every set is a workout.' },
  zip: { name: 'Zip', what: 'a neuron', blurb: 'Quick. Thoughts go zip.' },
  reg: { name: 'Reg', what: 'a regulatory T cell', blurb: 'Supervisor. Calm about everything. Suspiciously calm.' }
};
// Each pet's card and voice (pets teardown 8.17 to 8.20; onboarding brief v10). Personality only, never facts. Tone: adult med students.
const PET_CARD = {
  lub: { likes: 'You. Finished sets. Long walks around the body.', dislikes: 'Rom-coms. Too much pressure.' },
  zip: { likes: 'Speed rounds. Snacks. Doing three things at once.', dislikes: 'Loading bars. Waiting. Waiting is the worst.' },
  vee: { likes: 'Spreading good vibes. Crowded lecture halls.', dislikes: 'Hand gel.' },
  nox: { likes: '2am. Silence. Your company (don’t tell anyone).', dislikes: 'Mornings. Small talk. Mornings again.' },
  mito: { likes: 'Reps. More reps.', dislikes: 'Skipping warm-ups.' },
  pip: { likes: 'Downhills. Tight corners.', dislikes: 'Traffic jams.' },
  reg: { likes: 'Order. A quiet shift. The clipboard.', dislikes: 'Overreactions. Loose paperwork.' }
};
// The pet's card: who it is, likes and dislikes, in the same words as the pets page.
const petCard = (k) => PETS[k] ? `<b>${PETS[k].name}, ${PETS[k].what}.</b> ${esc(PETS[k].blurb)}${PET_CARD[k] ? `<span class="pcl">Likes: ${esc(PET_CARD[k].likes)}</span><span class="pcl">Dislikes: ${esc(PET_CARD[k].dislikes)}</span>` : ''}` : '';
const petOn = () => !!(db.pet && db.pet.on && petMine().includes(db.pet.kind)); // a saved buddy that left the roster, or one not found yet, is off until picked again
const petName = () => petOn() ? PETS[db.pet.kind].name : '';
const petStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !!(db.pet && db.pet.still);

// ---------- the sprites, drawn once per pet and mood onto a small canvas and kept as an image
const petArt = (() => {
  const INK = '#0E1B33', WHITE = '#FFFFFF', BLUSH = '#FF8FB1', PINK = '#FF7FA3', GOLD = '#FFC93C', TONGUE = '#E4576F', LID = '#6E6A9E';
  const N = 32, M = 1.14, TOP = 12, W = N + 10, H = N + TOP + 3;
  const el = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
  const rrect = (x, y, cx, cy, hw, hh, r) => { const dx = Math.max(Math.abs(x - cx) - (hw - r), 0), dy = Math.max(Math.abs(y - cy) - (hh - r), 0); return dx * dx + dy * dy <= r * r; };
  const tri = (x, y, a, b, c) => { const s = (p, q, r) => (p[0] - r[0]) * (q[1] - r[1]) - (q[0] - r[0]) * (p[1] - r[1]); const P = [x, y], d1 = s(P, a, b), d2 = s(P, b, c), d3 = s(P, c, a); return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)); };
  // The sprite code below (palettes, shapes, raster, Rollo's goggles) is copied from the pets reference page, build-app/pets/pixel.html,
  // so the app's pets are the same pixels as the ones Sofia signed off there (pets teardown 8.21, 7 Dec). tests/buddy-tour checks the look details.
  // zone palettes: [base, shade, light, outline]
  const Z = { reg: ['#4FB0AE','#358C8F','#9FE0DA','#1D4F58'], heart: ['#FF7FA3','#E2557F','#FFC2D3','#B23A62'], cell: ['#E8454F','#C22E3B','#FF8A8A','#8E1F2C'], cellin: ['#C93A46','#B02A36','#E8656C','#8E1F2C'], virus: ['#C3A8FF','#9A7BE8','#E7DCFF','#6A4BB8'], knob: ['#FFB3D9','#F08DB4','#FFE0EF','#6A4BB8'], mito: ['#FFA46B','#E9804A','#FFD2B0','#B5582A'], neuron: ['#FFD93D','#F2A818','#FFF4B8','#9A5E0A'], owl: ['#4E4C82','#3B3970','#6E6CA6','#1E1D40'], owlf: ['#ECE8F8','#D3CDEB','#FFFFFF','#1E1D40'], owlb: ['#8E89C2','#7570AB','#AFAADA','#1E1D40'] };
  const DEND = [-160,-130,-104,-76,-50,-20].map(d=>[Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)]);
  // Each pet has its own face: eye dot|shiny|round|half|heavy, mouth smile|cat|grin|wide|smirk|beak, brow flat|fierce.
  const SHAPE = {
    reg: { feet: [0.26, 0.86], fz: 'reg', face: [0.06, 0.27, 0.34], eye: 'heavy', lid: '#358C8F', mouth: 'flat', noBlush: 1, shape: (x, y) => el(x, y, 0, 0.14, 0.72, 0.7) || el(Math.abs(x), y, 0.76, 0.3, 0.13, 0.17) ? 'reg' : null }, // Reg, a regulatory T cell (31 Dec 2026): keeps reviewers company (review.js)
    lub: {feet:null,fz:'heart',face:[0.02,0.3,0.2],eye:'shiny',mouth:'smile', shape:(x,y,s)=>{x/=s;y=(y-0.1)/s; if(el(x,y,0,-0.78,0.1,0.2))return null; if(el(x,y,-0.42,-0.36,0.46,0.46)||el(x,y,0.42,-0.36,0.46,0.46))return 'heart'; if(y>=-0.2&&y<=0.56&&Math.abs(x)<=(0.66-y)*1.06)return 'heart'; if(el(x,y,0,0.5,0.16,0.1))return 'heart';return null;}},
    pip: {feet:[0.36,0.82],fz:'cell',face:[-0.06,0.3,0.14],eye:'round',mouth:'smile', shape:(x,y)=>{if(!el(x,y,0,0.02,0.86,0.74))return null;return el(x,y,0,0.04,0.5,0.4)?'cellin':'cell';}},
    vee: {feet:null,face:[0.02,0.26,0.2],eye:'dot',mouth:'cat', shape:(x,y)=>{if(el(x,y,0,0.04,0.58,0.58))return 'virus'; for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8,c=Math.cos(a),s=Math.sin(a); if(el(x,y,c*0.8,s*0.8+0.04,0.14,0.14))return 'knob'; const t=x*c+(y-0.04)*s,d=Math.abs(-x*s+(y-0.04)*c); if(t>0.5&&t<0.72&&d<0.05)return 'virus';} return null;}},
    mito: {feet:[0.3,0.72],fz:'mito',face:[0.02,0.24,0.22],eye:'round',mouth:'wide',brow:'fierce', shape:(x,y,s,o)=>{if(el(x,y,0,0.05,0.86,0.62))return 'mito'; const ax=Math.abs(x); if(o&&o.flex){if(el(ax,y,0.9,-0.12,0.13,0.2)||el(ax,y,0.98,-0.28,0.14,0.15)||el(ax,y,0.86,-0.56,0.12,0.12))return 'mito';} else if(el(ax,y,0.9,0.22,0.12,0.2))return 'mito'; return null;}},
    zip: {feet:[0.24,0.8],fz:'neuron',face:[0.22,0.22,0.44],eye:'shiny',mouth:'grin',brow:'fierce',noBlush:1, shape:(x,y)=>{if(el(x,y,0,0.3,0.56,0.5))return 'neuron'; for(const [c,s] of DEND){const t=x*c+(y-0.3)*s,d=Math.abs(-x*s+(y-0.3)*c);if(t>0.3&&t<0.98&&d<0.16*(0.98-t)/0.68)return 'neuron';} return null;}},
    nox: {feet:[0.24,0.9],fz:'owl',face:[-0.06,0.3,0.12],eye:'heavy',lid:'#B9B2DB',mouth:'beak',noBlush:1, shape:(x,y)=>{for(const sg of [-1,1])if(tri(x*sg,y,[0.2,-0.52],[0.62,-0.4],[0.62,-0.95]))return 'owl'; if(!el(x,y,0,0.1,0.74,0.8))return null; if(el(x,y,-0.3,-0.06,0.3,0.28)||el(x,y,0.3,-0.06,0.3,0.28))return 'owlf'; if(el(x,y,0,0.5,0.4,0.34))return 'owlb'; if(el(x,y,-0.72,0.2,0.1,0.38)||el(x,y,0.72,0.2,0.1,0.38))return 'owl';return 'owl';}},
  };
  const SHINE = { reg: [-0.4,-0.08], lub: [-0.52,-0.34], pip: [-0.5,-0.36], vee: [-0.3,-0.3], mito: [-0.5,-0.3], zip: [-0.28,0.08], nox: [-0.45,0.3] };
  const FACE = { idle: {}, hello: { bub: 'heart', mouth: 'open' }, ask: { bub: '?', eyes: 'up', mouth: 'flat' }, cheer: { eyes: 'happy', mouth: 'open', spark: 1 }, sleep: { eyes: 'closed', mouth: 'flat', zz: 1 } };
  const G = { '?': ['##.', '..#', '.#.', '...', '.#.'], heart: ['.#.#.', '#####', '#####', '.###.', '..#..'], z: ['####', '..#.', '.#..', '####'] };
  const toN = (v) => (v / M + 1) / 2 * N - 0.5;
  // signature bits drawn over the sprite: Rollo's racing goggles, pushed up
  const CC = { K: '#0E1B33', b: '#CFE6FF', W: '#FFFFFF' }, SIG = { reg:{ax:16,dy:5,map:['....nnnnnnnn....','..nnnnnnnnnnnn..','.nnnnnnggnnnnnn.','.nnnnnnggnnnnnn.','..KKKKKKKKKKKK..','.KKKKKKKKKKKKKK.']}, pip:{ax:16,dy:3,map:['KKbbKKKbbKK','KbWbbKbWbbK','.KbbK.KbbK.']} }, tops = {};
  function raster(k,o){
    const P=SHAPE[k],s=o.scale||1,g=[];
    for(let y=0;y<N;y++){g[y]=[];for(let x=0;x<N;x++){
      const nx=((x+0.5)/N*2-1)*M,ny=((y+0.5)/N*2-1)*M;
      let z=P.shape(nx,ny,s,o);
      if(!z&&P.feet){const [fx,fy]=P.feet;if(el(nx,ny,-fx,fy,0.12,0.09)||el(nx,ny,fx,fy,0.12,0.09))z='feet';}
      g[y][x]=z;}}
    const f=(x,y)=>y>=0&&y<N&&x>=0&&x<N?g[y][x]:null;
    const out=[];
    for(let y=0;y<N;y++){out[y]=[];for(let x=0;x<N;x++){
      const z=g[y][x];let c=null;
      if(z==='feet')c=Z[P.fz][1];
      else if(z){const p=Z[z];c=p[0];
        if(!f(x+1,y+1)||!f(x,y+1)||!f(x+1,y+2)||!f(x,y+2))c=p[1];
        if(!f(x-1,y-1)&&!f(x,y-1)&&y<N*0.6)c=p[2];}
      else{const nz=f(x+1,y)||f(x-1,y)||f(x,y+1)||f(x,y-1);
        if(nz)c=Z[nz==='feet'?P.fz:nz][3];}
      out[y][x]=c;}}
    const put=(x,y,c)=>{if(out[y]&&x>=0&&x<N&&out[y][x]!==null)out[y][x]=c;};
    if(k==='mito'){const ry=Math.round(toN(0.5)),a=Math.round(toN(-0.5)),b=Math.round(toN(0.5));for(let x=a;x<=b;x++){const yy=ry+((x>>1)%2);if(out[yy][x]===Z.mito[0])out[yy][x]=Z.mito[1];}}
    // Zip (teardown 8.22): no cyan streak (it read as wet); the spike tips glow white-hot instead
    if(k==='zip'){for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(g[y][x]!=='neuron'||out[y][x]===Z.neuron[3])continue;const nx=((x+0.5)/N*2-1)*M,ny=((y+0.5)/N*2-1)*M;const r=Math.hypot(nx,ny-0.3);if(r>0.86)out[y][x]='#FFFFFF';else if(r>0.72)out[y][x]='#FFF6A8';}}
    const sp=SHINE[k];
    const hx=Math.round(toN(sp[0]*s)),hy=Math.round(toN(sp[1]*s));put(hx,hy,WHITE);put(hx+1,hy,WHITE);
    const [ey,edx,my]=P.face;const ex1=Math.round(toN(-edx)),ex2=Math.round(toN(edx))-1;
    const eY=Math.round(toN(ey)),mY=Math.round(toN(my));
    const eyes=o.eyes||'',mouth=o.mouth||P.mouth||'smile';
    for(const [ex,sd] of [[ex1,-1],[ex2,1]]){
      if(eyes==='wink'&&sd>0){put(ex,eY+1,INK);put(ex+1,eY+1,INK);}
      else if(eyes==='blink'||eyes==='closed'){put(ex,eY+1,INK);put(ex+1,eY+1,INK);if(eyes==='closed'){put(sd<0?ex-1:ex+2,eY,INK);}}
      else if(eyes==='happy'){put(ex-1,eY+1,INK);put(ex,eY,INK);put(ex+1,eY,INK);put(ex+2,eY+1,INK);}
      else{const u=eyes==='up'?-1:eyes==='down'?1:0,st=P.eye||'dot';
        if(st==='half'&&eyes!=='up'){put(ex,eY+u,LID);put(ex+1,eY+u,LID);put(sd<0?ex-1:ex+2,eY+u,LID);put(ex,eY+1+u,INK);put(ex+1,eY+1+u,INK);}
        else if(st==='heavy'){const c0=(sd<0?ex-1:ex)+(eyes==='side'?1:0);for(let i=0;i<3;i++){put(c0+i,eY-1+u,P.lid);put(c0+i,eY+u,INK);put(c0+i,eY+1+u,INK);}put(sd<0?c0+2:c0,eY+u,WHITE);if(k==='nox'){put(c0,eY+2+u,'#B5AED8');put(c0+1,eY+2+u,'#B5AED8');put(c0+2,eY+2+u,'#B5AED8');}}
        else if(st==='shiny'){for(let j=-1;j<=1;j++){put(ex,eY+j+u,INK);put(ex+1,eY+j+u,INK);}put(sd<0?ex:ex,eY-1+u,WHITE);}
        else if(st==='round'){const c0=sd<0?ex-1:ex;for(let j=-1;j<=1;j++)for(let i=0;i<3;i++)put(c0+i,eY+j+u,INK);put(c0,eY-1+u,WHITE);}
        else{put(ex,eY+u,INK);put(ex+1,eY+u,INK);put(ex,eY+1+u,INK);put(ex+1,eY+1+u,INK);}}
    }
    if(P.brow&&eyes!=='closed'&&eyes!=='happy'){const top=(P.eye==='round'||P.eye==='shiny')?eY-3:eY-2;
      if(P.brow==='flat'){for(const ex of [ex1,ex2]){put(ex,top,INK);put(ex+1,top,INK);}}
      else{put(ex1-1,top-1,INK);put(ex1,top-1,INK);put(ex1+1,top,INK);put(ex2+2,top-1,INK);put(ex2+1,top-1,INK);put(ex2,top,INK);}}
    if(!P.noBlush){put(ex1-2,eY+3,BLUSH);put(ex1-1,eY+3,BLUSH);put(ex2+2,eY+3,BLUSH);put(ex2+3,eY+3,BLUSH);}
    const mx=Math.round((ex1+ex2+1)/2);
    if(mouth==='o'){put(mx-1,mY,INK);put(mx,mY,INK);put(mx-2,mY+1,INK);put(mx+1,mY+1,INK);put(mx-1,mY+1,TONGUE);put(mx,mY+1,TONGUE);put(mx-1,mY+2,INK);put(mx,mY+2,INK);}
    else if(mouth==='flat'){put(mx-1,mY+1,INK);put(mx,mY+1,INK);}
    else if(mouth==='smirk'){put(mx-1,mY+1,INK);put(mx,mY+1,INK);put(mx+1,mY,INK);}
    else if(mouth==='pout'){put(mx-2,mY+1,INK);put(mx-1,mY,INK);put(mx,mY,INK);put(mx+1,mY+1,INK);}
    else if(mouth==='beak'){put(mx-1,mY,'#FFB347');put(mx,mY,'#FFB347');put(mx-1,mY+1,'#E58A1F');put(mx,mY+1,'#E58A1F');}
    else if(mouth==='cat'){put(mx-3,mY,INK);put(mx-2,mY+1,INK);put(mx-1,mY,INK);put(mx,mY,INK);put(mx+1,mY+1,INK);put(mx+2,mY,INK);put(mx+1,mY+2,WHITE);}
    else if(mouth==='grin'){put(mx-3,mY,INK);put(mx-2,mY+1,INK);put(mx-1,mY+1,INK);put(mx,mY+1,INK);put(mx+1,mY+1,INK);put(mx+2,mY,INK);}
    else if(mouth==='wide'){for(let i=-2;i<=1;i++)put(mx+i,mY,INK);put(mx-2,mY+1,INK);put(mx+1,mY+1,INK);put(mx-1,mY+1,'#8C2A3A');put(mx,mY+1,'#8C2A3A');put(mx-1,mY+2,TONGUE);put(mx,mY+2,TONGUE);put(mx-2,mY+2,INK);put(mx+1,mY+2,INK);put(mx-1,mY+3,INK);put(mx,mY+3,INK);}
    else{put(mx-2,mY,INK);put(mx-1,mY+1,INK);put(mx,mY+1,INK);put(mx+1,mY,INK);if(mouth==='open'){put(mx-1,mY,TONGUE);put(mx,mY,TONGUE);}}
    return out;
  }
  function headTop(k,col){const key=k+col;if(tops[key]!=null)return tops[key];const p=raster(k,{});let t=N;for(let i=col-2;i<=col+1;i++)for(let j=0;j<N;j++)if(p[j][i]){t=Math.min(t,j);break;}return tops[key]=t;}
  function drawMap(x,m,sx,sy,skipLast,flip){if(flip)m=m.map(r=>[...r].reverse().join(''));const h=m.length,w=m[0].length;
    const on=(i,j)=>j>=0&&j<h&&i>=0&&i<w&&CC[m[j][i]];x.fillStyle='#5B6782';
    for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++)if(!on(i,j)&&(on(i+1,j)||on(i-1,j)||on(i,j+1)||on(i,j-1))&&(!skipLast||j<h-1))x.fillRect(sx+i,sy+j,1,1);
    m.forEach((r,j)=>[...r].forEach((ch,i)=>{if(CC[ch]){x.fillStyle=CC[ch];x.fillRect(sx+i,sy+j,1,1);}}));}
  // ---------- outfits (pets brief 11d and round 5, teardown 8.22). Copied from the pets reference page like the sprites: three made
  // for each pet (OWN), glasses, and hats as pixel maps with their own outline, fitted per pet (FIT: narrow or wide hat, the column
  // it sits on, how far it drops, glasses size). An own outfit replaces a pet's signature bit (Rollo's goggles), as in the reference.
  Object.assign(CC, {C:'#5EDCFF',R:'#E9505A',r:'#B83A44',P:'#FF8FB1',p:'#E2557F',Y:'#FFC93C',d:'#D99A1E',B:'#5E9EE6',V:'#8A63D2',O:'#FF9A3D',G:'#3A3F52',n:'#2A3A6B',L:'#C3A8FF',m:'#9FD8C8',s:'#C7CEDB',c:'#8C5A36',g:'#FFD34D'});
  const HAT = {
    santa:['...........WW.','..........WWWW','.........RRWW.','.......RRRRR..','.....RRRRRRR..','....RRRRRRRRR.','...RRRRRRRRRR.','.WWWWWWWWWWWWW','.WWWWWWWWWWWWW'],
    witch:['.......VV......','......VVV......','.....VVVV......','.....VVVVV.....','....VVVVVV.....','....VVVVVVV....','...OOOOOOOOO...','VVVVVVVVVVVVVVV','.VVVVVVVVVVVVV.'],
    night:['W.............','WW............','.BB...........','..BBB.........','...BBBBB......','....BBBBBBB...','...BBBBBBBBB..','.WWWWWWWWWWWWW','.WWWWWWWWWWWWW'],
    party:['....Y....','...YWY...','....P....','...PYP...','...YPY...','..PYPYP..','..YPYPY..','.PYPYPYP.','PYPYPYPYP'],
    grad:['.......KK.......','...KKKKKKKKKK...','KKKKKKKKKKKKKKKK','..KKKKKKKKKKKKY.','....GGGGGGGG..Y.','....GGGGGGGG..YY']
  }, NARROW = {
    santa:['........WW','.......RWW','......RRR.','....RRRRR.','...RRRRRR.','..RRRRRRR.','WWWWWWWWWW','WWWWWWWWWW'],
    witch:['.....VV....','....VVV....','....VVVV...','...VVVVV...','...VVVVVV..','..OOOOOOO..','VVVVVVVVVVV','.VVVVVVVVV.'],
    night:['W.........','WW........','.BB.......','..BBB.....','..BBBBBB..','.BBBBBBBB.','WWWWWWWWWW','WWWWWWWWWW'],
    grad:['......KK....','..KKKKKKKK..','KKKKKKKKKKKK','.KKKKKKKKKKY','..GGGGGGG..Y','..GGGGGGG.YY'],
    party:['...Y...','..YWY..','...P...','..PYP..','.PYPYP.','PYPYPYP']
  }, FIT = { reg:{size:'n',ax:16,dy:1,gl:'n'}, lub:{size:'n',ax:21,dy:1,gl:'n'}, pip:{size:'w',ax:16,dy:1,gl:'w'}, vee:{size:'n',ax:16,dy:1,gl:'w'}, mito:{size:'w',ax:16,dy:1,gl:'w'}, zip:{size:'n',ax:16,dy:4,gl:'s'}, nox:{size:'n',ax:16,dy:1,gl:'w'} };
  const OWN = {
    lub:[{label:'Bow',kind:'top',map:['.RR...RR.','RRRRrRRRR','RRRrrrRRR','RRRRrRRRR','.RR...RR.']},
         {label:'Cupid wings',kind:'wings',map:['...WWW.','.WWWWWW','WWsWWWW','.WWsWWW','..WWsWW','...WWW.']},
         {label:'Heart balloon',kind:'side',at:'rt',map:['.PP.PP.','PPPPPPP','PWPPPPP','.PPPPP.','..PPP..','...P...','...s...','..s....','..s....','...s...']}],
    pip:[{label:'Beret',kind:'top',map:['......n......','..nnnnnnnnn..','.nnnnnnnnnnn.','nnnnnnnnnnnnn','.nnnnnnnnnnn.']},
         {label:'Headphones',kind:'phones'},
         {label:'Racing flag',kind:'side',at:'r',map:['KWKW','WKWK','KWKW','s...','s...','s...','s...','s...']}],
    vee:[{label:'Two tiny party hats',kind:'twin',map:['..Y..','.YWY.','.PYP.','PYPYP']},
         {label:'Flower bumps',kind:'flowers',map:['.W.','WYW','.W.']},
         {label:'Bubble gum',kind:'gum',map:['.PPP.','PPWPP','PPPPP','.PPP.']}],
    mito:[{label:'Sweatband',kind:'band'},
         {label:'Tiny dumbbell',kind:'side',at:'rb',map:['KK.....KK','KKsssssKK','KK.....KK']},
         {label:'Protein shake',kind:'side',at:'lb',map:['.ss.','WWWW','WmmW','WmmW','WmmW','.WW.']}],
    zip:[{label:'Heart shades',kind:'hshades'},
         {label:'Trainers',kind:'shoes',map:['.RR.','RRRR','WWWW']},
         {label:'Skateboard',kind:'under',map:['.WWWWWWWWWWWW.','RRRRRRRRRRRRRR','..K........K..']}],
    nox:[{label:'Big round glasses',kind:'owlglasses'},
         {label:'Monocle',kind:'monocle'},
         {label:'Night mug',kind:'side',at:'lb',map:['.s.s...','..s.s..','YYYYY..','YYYYYdd','YYYYY.d','YYYYYdd','.ddd...']}],
    reg:[{label:'Traffic cone',kind:'top',map:['...R...','..RRR..','..WWW..','.RRRRR.','.WWWWW.','RRRRRRR']},
         {label:'Walkie-talkie',kind:'side',at:'lb',map:['..s.','..s.','KKKK','KYYK','KKKK','KssK','KssK','KKKK']},
         {label:'Stop sign',kind:'side',at:'lb',map:['.RRRR.','RRRRRR','RWWWWR','RRRRRR','.RRRR.','..ss..','..ss..','..ss..','..ss..']}]
  }, boxes = {};
  function eyePos(k){const [ey,edx]=SHAPE[k].face;return [Math.round(toN(-edx)),Math.round(toN(edx))-1,Math.round(toN(ey))];}
  function mouthPos(k){const [e1,e2]=eyePos(k);return [Math.round((e1+e2+1)/2),Math.round(toN(SHAPE[k].face[2]))];}
  function colTop(k,i){const key=k+'c'+i;if(tops[key]!=null)return tops[key];const p=raster(k,{});let t=N;for(let j=0;j<N;j++)if(p[j][i]){t=j;break;}return tops[key]=t;}
  function bbox(k){if(boxes[k])return boxes[k];const p=raster(k,{});let l=N,r=0,t=N,b=0;for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(p[j][i]){l=Math.min(l,i);r=Math.max(r,i);t=Math.min(t,j);b=Math.max(b,j);}return boxes[k]={l,r,t,b};}
  function drawGlasses(x,k,o,ox,oy){const [e1,e2,ey]=eyePos(k);const u=o.eyes==='down'?1:o.eyes==='up'?-1:0;
    if(FIT[k].gl==='s'){for(const e of [e1,e2]){const L=e-1+ox,T=ey-1+u+oy;x.fillStyle=INK;x.fillRect(L,T,4,1);x.fillRect(L,T+3,4,1);x.fillRect(L,T,1,4);x.fillRect(L+3,T,1,4);
        x.fillStyle='#E8F2FF';x.fillRect(L+1,T+1,2,2);x.fillStyle=INK;if(o.eyes==='closed'||o.eyes==='blink'||o.eyes==='happy')x.fillRect(L+1,T+2,2,1);else x.fillRect(L+1,T+1,2,2);}
      return;}
    for(const e of [e1,e2]){const L=e-2+ox,T=ey-2+u+oy;x.fillStyle='#E8F2FF';x.fillRect(L+1,T+1,4,4);x.fillStyle=INK;
      x.fillRect(L+1,T,4,1);x.fillRect(L+1,T+5,4,1);x.fillRect(L,T+1,1,4);x.fillRect(L+5,T+1,1,4);
      if(o.eyes==='happy'){x.fillRect(L+1,T+3,1,1);x.fillRect(L+2,T+2,2,1);x.fillRect(L+4,T+3,1,1);}
      else if(o.eyes==='closed'||o.eyes==='blink')x.fillRect(L+2,T+3,2,1);
      else x.fillRect(L+2,T+2,2,2);
      x.fillStyle=WHITE;if(!o.eyes||o.eyes==='down'||o.eyes==='up')x.fillRect(L+4,T+1,1,1);}
    x.fillStyle=INK;x.fillRect(e1+4+ox,ey+u+oy,e2-e1-4,1);}
  function hatAt(x,k,m,ox,oy){const F=FIT[k],h=m.length,w=m[0].length,t=headTop(k,F.ax)+F.dy;drawMap(x,m,Math.round(F.ax-w/2)+ox,t-h+2+oy,true);}
  const veeKnob=i=>{const a=i*Math.PI/4+Math.PI/8;return [Math.cos(a)*0.8,Math.sin(a)*0.8+0.04];};
  function drawOwn(x,k,it,ox,oy,behind){const b=bbox(k);
    if(behind){if(it.kind==='wings'){const p=raster(k,{}),ry=b.t+11;let L=N,R=0;for(let i=0;i<N;i++)if(p[ry][i]){L=Math.min(L,i);R=Math.max(R,i);}const y=ry-3+oy;drawMap(x,it.map,Math.max(0,L-5)+ox,y,false);drawMap(x,it.map,R-1+ox,y,false,true);}return;}
    if(it.kind==='top')hatAt(x,k,it.map,ox,oy);
    else if(it.kind==='side'){const w=it.map[0].length,h=it.map.length;
      const sx=it.at==='rt'?Math.min(W-w,b.r):it.at==='r'?b.r-1:it.at==='rb'?b.r-6:Math.max(0,b.l-2),sy=it.at==='rt'?Math.max(-TOP+1,b.t-6):it.at==='r'?b.t+8:b.b-h+(it.at==='rb'?-2:1);drawMap(x,it.map,sx+ox,sy+oy,false);}
    else if(it.kind==='hshades'){const [e1,e2,ey]=eyePos(k);const Hs=['PP.PP','PPPPP','PPPPP','.PPP.','..P..'];drawMap(x,Hs,e1-2+ox,ey-2+oy,false);drawMap(x,Hs,e2-1+ox,ey-2+oy,false);x.fillStyle=INK;x.fillRect(e1+3+ox,ey-1+oy,Math.max(1,e2-e1-4),1);}
    else if(it.kind==='shoes'){const [fx,fy]=SHAPE[k].feet;for(const sg of [-1,1])drawMap(x,it.map,Math.round(toN(fx*sg))-2+ox,Math.round(toN(fy))-1+oy,false);}
    else if(it.kind==='under'){const w=it.map[0].length;drawMap(x,it.map,Math.round(16-w/2)+ox,b.b+1+oy,false);}
    else if(it.kind==='gum'){const [mx,my]=mouthPos(k);drawMap(x,it.map,mx+1+ox,my-1+oy,false);}
    else if(it.kind==='owlglasses'||it.kind==='monocle'){const [e1,e2,ey]=eyePos(k);const cs=it.kind==='monocle'?[e2+1]:[e1,e2+1];
      for(const cx of cs)for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const d=Math.hypot(i,j);if(d>4.2&&d<5.4){x.fillStyle=it.kind==='monocle'?'#FFD34D':'#E9A93B';x.fillRect(cx+i+ox,ey+j+oy,1,1);}}
      if(it.kind==='owlglasses'){x.fillStyle='#E9A93B';x.fillRect(e1+5+ox,ey-1+oy,Math.max(1,e2+1-e1-10),1);}
      else{x.fillStyle='#FFD34D';for(let q=0;q<7;q++)x.fillRect(e2+3+ox+(q>>1),ey+5+q+oy,1,1);}}
    else if(it.kind==='twin'){for(const i of [5,6]){const [cx,cy]=veeKnob(i);drawMap(x,it.map,Math.round(toN(cx))-2+ox,Math.round(toN(cy-0.14))-3+oy,true);}}
    else if(it.kind==='flowers'){for(const i of [4,5,6,7]){const [cx,cy]=veeKnob(i);drawMap(x,it.map,Math.round(toN(cx))-1+ox,Math.round(toN(cy))-1+oy,false);}}
    else if(it.kind==='band'){const ey=eyePos(k)[2],r=ey-6,p=raster(k,{});let L=N,R=0;for(let i=0;i<N;i++)if(p[r][i]&&p[r+1][i]){L=Math.min(L,i);R=Math.max(R,i);}
      x.fillStyle=CC.R;x.fillRect(L+ox,r+oy,R-L+1,2);x.fillStyle=WHITE;x.fillRect(L+1+ox,r+oy,R-L-1,1);x.fillStyle=CC.R;x.fillRect(R+1+ox,r+1+oy,1,1);x.fillRect(R+2+ox,r+2+oy,1,1);x.fillRect(R+1+ox,r+3+oy,1,1);}
    else if(it.kind==='phones'){const [,,ey]=eyePos(k);const L=b.l-1,R=b.r-1;x.fillStyle=CC.n;
      for(let i=L+1;i<=R+1;i++){const t=Math.min(colTop(k,i),colTop(k,Math.max(0,Math.min(N-1,i))))-1;x.fillRect(i+ox,Math.max(0,t-1)+oy,1,1);}
      const cup=['PP','Pp','Pp','Pp','PP'];drawMap(x,cup,L-1+ox,ey-2+oy,false);drawMap(x,cup,R+ox,ey-2+oy,false,true);}
  }
  const glyph = (x, ox, oy, map, c) => map.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === '#') { x.fillStyle = c; x.fillRect(ox + i, oy + j, 1, 1); } }));
  const cache = {};
  const art = (k, mood, acc) => {
    acc = acc || ''; const key = k + '|' + mood + '|' + acc; if (cache[key]) return cache[key];
    const own = /^own[123]$/.test(acc) ? (OWN[k] || [])[+acc[3] - 1] || null : null;
    const o = FACE[mood] || {}, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'); if (!x) return '';
    if (own) drawOwn(x, k, own, 0, TOP, true);
    const p = raster(k, o); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (p[j][i]) { x.fillStyle = p[j][i]; x.fillRect(i, j + TOP, 1, 1); }
    if (own) drawOwn(x, k, own, 0, TOP, false);
    const hat = !own && HAT[acc] ? (FIT[k].size === 'n' && NARROW[acc]) || HAT[acc] : null;
    const S = !own && !hat && SIG[k]; if (S) drawMap(x, S.map, S.ax - Math.floor(S.map[0].length / 2), headTop(k, S.ax) - S.map.length + S.dy + TOP, true);
    if (k === 'reg') drawMap(x, ['..ss..', 'cWWWWc', 'cWKKWc', 'cWWWWc', 'cWKKWc', 'cWWWWc', 'cccccc'], 25, 18 + TOP, false); // the clipboard
    if (!own && acc === 'glasses') drawGlasses(x, k, o, 0, TOP); else if (hat) hatAt(x, k, hat, 0, TOP);
    if (o.bub) { const bx = W - 12, by = 1, bw = 11, bh = 9; x.fillStyle = WHITE; x.fillRect(bx + 1, by + 1, bw - 2, bh - 2); x.fillStyle = INK; x.fillRect(bx + 1, by, bw - 2, 1); x.fillRect(bx + 1, by + bh - 1, bw - 2, 1); x.fillRect(bx, by + 1, 1, bh - 2); x.fillRect(bx + bw - 1, by + 1, 1, bh - 2); x.fillRect(bx + 1, by + bh, 2, 1); x.fillRect(bx, by + bh + 1, 1, 1); x.fillStyle = WHITE; x.fillRect(bx + 2, by + bh - 1, 1, 1); if (o.bub === 'heart') glyph(x, bx + 3, by + 2, G.heart, PINK); else glyph(x, bx + 4, by + 2, G[o.bub], INK); }
    if (o.spark && k === 'zip') { const B = ['.##', '.#.', '##.', '.#.', '#..']; [[1, TOP + 9], [W - 13, TOP + 13]].forEach(([a, b]) => { glyph(x, a + 1, b + 1, B, '#2C8FB8'); glyph(x, a, b, B, '#7FE7FF'); }); } // Zip cheers with lightning bolts, not sparkles
    else if (o.spark) [[1, TOP + 4], [W - 4, TOP + 2], [0, TOP + 20], [W - 3, TOP + 18], [W - 12, 3]].forEach(([sx, sy], i) => { if (i % 2) return; x.fillStyle = GOLD; x.fillRect(sx + 1, sy, 1, 3); x.fillRect(sx, sy + 1, 3, 1); });
    if (o.zz) { glyph(x, W - 10, TOP - 3, G.z, '#6A7A99'); glyph(x, W - 5, TOP - 9, G.z, '#9AA7C0'); }
    return (cache[key] = cv.toDataURL());
  };
  art.own = (k) => (OWN[k] || []).map(o => o.label);
  return art;
})();

// ---------- what the buddy wears (pets brief 11d, teardown 8.22). All free. Three made for each pet ("only" and its name): the first is there
// from the start and the other two are found by using Mess (Sofia, 30 Dec 2026, "Find two per pet"; an older buddy kept all three: petFits, store.js), glasses and a
// nightcap (Free), a hat for its month (Seasonal: it turns up by itself until the student picks anything, "Nothing" included), and
// hats found by finishing things (Found: shown only once found, never lost, never a locked slot). MESS_PET_MONTH is a test hook.
const PET_HATS = { glasses: ['Glasses', 'Free'], night: ['Nightcap', 'Free'], santa: ['Santa hat', 'Seasonal'], witch: ['Witch hat', 'Seasonal'], party: ['Party hat', 'Found'], grad: ['Graduation cap', 'Found'] };
const PET_SEASON = { santa: 11, witch: 9 };
const petMonth = () => window.MESS_PET_MONTH !== undefined && window.MESS_PET_MONTH !== null ? +window.MESS_PET_MONTH : new Date().getMonth();
const petHats = () => { const f = db.pet && db.pet.hats; return Array.isArray(f) ? f.filter(h => PET_FIT[h] || (PET_HATS[h] && PET_HATS[h][1] === 'Found')) : []; };
const petHatsFound = () => petHats().filter(h => PET_HATS[h]);
// Outfits found, for every buddy at once: a first placement case with something in it, and a hundred card reviews. As with found buddies, how is never said.
const PET_FIT = {
  own2: () => (Array.isArray(db.cases) ? db.cases : []).some(c => c && typeof c === 'object' && fullCase(c) && [c.title === 'New case' ? '' : c.title, c.note, ...(db.layout || []).map(([k]) => c[k])].some(x => typeof x === 'string' && x.trim())),
  own3: () => (Array.isArray(db.cards) ? db.cards : []).reduce((a, c) => a + akReps(c), 0) >= 100
};
function petFitCheck() {
  if (SAMPLE) return []; const have = petHats(), got = Object.keys(PET_FIT).filter(h => !have.includes(h) && (() => { try { return PET_FIT[h](); } catch (e) { return false; } })());
  if (got.length) { db.pet = Object.assign({}, db.pet, { hats: [...have, ...got] }); save(); } return got;
}
function petWearList(k) {
  if (!PETS[k]) return []; const m = petMonth(), found = petHatsFound(), fits = petHats();
  return [{ id: 'none', label: 'Nothing on', tag: '' }, ...petArt.own(k).map((label, i) => ({ id: 'own' + (i + 1), label, tag: 'only ' + PETS[k].name })).filter((x, i) => !i || fits.includes(x.id)),
    ...Object.entries(PET_HATS).filter(([id, [, tag]]) => tag === 'Free' || (tag === 'Seasonal' && PET_SEASON[id] === m) || (tag === 'Found' && found.includes(id))).map(([id, [label, tag]]) => ({ id, label, tag }))];
}
// What it has on now: the student's pick if it is still on the list, or this month's hat if they have never picked.
function petAcc() {
  const p = db.pet || {}, list = petWearList(p.kind); if (typeof p.acc === 'string') return list.some(x => x.id === p.acc) && p.acc !== 'none' ? p.acc : '';
  const s = list.find(x => x.tag === 'Seasonal'); return s ? s.id : '';
}
// The graduation cap (Sofia 8 Dec, her pick: every story in Mess): each story read to its last step, with its Check yourself all
// right last time (a story with no questions only has to be read). Stories carry no year, so it is all of them. It gets
// harder as stories are added, but a cap once found is kept.
function petStoriesDone() {
  if (typeof STORY !== 'object' || !STORY || typeof storySteps !== 'function') return false;
  const at = db.storyAt && typeof db.storyAt === 'object' ? db.storyAt : {}, done = db.storyRead && typeof db.storyRead === 'object' ? db.storyRead : {}, all = Object.keys(STORY); if (!all.length) return false;
  // read = noted as read to the end (db.storyRead, kept when the student scrolls back up), or sitting at its last step now
  return all.every(n => { const len = storySteps(STORY[n]).length; if (!(len > 0 && (done[n] === true || (Number.isInteger(at[n]) && at[n] >= len - 1)))) return false; return (typeof endItems === 'function' ? endItems(n) : []).every(x => { const l = itemLast(n, x.id); return l && l.ok; }); });
}
function petGradCheck() {
  if (!petOn() || petHatsFound().includes('grad')) return ''; let ok = false; try { ok = petStoriesDone(); } catch (e) { return ''; } if (!ok) return '';
  db.pet.hats = [...petHats(), 'grad']; save(); return petName() + ' found a graduation cap. Every story in Mess, start to finish. It is on the You page.';
}
// Found hats. The party hat turns up once the exam date the buddy knows has passed. Said once, kept for good.
function petHatCheck() {
  if (!petOn() || typeof petExamDay !== 'function') return; const d = petExamDay(); if (!d || d - Date.now() > 0 || petHatsFound().includes('party')) return;
  db.pet.hats = [...petHats(), 'party']; save(); toast(petName() + ' found a party hat. Exams are over; it seemed right. It is on the You page.');
}
// A pet picture. scale is a whole number (pixel art only scales cleanly that way); the picture is 42×47 at 1×.
// The pet is decoration: what it says is always in text beside it, so the image itself is hidden from screen readers.
function petImg(kind, mood, scale, cls) {
  if (!PETS[kind]) return ''; mood = PET_MOODS.includes(mood) ? mood : 'idle'; scale = Math.max(1, Math.round(scale || 1));
  const src = petArt(kind, mood, typeof db === 'object' && db && db.pet && db.pet.kind === kind && petOn() ? petAcc() : ''); if (!src) return '';
  return `<img class="pet${cls ? ' ' + cls : ''}${petStill() ? ' still' : ''}" src="${src}" width="${42 * scale}" height="${47 * scale}" alt="" aria-hidden="true" data-pet="${kind}" data-mood="${mood}" draggable="false">`;
}

// ---------- tucking away: after a while with no input, or on "Hide me for now", the buddy leaves its corner: a small sleeping head peeks
// over the tab bar (the bottom of the screen on a computer) with no circle round it, and stops moving (Sofia, 7 Dec 17:20).
// A tap, a key or a reminder brings it back. MESS_PET_IDLE (ms) is a test hook, like MESS_MAIL_WAIT.
let petIdleT = 0;
const petIdleMs = () => Number(window.MESS_PET_IDLE) || 120000;
function petWake() {
  clearTimeout(petIdleT); if (!petOn()) return;
  if (ui.petTucked && !ui.petAway) { ui.petTucked = false; petCorner(); }
  petHatCheck();
  petIdleT = setTimeout(() => { if (!petOn() || ui.askOpen || ui.tour || (typeof pfDesk === 'function' && pfDesk()) /* it is studying, not dozing */) return petWake(); ui.petTucked = true; petCorner(); petPeek(); }, petIdleMs());
}
// Reading is not idling (Sofia, 23 Dec 2026: "i cnat see my pet" on a long story): a scroll keeps the buddy awake, looked at once every few seconds.
let petScrollAt = 0;
if (typeof addEventListener === 'function') addEventListener('scroll', () => { if (ui.petAway || (!ui.petTucked && Date.now() - petScrollAt < 3000)) return; petScrollAt = Date.now(); petWake(); }, { passive: true, capture: true });
// Redraw only the corner button's picture, so tucking never re-renders the page under the student.
const petAskLabel = (tuck) => tuck ? petName() + ' is asleep: tap to wake' : petName() + ', your buddy: find things, show you round, or help with this page';
// The head rises once as the buddy settles down to sleep, not on every redraw after that.
function petPeek() { const b = document.querySelector('.ask.askpet.tucked'); if (!b) return; b.classList.add('peeking'); setTimeout(() => b.classList.remove('peeking'), 400); }
function petCorner() { const b = document.querySelector('.ask.askpet'); if (!b) return; const tuck = ui.petTucked || ui.petAway; b.classList.toggle('tucked', !!tuck); if (!ui.askOpen) { b.setAttribute('aria-label', petAskLabel(tuck)); b.title = petAskLabel(tuck); } const i = b.querySelector('img.pet'); if (i) { const m = tuck ? 'sleep' : 'idle'; if (i.dataset.mood !== m) i.outerHTML = petImg(db.pet.kind, m, 1); } }
if (typeof addEventListener === 'function') ['pointerdown', 'keydown'].forEach(e => addEventListener(e, () => { if (!ui.petAway) petWake(); }, { passive: true, capture: true }));

// ---------- picking and turning off (Me › Your buddy is a later job; these are the parts the first run and Me need now)
Object.assign(act, {
  petpick: (k) => { if (!petMine().includes(k)) return; if (petOn() && db.pet.kind === k) { petTap(); return; } ui.petTaps = []; ui.petTrick = 0; clearTimeout(ui.petTrickT); /* taps and a trick belong to the buddy they were for */ db.pet = Object.assign({}, db.pet || {}, { found: petFound(), on: true, kind: k }); save(); if (ui.page === 'Profile') toast(PETS[k] ? PETS[k].name + ' is your buddy now. Tap ' + PETS[k].name + ' in the corner any time.' : ''); render(); petWake(); },
  petoff: () => { if (!petOn()) return; db.pet = Object.assign({}, db.pet || {}, { on: false }); ui.petAway = false; ui.petTucked = false; save(); if (ui.page !== 'Profile') toast('Buddy turned off. The ? is back in the corner, and does the same things.'); render(); if (ui.page === 'Profile') { const b = document.querySelector('.sbnone'); if (b) b.focus({ preventScroll: true }); } },
  pettuck: () => { ui.petAway = true; ui.askOpen = false; render(); petPeek(); const b = askEl(); if (b) b.focus({ preventScroll: true }); toast(petName() + ' is napping ' + (phHome() ? 'beside your name' : isPhone() ? 'behind the tabs' : 'at the bottom of the screen') + '. Tap to wake.'); }, // "Hide me for now": the buddy leaves its corner; only a small sleeping head shows
  petwearstep: (v) => { if (!petOn()) return; const list = petWearList(db.pet.kind), cur = petAcc() || 'none', i = Math.max(0, list.findIndex(x => x.id === cur)), it = list[(i + (+v < 0 ? -1 : 1) + list.length) % list.length]; if (!it) return; act.petwear(it.id); const b = document.querySelector('.bwarr[data-v="' + (+v < 0 ? -1 : 1) + '"]'); if (b) try { b.focus({ preventScroll: true }); } catch (e) { } },
  petwear: (v) => { if (!petOn()) return; const it = petWearList(db.pet.kind).find(x => x.id === v); if (!it) return; db.pet = Object.assign({}, db.pet, { acc: it.id }); ui.wearHop = it.id; save(); render(); },
  petstill: () => { db.pet = Object.assign({}, db.pet || {}, { still: !(db.pet && db.pet.still) }); save(); render(); const b = document.querySelector('[data-a="petstill"]'); if (b) b.focus({ preventScroll: true }); }
});

// ---------- drag the buddy (pets brief round 5 item 6, teardown 8.15; the tour says "Drag me anywhere"). Press and move it:
// it follows the finger or mouse, lets go at the nearest side, and stays there (db.pet.pos = { left, up }: which side, and
// how far above its corner). Arrow keys do the same when it has focus. A press that does not move is still a tap. Not
// while its chat is open, during the tour (except the tour's own buddy stop), or when it is hidden. boot.js askDodge() places it and still steps it off
// anything it would cover.
const petSpot = () => { const p = typeof db === 'object' && db && db.pet && db.pet.pos; return p && typeof p === 'object' && Number.isFinite(p.up) ? { left: p.left === true, up: Math.max(0, Math.min(5000, Math.round(p.up))) } : null; };
function petSpotSet(left, up) { db.pet = Object.assign({}, db.pet, { pos: { left: !!left, up: Math.max(0, Math.round(up)) } }); save(); }
let petDrag = null;
if (typeof document !== 'undefined') {
  const corner = (b) => { const t = b.style.transform, tr = b.style.transition; b.style.transition = 'none'; b.style.transform = ''; const r = b.getBoundingClientRect(); b.style.transform = t; b.offsetWidth; b.style.transition = tr; return r; }; // where it sits with nothing moving it
  const onStop = () => ui.tour && typeof TOUR !== 'undefined' && TOUR[ui.tour.i] && TOUR[ui.tour.i].id === 'buddy'; // the tour's own buddy stop says "Drag me anywhere", so there it works
  const settle = () => { if (typeof askDodge === 'function') askDodge(); if (typeof lhWax === 'function') lhWax(); if (ui.tour && typeof tourPlace === 'function') { tourPlace(); setTimeout(tourPlace, 260); } }; // the tour's ring follows the buddy
  const may = () => petOn() && !ui.askOpen && !ui.petAway && !ui.petTucked && (!ui.tour || onStop());
  document.addEventListener('pointerdown', (e) => { if (petDrag && petDrag.on) return; /* a second finger does not end the drag */ petDrag = null; let b = e.target && e.target.closest ? e.target.closest('.ask.askpet') : null, tour = false; if (!b && onStop() && e.target && e.target.id === 'tour') { const k = document.querySelector('.ask.askpet'), q = k && k.getBoundingClientRect(); if (q && e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom) { b = k; tour = true; } } /* the tour's sheet lies over the buddy: a press on the buddy through it still picks it up */ if (!b || !may() || (e.pointerType === 'mouse' && e.button)) return; const r = b.getBoundingClientRect(); petDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, ox: e.clientX - r.left, oy: e.clientY - r.top, on: false, tour }; });
  document.addEventListener('pointermove', (e) => {
    const d = petDrag; if (!d || e.pointerId !== d.id) return; const b = document.querySelector('.ask.askpet'); if (!b || !may()) { petDrag = null; return; }
    if (!d.on) { if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) return; d.on = true; if (typeof lhUndock === 'function') lhUndock(b); /* out of the header on a laptop's Home */ d.base = corner(b); } // under 8px is a wobbly tap
    b.classList.add('dragging'); const vw = document.documentElement.clientWidth || innerWidth, x = Math.max(4, Math.min(vw - d.base.width - 4, e.clientX - d.ox)), y = Math.max(8, Math.min(d.base.top, e.clientY - d.oy));
    d.dx = d.base.left - x; d.dy = d.base.top - y; b.style.transform = `translate(${-d.dx}px, ${-d.dy}px)`; e.preventDefault();
  }, { passive: false });
  const drop = (e, keep) => {
    const d = petDrag; if (!d || e.pointerId !== d.id) return; petDrag = null; if (!d.on) return; const b = document.querySelector('.ask.askpet'); if (b) b.classList.remove('dragging'); if (b && typeof lhRedock === 'function' && lhRedock(b, keep)) return settle();
    if (keep && b) { const vw = document.documentElement.clientWidth || innerWidth; petSpotSet(d.base.left - d.dx + d.base.width / 2 < vw / 2, d.dy); ui.askD = [d.dx, d.dy]; ui.eatClick = Date.now(); /* the click that ends a drag is not a tap */ }
    settle();
  };
  document.addEventListener('touchmove', (e) => { if (petDrag && (petDrag.on || petDrag.tour) && e.cancelable) e.preventDefault(); }, { passive: false }); // the finger is moving the buddy, not the page: no scroll and no fling, so the next tap is not swallowed as "stopping a fling"
  document.addEventListener('pointerup', (e) => drop(e, true)); document.addEventListener('pointercancel', (e) => drop(e, false));
  document.addEventListener('keydown', (e) => {
    const b = e.target && e.target.closest ? e.target.closest('.ask.askpet') : null; if (!b || !may() || e.altKey || e.ctrlKey || e.metaKey || !/^Arrow(Up|Down|Left|Right)$/.test(e.key)) return; e.preventDefault(); if (typeof lhUndock === 'function') { lhUndock(b); b.focus({ preventScroll: true }); if (typeof lhRedock === 'function') lhRedock(b, false); }
    const s = petSpot() || { left: false, up: (ui.askD || [0, 0])[1] }, top = corner(b).top - 8;
    petSpotSet(e.key === 'ArrowLeft' ? true : e.key === 'ArrowRight' ? false : s.left, Math.max(0, Math.min(top, s.up + (e.key === 'ArrowUp' ? 52 : e.key === 'ArrowDown' ? -52 : 0)))); settle();
  });
}
// ---------- secret tricks (pets brief 11c, teardown 8.13): five quick taps on your own buddy in Me and it does its one trick for
// about two seconds, with one line. No reward, nothing saved, never mentioned anywhere. Holding still: the face and the line only.
const PET_TRICK = { lub: 'Racing. Could be you, could be the coffee.', zip: 'That was the fast version. There is no slow version.', nox: 'Fine. That was a trick. Tell no one.', vee: 'Achoo. Excuse me. Entirely on purpose.', mito: 'Personal best. Nobody was timing it, but still.', pip: 'Full lap. I would do another, but you would get dizzy.', reg: 'That was a drill. Return to your seats.' };
const PET_TRICK_TAPS = 5, PET_TRICK_IN = 1600, PET_TRICK_MS = 2200;
const petTrickOn = () => !!(ui.petTrick && ui.petTrick > Date.now());
function petTap() {
  const now = Date.now(); if (petTrickOn()) return;
  ui.petTaps = [...(ui.petTaps || []).filter(t => now - t < PET_TRICK_IN), now]; if (ui.petTaps.length < PET_TRICK_TAPS) return;
  ui.petTaps = []; ui.petTrick = now + PET_TRICK_MS; render(); petTrickFocus();
  ui.petTrickT = setTimeout(() => { ui.petTrick = 0; if (ui.page !== 'Profile') return; const im = document.querySelector('.sbpets .sbpet[aria-pressed="true"] img.pet'), ln = document.getElementById('pettrick'); if (im && petOn()) im.outerHTML = petImg(db.pet.kind, 'hello', 1); if (ln) ln.remove(); /* only the picture and the line change back: nothing else in You is redrawn, so an open fold or a field being typed in is left alone */ }, PET_TRICK_MS);
}
const petTrickFocus = () => { const b = document.querySelector('.sbpets .sbpet[aria-pressed="true"]'); if (b) try { b.focus({ preventScroll: true }); } catch (e) { } };
// The big buddy and what it has on. 15 Dec 2026 (Sofia: "we don't need loads of pictures of them below with different hats on"): one buddy, two
// arrows. 30 Dec 2026 (her pick, "Tidy page"): its name and outfit under it, and no dots.
function petWearRow() {
  const k = db.pet.kind, cur = petAcc() || 'none', list = petWearList(k), on = list.find(x => x.id === cur) || list[0], hop = ui.wearHop === cur; ui.wearHop = '';
  const arr = (d, lab, path) => `<button class="bwarr" data-a="petwearstep" data-v="${d}" aria-label="${lab} outfit" title="${lab} outfit"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg></button>`;
  return `<div class="bwear2" id="bwearwrap" role="group" aria-label="${PETS[k].name}, and what it wears"><div class="bwrow">${arr(-1, 'Previous', 'M15 5l-7 7 7 7')}<div class="bwstage"><img class="bwbig${hop && !petStill() ? ' hop' : ''}" src="${petArt(k, 'idle', on.id === 'none' ? '' : on.id)}" width="126" height="141" alt=""></div>${arr(1, 'Next', 'M9 5l7 7-7 7')}</div><b class="bwwho">${PETS[k].name}</b><p class="bwname" aria-live="polite">${esc(on.label)}${on.tag ? `<small>${esc(on.tag)}</small>` : ''}</p></div>`;
}
// A row of the page: what it is, how it is set, and what opens under it.
const petSet = (id, open, name, now, body) => `<details class="bset" id="${id}"${open ? ' open' : ''}><summary><span>${name}</span><em>${now}</em><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></summary><div class="bsetb">${body}</div></details>`;

// You › Your buddy: the buddy, who else could sit there (or no one), and four plain rows.
function buddyRow() {
  petFindCheck();
  const on = petOn(), k = on ? db.pet.kind : null, still = on && !!db.pet.still;
  return `<section class="pfbuddy" aria-labelledby="buddyh"><h2 id="buddyh">Your buddy</h2>${on ? petWearRow() : '<p class="m bwnone">No buddy. The ? does the same things.</p>'}${on && petTrickOn() ? `<p class="s pettrick" id="pettrick" role="status">${esc(PET_TRICK[k] || '')}</p>` : ''}<div class="row sbpets" role="group" aria-label="Pick a buddy">${petMine().map(q => `<button class="sbpet sm" data-a="petpick" data-v="${q}" aria-pressed="${k === q}" aria-label="${PETS[q].name}, ${PETS[q].what}">${k === q && petTrickOn() ? petImg(q, 'cheer', 1, 'trick trick-' + q) : petImg(q, k === q ? 'hello' : 'idle', 1)}<b>${PETS[q].name}</b></button>`).join('')}${PET_ORDER.filter(q => !petMine().includes(q)).map(q => `<span class="sbpet sm sbq3" aria-hidden="true">${petImg(q, 'idle', 1, 'shadow')}<b>?</b></span>`).join('')}<button class="sbpet sm sbnone" data-a="petoff" aria-pressed="${!on}" aria-label="No one, no buddy"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/></svg><b>No one</b></button></div>${on ? (typeof petChatRow === 'function' ? petChatRow() : '') + `<button class="bset" data-a="petstill" aria-pressed="${still}"><span>Keep ${PETS[k].name} still</span><em>${still ? 'On' : 'Off'}</em></button>` : ''}${typeof prRow === 'function' ? prRow() : ''}${typeof petKnowRow === 'function' ? petKnowRow() : ''}</section>`;
}

// ---------- the loading pet (pets brief 11a, teardown 8.13): on a wait that can pass a second the buddy walks a thin line
// beside the wait's own words; after five seconds it tumbles along it in quarter turns and says one dry line.
// The wait's words stay as they are and are what a screen reader hears. Holding still: no walk, no tumble, the line still shows.
// No buddy: nothing. A wait keeps its clock across redraws by its key. MESS_PET_WAIT (ms) is a test hook, like MESS_PET_IDLE.
const PET_WAIT_SAY = { lub: 'Big one. Hang on, I have it.', zip: 'Slower than I would like. Still on it.', nox: 'A long one. I have sat through worse.', vee: 'Still going. The big ones take a minute.', mito: 'Long set. Pacing myself.', pip: 'Taking the scenic route. Nearly round.', reg: 'Still going. Everyone is remaining calm.' };
const PET_WAITS = {}, PET_WAIT_LINE = {}; let petWaitT = 0;
// Beat runner (petgame.js) comes in after the first screen, so opening Mess never waits for a game. Tapped before that, it opens once it is here.
let PG_LOAD = null;
const petGameLoad = () => PG_LOAD = PG_LOAD || loadScript('js/petgame.js', () => typeof petGameOpen === 'function').catch((e) => { PG_LOAD = null; throw e; });
Object.assign(act, { petgame: (v) => typeof petGameOpen === 'function' ? petGameOpen(v) : petGameLoad().then(() => petGameOpen(v), () => toast('Beat runner could not load. Check your connection and tap it again.')) }); addEventListener('load', () => petGameLoad().catch(() => {}));
const petWaitMs = () => Number(window.MESS_PET_WAIT) || 5000;
function petWaitTick() {
  for (const k of Object.keys(PET_WAITS)) {
    const el = document.querySelector('.petwait[data-petwait="' + k + '"]');
    if (!el) { delete PET_WAITS[k]; delete PET_WAIT_LINE[k]; continue; }
    const el2 = Date.now() - PET_WAITS[k]; if ((!el.classList.contains('late') && el2 >= petWaitMs()) || (!el.classList.contains('offer') && typeof petGameMs === 'function' && el2 >= petGameMs())) { const d = document.createElement('div'); d.innerHTML = petWait(k); if (d.firstChild) el.replaceWith(d.firstChild); }
  }
  if (!Object.keys(PET_WAITS).length) { clearInterval(petWaitT); petWaitT = 0; }
}
function petWait(key, say) {
  if (!petOn()) return '';
  const now = Date.now(), t0 = PET_WAITS[key] = PET_WAITS[key] || now, late = now - t0 >= petWaitMs(), still = petStill(), offer = typeof petGameMs === 'function' && now - t0 >= petGameMs();
  if (say) PET_WAIT_LINE[key] = say; else say = PET_WAIT_LINE[key] || '';
  if (!petWaitT) petWaitT = setInterval(petWaitTick, Math.min(400, Math.max(60, petWaitMs() / 4)));
  const line = late ? PET_WAIT_SAY[db.pet.kind] || PET_WAIT_SAY.lub : say;
  return `<span class="petwait${late ? ' late' : ''}${offer ? ' offer' : ''}${still ? ' still' : ''}" data-petwait="${esc(key)}" style="--pw:-${now - t0}ms"><span class="pwtrack" aria-hidden="true"><span class="pwpet">${petImg(db.pet.kind, late && still ? 'ask' : 'idle', 1)}</span></span>${line ? `<span class="pwsay">${esc(line)}</span>` : ''}${offer ? `<button type="button" class="tlink s pwplay" data-a="petgame" data-v="${esc(key)}">Play while you wait</button>` : ''}</span>`;
}
