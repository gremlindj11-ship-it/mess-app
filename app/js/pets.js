// Mess · pets.js · The study buddy: six pixel pets (Soft, 32×32), their emotes, the corner buddy that replaces the ?, and tucking away.
// Design: claude/pets-teardown.md section 8 and claude/pets-brief.md (Sofia, 6 Dec). Lines are personality only, never what an organ or
// drug does (that would be a clinical statement). No sad states: the moods are idle, hello, ask, cheer and sleep, and nothing else.

const PET_ORDER = ['lub', 'zip', 'nox', 'vee', 'mito', 'pip']; // 7 Dec 17:42, pets teardown 8.21: Sofia's three to pick are Lub, Zip and Nox; Vee, Mito and Rollo are found later and show only as grey ? shapes in Me
const PET_FIRST = 3; // the starters. Finding the other three comes with the pets extras; until then only starters can be picked.
// A buddy once had is never lost: Vee could be picked until 7 Dec, so a student who has Vee keeps Vee (and can go back to it after trying another).
const petFound = () => { const p = (typeof db === 'object' && db && db.pet) || {}; return [...new Set([...(Array.isArray(p.found) ? p.found : []), ...(p.kind === 'vee' ? ['vee'] : [])])].filter(k => k === 'vee'); };
const petMine = () => [...PET_ORDER.slice(0, PET_FIRST), ...petFound()];
const PET_MOODS = ['idle', 'hello', 'ask', 'cheer', 'sleep'];
// Personality only (pets brief round 5): never what an organ or cell does, which would be a clinical statement.
const PETS = {
  lub: { name: 'Lub', what: 'a heart', blurb: 'Sweet. Cheers you on, always.' },
  pip: { name: 'Rollo', what: 'a red blood cell', blurb: 'Daredevil. Zero brakes.' },
  nox: { name: 'Nox', what: 'a sleepy night owl', blurb: 'Moody. Up all night. Judges you, kindly.' },
  vee: { name: 'Vee', what: 'a friendly virus', blurb: 'Cheeky. Good vibes only.' },
  mito: { name: 'Mito', what: 'a mitochondrion', blurb: 'Hype. Every set is a workout.' },
  zip: { name: 'Zip', what: 'a neuron', blurb: 'Quick. Thoughts go zip.' }
};
// Each pet's card and voice (pets teardown 8.17 to 8.20; onboarding brief v10). Personality only, never facts. Tone: adult med students.
const PET_CARD = {
  lub: { likes: 'You. Finished sets. Long walks around the body.', dislikes: 'Rom-coms. Too much pressure.' },
  zip: { likes: 'Speed rounds. Snacks. Doing three things at once.', dislikes: 'Loading bars. Waiting. Waiting is the worst.' },
  vee: { likes: 'Spreading good vibes. Crowded lecture halls.', dislikes: 'Hand gel.' },
  nox: { likes: '2am. Silence. Your company (don’t tell anyone).', dislikes: 'Mornings. Small talk. Mornings again.' },
  mito: { likes: 'Reps. More reps.', dislikes: 'Skipping warm-ups.' },
  pip: { likes: 'Downhills. Tight corners.', dislikes: 'Traffic jams.' }
};
// The light colour of each pet, for the iris and the screen behind its first words.
const PET_TINT = { lub: '#FFC2D3', zip: '#FFF0B0', vee: '#E7DCFF', nox: '#D9D4F0', mito: '#FFD2B0', pip: '#FF8A8A' };
const PET_VOICE = {
  lub: { hello: "Hi! You make my heart skip a beat. In a healthy way.", intro: "I'll keep this brief. Unlike your last lecture.", picks: "{name}. Lovely. Three questions, no wrong answers. Unlike the rest of this year.", offer: "Tour, {name}? Six stops. Shorter than any \"quick question\" on a ward round.", extra: "A few extras, {name}. All optional. I'm not needy. I just beat all day for you.", skip: 'Fine by me. Tap me any time if you get lost.' },
  zip: { hello: "Zip! Hi! Hello! Hi! Sorry, signals crossed.", intro: "Fair warning: I have the attention span of a… sorry, what were we doing?", picks: "{name}! Locked in. Three quick questions before I forget I asked.", offer: "Tour, {name}? Six stops. I'll try not to skip any. No promises.", extra: "Extras. All optional. Do them now while I've still got your attention. Or mine.", skip: 'Fine by me. Tap me any time if you get lost.' },
  nox: { hello: "Nox. …Hey. Don’t make it weird.", intro: "I do my best work after midnight. So will you, apparently.", picks: "{name}. Noted. Three questions. Answer honestly. I can tell.", offer: "Tour, {name}. Six stops. I'll keep the enthusiasm to a minimum.", extra: "Extras. All optional. Like sleep, apparently.", skip: 'Fine by me. Tap me any time if you get lost.' },
  vee: { hello: "Heh. Vee. Relax, I’m only contagious with good vibes.", intro: "I'm told I grow on people. Let's find out.", picks: "{name}. Noted. Three questions. I'm nosy, not a data broker.", offer: "Tour, {name}? Six stops. Exposure is the best teacher. Ask my whole family.", extra: "Extras, {name}. No pressure. Okay, a tiny bit of peer pressure.", skip: 'Fine by me. Tap me any time if you get lost.' }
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
  const Z = { heart: ['#FF7FA3','#E2557F','#FFC2D3','#B23A62'], cell: ['#E8454F','#C22E3B','#FF8A8A','#8E1F2C'], cellin: ['#C93A46','#B02A36','#E8656C','#8E1F2C'], virus: ['#C3A8FF','#9A7BE8','#E7DCFF','#6A4BB8'], knob: ['#FFB3D9','#F08DB4','#FFE0EF','#6A4BB8'], mito: ['#FFA46B','#E9804A','#FFD2B0','#B5582A'], neuron: ['#FFD93D','#F2A818','#FFF4B8','#9A5E0A'], owl: ['#4E4C82','#3B3970','#6E6CA6','#1E1D40'], owlf: ['#ECE8F8','#D3CDEB','#FFFFFF','#1E1D40'], owlb: ['#8E89C2','#7570AB','#AFAADA','#1E1D40'] };
  const DEND = [-160,-130,-104,-76,-50,-20].map(d=>[Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)]);
  // Each pet has its own face: eye dot|shiny|round|half|heavy, mouth smile|cat|grin|wide|smirk|beak, brow flat|fierce.
  const SHAPE = {
    lub: {feet:null,fz:'heart',face:[0.02,0.3,0.2],eye:'shiny',mouth:'smile', shape:(x,y,s)=>{x/=s;y=(y-0.1)/s; if(el(x,y,0,-0.78,0.1,0.2))return null; if(el(x,y,-0.42,-0.36,0.46,0.46)||el(x,y,0.42,-0.36,0.46,0.46))return 'heart'; if(y>=-0.2&&y<=0.56&&Math.abs(x)<=(0.66-y)*1.06)return 'heart'; if(el(x,y,0,0.5,0.16,0.1))return 'heart';return null;}},
    pip: {feet:[0.36,0.82],fz:'cell',face:[-0.06,0.3,0.14],eye:'round',mouth:'smile', shape:(x,y)=>{if(!el(x,y,0,0.02,0.86,0.74))return null;return el(x,y,0,0.04,0.5,0.4)?'cellin':'cell';}},
    vee: {feet:null,face:[0.02,0.26,0.2],eye:'dot',mouth:'cat', shape:(x,y)=>{if(el(x,y,0,0.04,0.58,0.58))return 'virus'; for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8,c=Math.cos(a),s=Math.sin(a); if(el(x,y,c*0.8,s*0.8+0.04,0.14,0.14))return 'knob'; const t=x*c+(y-0.04)*s,d=Math.abs(-x*s+(y-0.04)*c); if(t>0.5&&t<0.72&&d<0.05)return 'virus';} return null;}},
    mito: {feet:[0.3,0.72],fz:'mito',face:[0.02,0.24,0.22],eye:'round',mouth:'wide',brow:'fierce', shape:(x,y,s,o)=>{if(el(x,y,0,0.05,0.86,0.62))return 'mito'; const ax=Math.abs(x); if(o&&o.flex){if(el(ax,y,0.9,-0.12,0.13,0.2)||el(ax,y,0.98,-0.28,0.14,0.15)||el(ax,y,0.86,-0.56,0.12,0.12))return 'mito';} else if(el(ax,y,0.9,0.22,0.12,0.2))return 'mito'; return null;}},
    zip: {feet:[0.24,0.8],fz:'neuron',face:[0.22,0.22,0.44],eye:'shiny',mouth:'grin',brow:'fierce',noBlush:1, shape:(x,y)=>{if(el(x,y,0,0.3,0.56,0.5))return 'neuron'; for(const [c,s] of DEND){const t=x*c+(y-0.3)*s,d=Math.abs(-x*s+(y-0.3)*c);if(t>0.3&&t<0.98&&d<0.16*(0.98-t)/0.68)return 'neuron';} return null;}},
    nox: {feet:[0.24,0.9],fz:'owl',face:[-0.06,0.3,0.12],eye:'heavy',lid:'#B9B2DB',mouth:'beak',noBlush:1, shape:(x,y)=>{for(const sg of [-1,1])if(tri(x*sg,y,[0.2,-0.52],[0.62,-0.4],[0.62,-0.95]))return 'owl'; if(!el(x,y,0,0.1,0.74,0.8))return null; if(el(x,y,-0.3,-0.06,0.3,0.28)||el(x,y,0.3,-0.06,0.3,0.28))return 'owlf'; if(el(x,y,0,0.5,0.4,0.34))return 'owlb'; if(el(x,y,-0.72,0.2,0.1,0.38)||el(x,y,0.72,0.2,0.1,0.38))return 'owl';return 'owl';}},
  };
  const SHINE = { lub: [-0.52,-0.34], pip: [-0.5,-0.36], vee: [-0.3,-0.3], mito: [-0.5,-0.3], zip: [-0.28,0.08], nox: [-0.45,0.3] };
  const FACE = { idle: {}, hello: { bub: 'heart', mouth: 'open' }, ask: { bub: '?', eyes: 'up', mouth: 'flat' }, cheer: { eyes: 'happy', mouth: 'open', spark: 1 }, sleep: { eyes: 'closed', mouth: 'flat', zz: 1 } };
  const G = { '?': ['##.', '..#', '.#.', '...', '.#.'], heart: ['.#.#.', '#####', '#####', '.###.', '..#..'], z: ['####', '..#.', '.#..', '####'] };
  const toN = (v) => (v / M + 1) / 2 * N - 0.5;
  // signature bits drawn over the sprite: Rollo's racing goggles, pushed up
  const CC = { K: '#0E1B33', b: '#CFE6FF', W: '#FFFFFF' }, SIG = { pip:{ax:16,dy:3,map:['KKbbKKKbbKK','KbWbbKbWbbK','.KbbK.KbbK.']} }, tops = {};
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
    if(k==='zip'){for(let y=0;y<N;y++)for(let x=0;x<N;x++){const nx=((x+0.5)/N*2-1)*M,ny=((y+0.5)/N*2-1)*M;if(g[y][x]==='neuron'&&ny<-0.2&&nx>-0.16&&nx<0.02&&out[y][x]!==Z.neuron[3])out[y][x]=ny<-0.45?'#9FEFFF':'#5EDCFF';}}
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
  const glyph = (x, ox, oy, map, c) => map.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === '#') { x.fillStyle = c; x.fillRect(ox + i, oy + j, 1, 1); } }));
  const cache = {};
  return (k, mood) => {
    const key = k + '|' + mood; if (cache[key]) return cache[key];
    const o = FACE[mood] || {}, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'); if (!x) return '';
    const p = raster(k, o); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (p[j][i]) { x.fillStyle = p[j][i]; x.fillRect(i, j + TOP, 1, 1); }
    const S = SIG[k]; if (S) drawMap(x, S.map, S.ax - Math.floor(S.map[0].length / 2), headTop(k, S.ax) - S.map.length + S.dy + TOP, true);
    if (o.bub) { const bx = W - 12, by = 1, bw = 11, bh = 9; x.fillStyle = WHITE; x.fillRect(bx + 1, by + 1, bw - 2, bh - 2); x.fillStyle = INK; x.fillRect(bx + 1, by, bw - 2, 1); x.fillRect(bx + 1, by + bh - 1, bw - 2, 1); x.fillRect(bx, by + 1, 1, bh - 2); x.fillRect(bx + bw - 1, by + 1, 1, bh - 2); x.fillRect(bx + 1, by + bh, 2, 1); x.fillRect(bx, by + bh + 1, 1, 1); x.fillStyle = WHITE; x.fillRect(bx + 2, by + bh - 1, 1, 1); if (o.bub === 'heart') glyph(x, bx + 3, by + 2, G.heart, PINK); else glyph(x, bx + 4, by + 2, G[o.bub], INK); }
    if (o.spark) [[1, TOP + 4], [W - 4, TOP + 2], [0, TOP + 20], [W - 3, TOP + 18], [W - 12, 3]].forEach(([sx, sy], i) => { if (i % 2) return; x.fillStyle = GOLD; x.fillRect(sx + 1, sy, 1, 3); x.fillRect(sx, sy + 1, 3, 1); });
    if (o.zz) { glyph(x, W - 10, TOP - 3, G.z, '#6A7A99'); glyph(x, W - 5, TOP - 9, G.z, '#9AA7C0'); }
    return (cache[key] = cv.toDataURL());
  };
})();
// A pet picture. scale is a whole number (pixel art only scales cleanly that way); the picture is 42×47 at 1×.
// The pet is decoration: what it says is always in text beside it, so the image itself is hidden from screen readers.
function petImg(kind, mood, scale, cls) {
  if (!PETS[kind]) return ''; mood = PET_MOODS.includes(mood) ? mood : 'idle'; scale = Math.max(1, Math.round(scale || 1));
  const src = petArt(kind, mood); if (!src) return '';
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
  petIdleT = setTimeout(() => { if (!petOn() || ui.askOpen || ui.tour) return petWake(); ui.petTucked = true; petCorner(); petPeek(); }, petIdleMs());
}
// Redraw only the corner button's picture, so tucking never re-renders the page under the student.
const petAskLabel = (tuck) => tuck ? petName() + ' is asleep: tap to wake' : petName() + ', your buddy: find things, show you round, or help with this page';
// The head rises once as the buddy settles down to sleep, not on every redraw after that.
function petPeek() { const b = document.querySelector('.ask.askpet.tucked'); if (!b) return; b.classList.add('peeking'); setTimeout(() => b.classList.remove('peeking'), 400); }
function petCorner() { const b = document.querySelector('.ask.askpet'); if (!b) return; const tuck = ui.petTucked || ui.petAway; b.classList.toggle('tucked', !!tuck); if (!ui.askOpen) { b.setAttribute('aria-label', petAskLabel(tuck)); b.title = petAskLabel(tuck); } const i = b.querySelector('img.pet'); if (i) { const m = tuck ? 'sleep' : 'idle'; if (i.dataset.mood !== m) i.outerHTML = petImg(db.pet.kind, m, 1); } }
if (typeof addEventListener === 'function') ['pointerdown', 'keydown'].forEach(e => addEventListener(e, () => { if (!ui.petAway) petWake(); }, { passive: true, capture: true }));

// ---------- picking and turning off (Me › Your buddy is a later job; these are the parts the first run and Me need now)
Object.assign(act, {
  petpick: (k) => { if (!petMine().includes(k)) return; db.pet = Object.assign({}, db.pet || {}, { found: petFound(), on: true, kind: k }); save(); if (ui.page === 'Profile') toast(PETS[k] ? PETS[k].name + ' is your buddy now. Tap ' + PETS[k].name + ' in the corner any time.' : ''); render(); petWake(); },
  petoff: () => { db.pet = Object.assign({}, db.pet || {}, { on: false }); ui.petAway = false; ui.petTucked = false; save(); toast('Buddy turned off. The ? is back in the corner, and does the same things.'); render(); },
  pettuck: () => { ui.petAway = true; ui.askOpen = false; render(); petPeek(); const b = $('.ask'); if (b) b.focus({ preventScroll: true }); toast(petName() + ' is napping ' + (isPhone() ? 'behind the tabs' : 'at the bottom of the screen') + '. Tap to wake.'); }, // "Hide me for now": the buddy leaves its corner; only a small sleeping head shows
  petstill: () => { db.pet = Object.assign({}, db.pet || {}, { still: !(db.pet && db.pet.still) }); save(); render(); }
});

// Me › Your buddy, for now: who it is, swap it, hold still, or turn it off. (Colours, outfits and jobs are the pets job, later.)
function buddyRow() {
  const on = petOn(), k = on ? db.pet.kind : null;
  return `<section class="pfbuddy" aria-labelledby="buddyh" style="padding:18px 0;border-top:1px solid var(--line)"><h2 id="buddyh" style="margin:0 0 4px">Your buddy</h2><p class="s m" style="margin:0 0 10px">${on ? `${PETS[k].name}, ${PETS[k].what}, sits where the ? was. Tap it to find things, see the tour again, or get help with a page.` : 'No buddy. The ? in the corner does the same things.'}</p><div class="row sbpets" role="group" aria-label="Pick a buddy">${petMine().map(q => `<button class="sbpet sm" data-a="petpick" data-v="${q}" aria-pressed="${k === q}" aria-label="${PETS[q].name}, ${PETS[q].what}">${petImg(q, k === q ? 'hello' : 'idle', 1)}<b>${PETS[q].name}</b></button>`).join('')}${PET_ORDER.filter(q => !petMine().includes(q)).map(q => `<span class="sbpet sm sbq3" aria-hidden="true">${petImg(q, 'idle', 1, 'shadow')}<b>?</b></span>`).join('')}</div>${on ? `<div class="row" style="margin-top:10px;gap:8px"><button class="btn sm" data-a="petstill" aria-pressed="${!!db.pet.still}">${db.pet.still ? 'Let it move' : 'Hold still'}</button><button class="btn sm" data-a="petoff">Turn off</button></div>` : ''}${typeof petKnowRow === 'function' ? petKnowRow() : ''}</section>`;
}

// ---------- the loading pet (pets brief 11a, teardown 8.13): on a wait that can pass a second the buddy walks a thin line
// beside the wait's own words; after five seconds it tumbles along it in quarter turns and says one dry line.
// The wait's words stay as they are and are what a screen reader hears. Holding still: no walk, no tumble, the line still shows.
// No buddy: nothing. A wait keeps its clock across redraws by its key. MESS_PET_WAIT (ms) is a test hook, like MESS_PET_IDLE.
const PET_WAIT_SAY = { lub: 'Big one. Hang on, I have it.', zip: 'Slower than I would like. Still on it.', nox: 'A long one. I have sat through worse.', vee: 'Still going. The big ones take a minute.', mito: 'Long set. Pacing myself.', pip: 'Taking the scenic route. Nearly round.' };
const PET_WAITS = {}, PET_WAIT_LINE = {}; let petWaitT = 0;
const petWaitMs = () => Number(window.MESS_PET_WAIT) || 5000;
function petWaitTick() {
  for (const k of Object.keys(PET_WAITS)) {
    const el = document.querySelector('.petwait[data-petwait="' + k + '"]');
    if (!el) { delete PET_WAITS[k]; delete PET_WAIT_LINE[k]; continue; }
    if (!el.classList.contains('late') && Date.now() - PET_WAITS[k] >= petWaitMs()) { const d = document.createElement('div'); d.innerHTML = petWait(k); if (d.firstChild) el.replaceWith(d.firstChild); }
  }
  if (!Object.keys(PET_WAITS).length) { clearInterval(petWaitT); petWaitT = 0; }
}
function petWait(key, say) {
  if (!petOn()) return '';
  const now = Date.now(), t0 = PET_WAITS[key] = PET_WAITS[key] || now, late = now - t0 >= petWaitMs(), still = petStill();
  if (say) PET_WAIT_LINE[key] = say; else say = PET_WAIT_LINE[key] || '';
  if (!petWaitT) petWaitT = setInterval(petWaitTick, Math.min(400, Math.max(60, petWaitMs() / 4)));
  const line = late ? PET_WAIT_SAY[db.pet.kind] || PET_WAIT_SAY.lub : say;
  return `<span class="petwait${late ? ' late' : ''}${still ? ' still' : ''}" data-petwait="${esc(key)}" style="--pw:-${now - t0}ms"><span class="pwtrack" aria-hidden="true"><span class="pwpet">${petImg(db.pet.kind, late && still ? 'ask' : 'idle', 1)}</span></span>${line ? `<span class="pwsay">${esc(line)}</span>` : ''}</span>`;
}
