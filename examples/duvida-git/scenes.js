// duvida-git — "Git e GitHub são a mesma coisa?"
const D = DUVIDA;

// ---- SCENE 0: hook ----
(function () {
  const sc = scene(0, 1, '#facc15');
  D.Q(sc, S0(0) + .05, S0(1), [['Git', 1], ['e', 0], ['GitHub:', 0], ['a', 0], ['mesma', 0], ['coisa?', 1]]);
  D.Q(sc, S0(1) + .02, S1(1) + .5, [['Não!', 1]], 'a resposta');
  const b1 = D.dbox(sc, 'GIT', { left: '80px', top: '130px', width: '210px', borderColor: '#f43f8a' });
  const b2 = D.dbox(sc, 'GITHUB', { left: '430px', top: '130px', width: '210px', borderColor: '#a78bfa' });
  an(b1, WT(0, 'git') - .05, 'pop', .5); an(b2, WT(0, 'github') - .05, 'pop', .5);
  const ne = mk(sc.stage, 'bigq', '≠', { left: '310px', top: '110px', fontSize: '110px', color: '#facc15' });
  an(ne, WT(1, 'nao') - .05, 'pop', .5, 'ding');
})();

// ---- SCENE 1: git ----
(function () {
  const sc = scene(2, 5, '#f43f8a');
  D.Q(sc, S0(2) + .05, S0(3), [['Git', 1], ['=', 0], ['máquina', 0], ['do', 0], ['tempo.', 1]]);
  D.Q(sc, S0(3) + .02, S0(4), [['Commit', 0], ['=', 0], ['foto.', 1]]);
  D.Q(sc, S0(4) + .02, S0(5), [['Até', 0], ['offline.', 1]]);
  D.Q(sc, S0(5) + .02, S1(5) + .5, [['2005,', 1], ['Linus', 0], ['Torvalds.', 0]]);
  // commit timeline
  const line = mk(sc.stage, null, null, { position: 'absolute', left: '80px', top: '120px', width: '560px', height: '6px', background: '#2a3242', borderRadius: '3px' });
  an(line, S0(2) + .1, 'fade', .4, 'tick');
  const t0 = WT(3, 'commit') - .1;
  for (let k = 0; k < 4; k++) {
    const c = mk(sc.stage, null, null, { position: 'absolute', left: (90 + k * 150) + 'px', top: '103px', width: '40px', height: '40px', borderRadius: '50%', background: '#f43f8a', border: '4px solid #0d1117' });
    an(c, t0 + k * .2, 'pop', .4);
  }
  const ph = D.tagx(sc, '📷 cada commit é uma foto', { left: '80px', top: '200px', fontSize: '24px', borderColor: '#f43f8a' });
  an(ph, WT(3, 'foto') - .05, 'pop', .45);
  const off = D.tagx(sc, '✓ funciona offline', { left: '80px', top: '290px', fontSize: '24px', borderColor: '#4ade80' });
  an(off, WT(4, 'offline') - .05, 'pop', .45);
  const tor = D.dbox(sc, '2005<small>Linus Torvalds, o mesmo do Linux</small>', { left: '80px', top: '380px', width: '300px', borderColor: '#facc15' });
  an(tor, WT(5, 'pelo') - .05, 'pop', .5);
})();

// ---- SCENE 2: github ----
(function () {
  const sc = scene(6, 8, '#a78bfa');
  D.Q(sc, S0(6) + .05, S0(7), [['GitHub', 1], ['=', 0], ['a', 0], ['nuvem.', 1]]);
  D.Q(sc, S0(7) + .02, S0(8), [['Time', 0], ['junto.', 1]]);
  D.Q(sc, S0(8) + .02, S1(8) + .5, [['Push', 1], ['e', 0], ['pull.', 1]]);
  const b = D.dbox(sc, 'GITHUB<small>site que guarda seus commits</small>', { left: '60px', top: '30px', width: '360px', borderColor: '#a78bfa' });
  an(b, WT(6, 'github') - .05, 'pop', .5);
  const av = ['A', 'B', 'C', 'D'];
  av.forEach((n, k) => {
    const a = mk(sc.stage, 'av', n, { position: 'absolute', left: (60 + k * 80) + 'px', top: '190px' });
    a.style.cssText += ';position:absolute;width:60px;height:60px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:26px;color:#111;background:' + ['#22d3ee', '#f43f8a', '#facc15', '#4ade80'][k];
    an(a, WT(7, 'pessoas') + k * .12, 'pop', .4);
  });
  const cd = D.codecard(sc, '<pre><span class="tk-p">git push</span>  <span class="tk-d"># envia</span>\n<span class="tk-p">git pull</span>  <span class="tk-d"># baixa</span></pre>', { left: '60px', top: '300px', width: '600px' });
  an(cd, WT(8, 'push') - .2, 'rise', .5);
})();

// ---- SCENE 3: pull request ----
(function () {
  const sc = scene(9, 10, '#4ade80');
  D.Q(sc, S0(9) + .05, S0(10), [['Pull', 0], ['request', 1]]);
  D.Q(sc, S0(10) + .02, S1(10) + .5, [['Issues', 1], ['+', 0], ['automações.', 1]]);
  const cd = D.codecard(sc, '<pre><span class="tk-p">git push</span> origin <span class="tk-s">feature</span></pre>', { left: '60px', top: '40px', width: '600px' });
  an(cd, S0(9) + .1, 'rise', .5);
  const ar = D.arrow(sc, { left: '330px', top: '190px', rotate: '90deg' });
  an(ar, WT(9, 'request') - .05, 'fade', .3, 'tick');
  const rv = D.dbox(sc, 'REVISÃO<small>o time confere antes de juntar</small>', { left: '60px', top: '250px', width: '600px', borderColor: '#4ade80' });
  an(rv, WT(9, 'revisao') - .05, 'pop', .5, 'ding');
  const c1 = D.tagx(sc, 'issues', { left: '60px', top: '420px', borderColor: '#f43f8a' });
  const c2 = D.tagx(sc, 'automações', { left: '340px', top: '420px', borderColor: '#facc15' });
  an(c1, WT(10, 'issues') - .05, 'pop', .45); an(c2, WT(10, 'automacoes') - .05, 'pop', .45);
})();

// ---- SCENE 4: resumo / outro ----
(function () {
  const sc = scene(11, 12, '#22d3ee');
  D.Q(sc, S0(11) + .05, S0(12), [['Git', 1], ['ferramenta.', 0], ['GitHub', 1], ['nuvem.', 0]]);
  D.Q(sc, S0(12) + .02, S1(12) + .6, [['Qual', 0], ['foi', 0], ['seu', 0], ['1º', 1], ['commit?', 0]], 'sua vez');
  const b1 = D.dbox(sc, 'GIT<small>a ferramenta</small>', { left: '40px', top: '60px', width: '300px', borderColor: '#f43f8a' });
  const b2 = D.dbox(sc, 'GITHUB<small>a nuvem</small>', { left: '380px', top: '60px', width: '300px', borderColor: '#a78bfa' });
  an(b1, WT(11, 'git') - .05, 'pop', .5); an(b2, WT(11, 'github') - .05, 'pop', .5);
  const cb = D.dbox(sc, 'comenta aí<small>seu primeiro commit</small>', { left: '180px', top: '280px', width: '360px', padding: '30px 22px', borderColor: '#22d3ee' });
  an(cb, WT(12, 'comenta') - .05, 'pop', .5, 'ding');
})();
