// ============ SCENE A: hook ============
(function () {
  const sc = scene(0, 1, '#22d3ee');
  beat(sc, S0(0) + .05, S0(1), 'mini aula', [['Todo', 0], ['mundo', 0], ['viu', 0], ['o', 0], ['Wrapped', 1]]);
  beat(sc, S0(1) + .02, S1(1) + .4, 'mas e para devs?', [['E', 0], ['se', 0], ['existisse', 0], ['um', 0], ['pra', 0], ['quem', 0], ['programa?', 1]]);
  // generic wrapped-style card (no third-party brand)
  const w = card(sc.stage, 'wrapped', `<div class="wk">SEU ANO EM MÚSICA</div><div class="wbig">2026</div><div class="wbars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>`, { left: '40px', top: '10px', width: '300px', height: '360px' });
  an(w, WT(0, 'Wrapped') - .1, 'pop', .6);
  ANIMS.push({ node: w, at: -1, kind: 'none', dur: 1 });
  const bars = w.querySelectorAll('.wbars i');
  TICKS.push(t => bars.forEach((b, k) => { b.style.height = (30 + 90 * Math.abs(Math.sin(t * 2.2 + k * .9))) + 'px'; }));
  // dev card with commit grid
  const d = card(sc.stage, 'devcard', `<div class="wk" style="color:var(--ac)">SEU ANO EM COMMITS</div><div class="grid" id="gridA"></div><div class="legend">menos <i></i><i></i><i></i><i></i> mais</div>`, { left: '300px', top: '250px', width: '380px', height: '300px' });
  an(d, WT(1, 'programa') - .5, 'pop', .6, 'whoosh');
  const g = d.querySelector('#gridA');
  const cells = [];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let c = 0; c < 14; c++) for (let r = 0; r < 7; r++) {
    const q = mk(g, 'cell', null); const lv = rnd(); q.dataset.l = lv < .25 ? 0 : lv < .5 ? 1 : lv < .75 ? 2 : lv < .9 ? 3 : 4;
    q.style.gridColumn = c + 1; q.style.gridRow = r + 1; cells.push([q, c * .03 + r * .012]);
  }
  const t0 = WT(1, 'programa') - .2;
  TICKS.push(t => cells.forEach(([q, dl]) => { const p = (t - t0 - dl) / .3; q.style.scale = String(clamp(p) > 0 ? eob(p) : 0); }));
})();

// ============ SCENE B: what is it ============
(function () {
  const sc = scene(2, 3, '#f43f8a');
  beat(sc, S0(2) + .05, S0(3), 'o projeto', [['Esse', 0], ['é', 0], ['o', 0], ['rewindcraft', 1]]);
  beat(sc, S0(3) + .02, S1(3) + .4, 'em uma frase', [['Seu', 0], ['ano', 0], ['vira', 0], ['um', 0], ['card.', 1]]);
  const logo = mk(sc.stage, 'logo', `rewindcraft<span class="caret"></span>`, { left: '40px', top: '10px' });
  an(logo, S0(2) + .1, 'rise', .5);
  const prof = card(sc.stage, 'profile', `<div class="av">T</div><div><b>@torvalds</b><small>perfil do GitHub</small></div>`, { left: '40px', top: '110px', width: '300px' });
  an(prof, WT(3, 'perfil') - .1, 'slideL', .55);
  const arrow = mk(sc.stage, 'arrowdown', '<svg width="40" height="70" viewBox="0 0 40 70"><path d="M20 2v52M6 42l14 16 14-16" fill="none" stroke="var(--ac)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>', { left: '170px', top: '215px' });
  an(arrow, WT(3, 'transforma') - .1, 'rise', .4, 'tick');
  const mini = card(sc.stage, 'devcard', `<div class="wk" style="color:var(--ac)">COMMITS DO ANO</div><div class="grid small" id="gridB"></div>`, { left: '380px', top: '110px', width: '270px', height: '190px' });
  an(mini, WT(3, 'commits') - .1, 'pop', .5);
  const g = mini.querySelector('#gridB'); let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let c = 0; c < 12; c++) for (let r = 0; r < 7; r++) { const q = mk(g, 'cell', null); const lv = rnd(); q.dataset.l = lv < .25 ? 0 : lv < .5 ? 1 : lv < .75 ? 2 : lv < .9 ? 3 : 4; }
  const fin = card(sc.stage, 'final', `<div class="fh"><span class="mono ac">rewindcraft</span><span class="mono dim">@torvalds</span></div><div class="fn" id="fnB">0</div><div class="fl">contribuições no ano</div><div class="ftiles"><div style="background:#facc15">47 dias<small>sequência</small></div><div style="background:#22d3ee">agosto<small>melhor mês</small></div><div style="background:#f43f8a">sexta<small>melhor dia</small></div></div>`, { left: '90px', top: '340px', width: '540px', height: '260px' });
  an(fin, WT(3, 'card') - .15, 'pop', .6, 'ding');
  const t0 = WT(3, 'card');
  TICKS.push(t => { document.getElementById('fnB').textContent = fmt(3940 * eo3((t - t0) / 1.2)); });
})();

// ============ SCENE C: step 1 ============
(function () {
  const sc = scene(4, 6, '#4ade80');
  beat(sc, S0(4) + .05, S0(5), 'passo 1', [['Digite', 0], ['seu', 0], ['usuário', 1]]);
  beat(sc, S0(5) + .05, S0(6), 'passo 1', [['Só', 0], ['o', 0], ['seu', 0], ['usuário', 1], ['do', 1], ['GitHub.', 1]]);
  beat(sc, S0(6) + .02, S1(6) + .4, 'sem cadastro', [['Sem', 0], ['login.', 1], ['Sem', 0], ['senha.', 1]]);
  const num = mk(sc.stage, 'bignum', THEME === 'lime' ? 'PASSO 1 / 4' : '1', { left: '40px', top: '10px' }); an(num, S0(4) + .1, 'pop', .5);
  const br = card(sc.stage, 'browser', `<div class="bar"><i></i><i></i><i></i><span>rewindcraft</span></div><div class="bq">Qual o seu usuário?</div><div class="inp"><span class="mono" id="typeC"></span><span class="caret dark"></span></div><div class="btn" id="btnC">Gerar card</div><div class="dots" id="dotsC"><i></i><i></i><i></i></div>`, { left: '40px', top: '130px', width: '640px', height: '400px' });
  an(br, WT(5, 'Digita') - .2, 'rise', .6, 'whoosh');
  const txt = 'torvalds', ty0 = WT(5, 'usuario') - .1;
  TICKS.push(t => { const n = clamp((t - ty0) * 8, 0, txt.length); document.getElementById('typeC').textContent = txt.slice(0, Math.floor(n)); });
  for (let k = 0; k < txt.length; k++) EVENTS.push({ t: ty0 + k / 8, k: 'key' });
  const cur = mk(sc.stage, 'cursor', '<svg width="34" height="40" viewBox="0 0 34 40"><path d="M3 2v30l8-7 6 13 6-3-6-12h11z" fill="#fff" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/></svg>', { left: '0', top: '0' });
  const cT0 = ty0 + .95, cT1 = cT0 + .7, clickT = cT1 + .1;
  EVENTS.push({ t: clickT, k: 'click' });
  TICKS.push(t => { const p = eio((t - cT0) / (cT1 - cT0)); cur.style.opacity = t > cT0 - .2 ? 1 : 0; cur.style.left = (600 + (360 - 600) * p) + 'px'; cur.style.top = (330 + (470 - 330) * p) + 'px';
    document.getElementById('btnC').style.scale = (t > clickT && t < clickT + .12) ? '.94' : '1';
    const d = document.getElementById('dotsC'); d.style.opacity = t > clickT + .1 ? 1 : 0; [...d.children].forEach((c, k) => c.style.translate = `0 ${-Math.abs(Math.sin(t * 7 + k * .8)) * 9}px`); });
  const chips = [['sem login', WT(6, 'login') - .1], ['sem senha', WT(6, 'senha') - .1]];
  chips.forEach(([c, at], k) => {
    const ch = mk(sc.stage, 'nochip', `<b>✕</b> ${c}`, { left: (60 + k * 330) + 'px', top: '560px' }); an(ch, at, 'pop', .45, 'pop');
  });
})();

// ============ SCENE D: step 2 ============
(function () {
  const sc = scene(7, 8, '#facc15');
  const sw = id => WT(8, id);
  beat(sc, S0(7) + .05, S0(8), 'passo 2', [['Ele', 0], ['puxa', 0], ['seus', 0], ['dados', 1]]);
  beat(sc, S0(8) + .02, sw('sequencia') - .05, 'contribuições', [['Seu', 0], ['ano', 0], ['em', 0], ['números.', 1]]);
  beat(sc, sw('sequencia') - .05, sw('melhor') - .05, 'sequência', [['Dias', 0], ['seguidos', 1], ['sem', 0], ['falhar.', 0]]);
  beat(sc, sw('melhor') - .05, sw('linguagens') - .05, 'melhor mês', [['O', 0], ['mês', 0], ['mais', 0], ['forte.', 1]]);
  beat(sc, sw('linguagens') - .05, S1(8) + .4, 'linguagens', [['O', 0], ['que', 0], ['você', 0], ['mais', 0], ['usa.', 1]]);
  const num = mk(sc.stage, 'bignum', THEME === 'lime' ? 'PASSO 2 / 4' : '2', { left: '40px', top: '10px', background: '#facc15' }); an(num, S0(7) + .1, 'pop', .5);
  const tiles = [
    ['contribuições', '<div class="tv" id="tD1">0</div><small>no ano</small>', sw('contribuicoes') - .1, '#facc15', 60, 130],
    ['sequência', '<div class="tv" id="tD2">0</div><small>dias seguidos</small>', sw('sequencia') - .1, '#f43f8a', 370, 130],
    ['melhor mês', '<div class="tv">agosto</div><small>596 commits</small>', sw('melhor') - .1, '#22d3ee', 60, 370],
    ['linguagens', '<div class="tv">C <span id="tD4">0</span>%</div><div class="lbar"><i id="lD"></i></div><small>dos repos são C</small>', sw('linguagens') - .1, '#4ade80', 370, 370],
  ];
  tiles.forEach(([l, h, at, col, x, y]) => {
    const c = mk(sc.stage, 'stat', `<div class="sl">${l}</div>${h}`, { left: x + 'px', top: y + 'px', width: '280px', height: '215px', '--c': col });
    an(c, at, 'pop', .55);
  });
  const t1 = sw('contribuicoes'), t2 = sw('sequencia'), t4 = sw('linguagens');
  TICKS.push(t => {
    document.getElementById('tD1').textContent = fmt(3940 * eo3((t - t1) / 1.1));
    document.getElementById('tD2').textContent = fmt(47 * eo3((t - t2) / .9));
    document.getElementById('tD4').textContent = fmt(89 * eo3((t - t4) / 1));
    document.getElementById('lD').style.width = (89 * eo3((t - t4) / 1)) + '%';
  });
})();

// ============ SCENE E: step 3 ============
(function () {
  const sc = scene(9, 10, '#a78bfa');
  beat(sc, S0(9) + .05, S0(10), 'passo 3', [['Escolha', 0], ['o', 0], ['visual', 1]]);
  beat(sc, S0(10) + .02, WT(10, 'formato') - .05, '5 temas', [['Cinco', 1], ['temas', 1], ['prontos.', 0]]);
  beat(sc, WT(10, 'formato') - .05, S1(10) + .4, 'formato', [['Paisagem', 1], ['ou', 0], ['vertical.', 1]]);
  const num = mk(sc.stage, 'bignum', THEME === 'lime' ? 'PASSO 3 / 4' : '3', { left: '40px', top: '10px', background: '#a78bfa' }); an(num, S0(9) + .1, 'pop', .5);
  const TH = [['neon', 'linear-gradient(135deg,#0f1030,#22d3ee55)', '#22d3ee'], ['ocean', 'linear-gradient(135deg,#0a2a52,#38bdf855)', '#7dd3fc'], ['sunset', 'linear-gradient(135deg,#50183c,#fb923c88)', '#fb923c'], ['greens', 'linear-gradient(135deg,#0a3224,#4ade8066)', '#4ade80'], ['paper', 'linear-gradient(135deg,#fff7e6,#f3e2c0)', '#f43f8a']];
  const base = WT(10, 'temas') - .1; const chips = [];
  TH.forEach(([n, bg, ac], k) => {
    const x = 40 + (k % 3) * 215, y = 130 + Math.floor(k / 3) * 190;
    const c = mk(sc.stage, 'theme', `<div class="tpv" style="background:${bg}"><i style="background:${ac}"></i><i style="background:${ac};width:36%;opacity:.6"></i><i style="background:#fff;width:70%;opacity:.8"></i></div><div class="tn">${n}</div>`, { left: x + 'px', top: y + 'px' });
    an(c, base + k * .16, 'pop', .45); chips.push(c);
  });
  const ring = mk(sc.stage, 'ring', null, { left: '0', top: '0' });
  const rT = WT(10, 'temas') + .9;
  TICKS.push(t => { const k = Math.floor((t - rT) / .42); if (t < rT || t > WT(10, 'formato') + .2) { ring.style.opacity = t > WT(10, 'formato') + .2 ? 0 : 0; return; } const i = ((k % 5) + 5) % 5; ring.style.opacity = 1; ring.style.left = (40 + (i % 3) * 215 - 6) + 'px'; ring.style.top = (130 + Math.floor(i / 3) * 190 - 6) + 'px'; });
  for (let j = 0; j < 4; j++) EVENTS.push({ t: rT + j * .42, k: 'tick' });
  const land = card(sc.stage, 'fmt', '<b>paisagem</b><small>1200×630</small>', { left: '40px', top: '540px', width: '380px', height: '140px', '--c': '#22d3ee' });
  an(land, WT(10, 'paisagem') - .05, 'pop', .5, 'pop');
  const vert = card(sc.stage, 'fmt', '<b>vertical</b><small>1080×1350</small>', { left: '460px', top: '520px', width: '190px', height: '180px', '--c': '#f43f8a' });
  an(vert, WT(10, 'vertical') - .05, 'pop', .5, 'pop');
})();

// ============ SCENE F: step 4 ============
(function () {
  const sc = scene(11, 12, '#f43f8a');
  beat(sc, S0(11) + .05, S0(12), 'passo 4', [['Baixe', 0], ['o', 0], ['PNG', 1]]);
  beat(sc, S0(12) + .02, S1(12) + .4, 'e é só isso', [['Baixou?', 0], ['Poste', 0], ['onde', 0], ['quiser.', 1]]);
  const num = mk(sc.stage, 'bignum', THEME === 'lime' ? 'PASSO 4 / 4' : '4', { left: '40px', top: '10px', background: '#f43f8a' }); an(num, S0(11) + .1, 'pop', .5);
  const cd = card(sc.stage, 'final', `<div class="fh"><span class="mono ac">rewindcraft</span><span class="mono dim">@torvalds</span></div><div class="fn">3.940</div><div class="fl">contribuições no ano</div>`, { left: '110px', top: '90px', width: '500px', height: '210px' });
  an(cd, S0(12) - .3, 'rise', .5, 'whoosh');
  const bt = mk(sc.stage, 'btn big', 'Baixar PNG', { left: '160px', top: '350px', width: '400px' });
  an(bt, S0(12) - .1, 'rise', .45);
  const cur = mk(sc.stage, 'cursor', '<svg width="34" height="40" viewBox="0 0 34 40"><path d="M3 2v30l8-7 6 13 6-3-6-12h11z" fill="#fff" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/></svg>', {});
  const c0 = WT(12, 'Baixa') + .1, c1 = c0 + .7, ck = c1 + .1;
  EVENTS.push({ t: ck, k: 'click' }); EVENTS.push({ t: ck + .25, k: 'ding' });
  const tg = ['Stories', 'X', 'LinkedIn', 'WhatsApp']; const at = WT(12, 'posta');
  const file = mk(sc.stage, 'file', '<b>PNG</b><small>card.png</small>', { left: '300px', top: '390px' });
  TICKS.push(t => { const p = eio((t - c0) / (c1 - c0)); cur.style.opacity = t > c0 - .2 ? 1 : 0; cur.style.left = (600 + (390 - 600) * p) + 'px'; cur.style.top = (500 + (385 - 500) * p) + 'px';
    bt.style.scale = (t > ck && t < ck + .12) ? '.95' : '1';
    const q = clamp((t - ck - .25) / .7); file.style.opacity = q > 0 ? clamp(1 - (t - at + .1) / .25) : 0; file.style.translate = `0 ${eo3(q) * 60}px`; });
  
  const row = mk(sc.stage, null, null, { position: 'absolute', left: '0', top: '545px', width: '720px', display: 'flex', gap: '14px', justifyContent: 'center' });
  tg.forEach((n, k) => { const c = mk(row, 'tag', n, { position: 'relative', fontSize: '24px', padding: '12px 22px' }); an(c, at + k * .22, 'pop', .4); });
})();

// ============ SCENE G: outro ============
(function () {
  const sc = scene(13, 14, '#22d3ee');
  beat(sc, S0(13) + .05, S0(14), 'licença', [['Open', 1], ['source.', 1], ['MIT.', 0]]);
  beat(sc, S0(14) + .02, S1(14) + .6, 'rewindcraft', [['Gere', 0], ['o', 0], ['seu', 0], ['card.', 1]]);
  const shot = mk(sc.stage, 'shot', `<img src="readme.png"><div class="hl" id="hlG"></div>`, { left: '40px', top: '20px', width: '640px', height: '256px' });
  an(shot, S0(13) + .1, 'rise', .6, 'whoosh');
  const src = mk(sc.stage, 'srcpill', 'github.com/marlon-agents/rewindcraft', { left: '60px', top: '300px' });
  an(src, S0(13) + .5, 'rise', .45, 'tick');
  const st1 = mk(sc.stage, 'sticker', 'MIT', { left: '470px', top: '-24px', background: '#4ade80', rotate: '6deg' });
  an(st1, WT(13, 'MIT') - .05, 'pop', .45, 'pop');
  const st2 = mk(sc.stage, 'sticker', 'GRÁTIS', { left: '30px', top: '350px', background: '#facc15', rotate: '-5deg' });
  an(st2, WT(14, 'Procura') + .1, 'pop', .45, 'pop');
  const hlT = WT(13, 'open') + .1;
  TICKS.push(t => { const q = eo3((t - hlT) / .7); const h = document.getElementById('hlG'); h.style.width = (q * 315 * .884) + 'px'; });
  const b = mk(sc.stage, 'btn big', 'Gerar o meu card', { left: '120px', top: '420px', width: '480px', background: '#f43f8a', color: '#fff' });
  an(b, WT(14, 'gera') - .1, 'pop', .5, 'ding');
  TICKS.push(t => { const p = (t - WT(14, 'gera')); if (p > 0) b.style.boxShadow = `0 0 ${20 + 14 * Math.sin(p * 5)}px #f43f8a99`; });
})();

