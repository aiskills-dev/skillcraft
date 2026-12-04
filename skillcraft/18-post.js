// ---------- mascot ----------
const mas = document.getElementById('mascot');
const wordIv = []; SENT.forEach(s => s.words.forEach(w => wordIv.push([s.start + w.o, s.start + w.o + w.d])));
function drawMascot(t) {
  const speaking = wordIv.some(([a, b]) => t >= a && t <= b + .04);
  const bob = Math.sin(t * 4.2) * 5;
  let jump = 0; EVENTS.forEach(e => { if (e.k === 'ding' && t > e.t && t < e.t + .5) jump = -38 * Math.sin(Math.PI * (t - e.t) / .5); });
  mas.style.translate = `0 ${bob + jump}px`;
  const ang = t * 260;
  mas.querySelectorAll('.reel').forEach(r => r.style.transform = `rotate(${ang}deg)`);
  mas.querySelector('.mouth-o').style.display = speaking ? 'block' : 'none';
  mas.querySelector('.mouth-s').style.display = speaking ? 'none' : 'block';
  const blink = (t % 3.4) > 3.3;
  mas.querySelectorAll('.lid').forEach(l => l.style.display = blink ? 'block' : 'none');
  const sc = scenes.find(s => t >= s.s0 && t <= s.s1);
  const wave = sc && (sc === scenes[0] || sc === scenes[6]);
  mas.querySelector('.armR').style.transform = wave ? `rotate(${-40 + Math.sin(t * 9) * 18}deg)` : 'rotate(10deg)';
}

// ---------- background ----------
const glowA = document.getElementById('glowA'), glowB = document.getElementById('glowB');
function hexToRgb(h) { return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }
function drawBg(t, sc) {
  const ac = sc ? sc.accent : '#22d3ee';
  glowA.style.background = `radial-gradient(circle, ${ac}55 0%, transparent 65%)`;
  glowB.style.background = `radial-gradient(circle, #f43f8a33 0%, transparent 65%)`;
  glowA.style.translate = `${Math.sin(t * .4) * 60}px ${Math.cos(t * .3) * 50}px`;
  glowB.style.translate = `${Math.cos(t * .35) * 70}px ${Math.sin(t * .45) * 60}px`;
  document.getElementById('prog').style.width = (100 * t / TIM.total) + '%';
}

window.render = function (t) {
  const cur = scenes.find(s => t >= s.s0 && t <= s.s1 + .4);
  scenes.forEach(sc => {
    const on = t >= sc.s0 - .01 && t <= sc.s1 + .4;
    sc.el.style.display = on ? 'block' : 'none';
    if (!on) return;
    const inP = eo3((t - sc.s0) / .5), outP = clamp((t - sc.s1) / .35);
    sc.el.style.opacity = inP * (1 - outP);
    sc.stage.style.translate = `0 ${(1 - inP) * 50 - outP * 40}px`;
    sc.stage.style.scale = String(.9 * (1 + .05 * clamp((t - sc.s0) / (sc.s1 - sc.s0))));
    drawBeats(sc, t);
  });
  ANIMS.forEach(a => { if (a.kind !== 'none') applyAnim(a, t); });
  TICKS.forEach(f => f(t));
  drawMascot(t); drawBg(t, cur);
};

// ---------- subtitles (word-synced, current word highlighted) ----------
const subEl = document.getElementById('sub');
const chunksBySent = SENT.map(s => { const out = [], ws = s.words; let cur = [];
  ws.forEach((w, k) => { cur.push(k); if (cur.length >= 4 || /[.?!,:]$/.test(w.t) || k === ws.length - 1) { out.push(cur); cur = []; } }); return out; });
function drawSub(t) {
  let html = '';
  SENT.forEach((s, i) => { if (t >= s.start - .02 && t <= s.start + s.dur + .15) {
    const wi = s.words.findIndex(w => t < s.start + w.o + w.d + .02); const cur = wi < 0 ? s.words.length - 1 : wi;
    const ch = chunksBySent[i].find(c => c.includes(cur)) || chunksBySent[i][0];
    html = ch.map(k => `<span class="${k === cur ? 'on' : ''}">${s.words[k].t.replace(/[.,]$/, '')}</span>`).join(' ');
  } });
  subEl.innerHTML = html; subEl.style.opacity = html ? 1 : 0;
}
const _r = window.render; window.render = function (t) { _r(t); drawSub(t); };

(function(){ const d=document.getElementById('dots'); scenes.forEach(()=>mk(d,null,null).outerHTML); scenes.forEach(()=>{const i=document.createElement('i');d.appendChild(i);});
 d.querySelectorAll('div').forEach(x=>x.remove());
 const _r2=window.render; window.render=function(t){_r2(t); const idx=scenes.findIndex(s=>t>=s.s0&&t<=s.s1+.2); [...d.children].forEach((c,k)=>c.className=k===idx?'on':'');}; })();

(function(){ const fx=document.getElementById('fx'); const cols=['#c8f542','#f43f8a','#22d3ee','#facc15'];
 const P=[]; EVENTS.filter(e=>e.k==='ding').forEach((ev,j)=>{ for(let k=0;k<9;k++){ const n=document.createElement('div'); n.className='spark';
   n.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="'+cols[(k+j)%4]+'" stroke="#0a0a0a" stroke-width="1.2"/></svg>'; fx.appendChild(n);
   P.push({n,t:ev.t,a:k/9*Math.PI*2+j,r:90+(k%3)*40,x:j%2?560:300,y:j%2?520:440}); } });
 const _r3=window.render; window.render=function(t){ _r3(t); P.forEach(p=>{ const q=(t-p.t)/.9; if(q<0||q>1){p.n.style.opacity=0;return;} const e=1-Math.pow(1-q,3);
   p.n.style.opacity=1-q*q; p.n.style.left=(p.x+Math.cos(p.a)*p.r*e)+'px'; p.n.style.top=(p.y+Math.sin(p.a)*p.r*e-30*q)+'px'; p.n.style.scale=String(.4+.9*Math.sin(q*Math.PI)); p.n.style.rotate=(q*200)+'deg'; }); }; })();
